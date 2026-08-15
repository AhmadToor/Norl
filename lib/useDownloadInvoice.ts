import React, { useState, useCallback } from 'react';
import { InvoiceData } from '@/components/invoice-types';
import { renderToStaticMarkup } from 'react-dom/server';
import { InvoiceProvider } from './invoiceContext';
import { InvoiceComponent } from './toolsLib/invoiceGenerator';



interface UseDownloadInvoiceOptions {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

interface UseDownloadInvoiceReturn {
  downloadInvoice: (data: InvoiceData) => Promise<void>;
  isLoading: boolean;
  error: Error | null;
}

export function useDownloadInvoice(
  options: UseDownloadInvoiceOptions = {}
): UseDownloadInvoiceReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const { onSuccess, onError } = options;

  const downloadInvoice = useCallback(
    async (invoiceData: InvoiceData) => {
      setIsLoading(true);
      setError(null);
      const invoiceHtml = renderToStaticMarkup(
        React.createElement(
          InvoiceProvider,
          null,
          React.createElement(InvoiceComponent, { invoiceData })
        )
      );

      try {
          // Fire-and-forget analytics recording; don't block download flow.
          (async () => {
            try {
              // Fire-and-forget: post analytics to server API so client code doesn't import server-only modules.
              fetch('/api/analytics/record', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  userEmail: invoiceData?.from?.email || 'anonymous',
                  eventType: 'invoice_downloaded',
                  entityId: invoiceData?.invoiceNo,
                  metadata: {
                    amount: invoiceData?.items?.reduce((sum, it) => {
                      const qty = typeof it.qty === 'number' ? it.qty : 1;
                      const price = typeof it.unitPrice === 'number' ? it.unitPrice : 0;
                      return sum + Math.round(qty * price * 100);
                    }, 0),
                    documentTitle: invoiceData?.invoiceNo,
                    format: 'pdf'
                  }
                })
              }).catch((e) => console.error('Analytics error', e));
            } catch (e) {
              console.error('Analytics error', e);
            }
          })();

        // Compute invoice total (dollars) to send as header for server-side analytics
        const total = invoiceData?.items?.reduce((sum, it) => {
          const qty = typeof it.qty === 'number' ? it.qty : 1;
          const price = typeof it.unitPrice === 'number' ? it.unitPrice : 0;
          return sum + qty * price;
        }, 0) ?? 0;

        const response = await fetch(`/api/invoice/generate-pdf`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/html',
            'x-user-email': invoiceData?.from?.email || '',
            'x-total-amount': String(total),
            'x-event': 'invoice_generated',
            'x-document-title': invoiceData?.invoiceNo || ''
          },
          body: invoiceHtml
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(
            errorData.message || `Failed to generate PDF: ${response.statusText}`
          );
        }

        const contentType = response.headers.get('content-type') || '';

        // If the API returned an error JSON/text, don't download it as a .pdf
        if (!contentType.toLowerCase().includes('application/pdf')) {
          const errorText = await response.text().catch(() => '');
          let message = `Failed to generate PDF: ${response.status} ${response.statusText}`;
          try {
            const parsed = JSON.parse(errorText);
            if (parsed?.message) message = parsed.message;
          } catch {
            if (errorText) message = `${message}. ${errorText.slice(0, 500)}`;
          }
          throw new Error(message);
        }

        // Get the blob from response (PDF)
        const blob = await response.blob();
        // Create a download link
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;

        // Generate filename
        const invoiceNo = invoiceData.invoiceNo || 'download';
        link.download = `invoice-${invoiceNo}.pdf`;

        // Trigger download
        document.body.appendChild(link);
        link.click();

        // Cleanup
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);

        // Call success callback
        onSuccess?.();
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Unknown error occurred');
        setError(error);
        onError?.(error);
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [onSuccess, onError]
  );

  return {
    downloadInvoice,
    isLoading,
    error,
  };
}