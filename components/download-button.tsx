'use client';
import React, { useState } from 'react';
import { InvoiceData } from './invoice-types';
import { Download, Loader2 } from 'lucide-react';
import { useDownloadInvoice } from '@/lib/useDownloadInvoice';

interface InvoicePrintSuiteProps {
  invoiceData?: InvoiceData;
}


export const DownloadButton: React.FC<InvoicePrintSuiteProps> = ({ invoiceData }) => {
  const { downloadInvoice, isLoading, error } = useDownloadInvoice({
    onSuccess: () => {
      // console.log('Invoice downloaded successfully');
    },
    onError: (err) => {
      console.error('Download failed:', err);
    },
  });

  const handleDownload = async () => {
    if (!invoiceData) {
      alert('No invoice data available');
      return;
    }

    try {
      await downloadInvoice(invoiceData);
    } catch (err) {
      console.error('Download error:', err);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      
      {/* Download Button */}
      <button
        onClick={handleDownload}
        disabled={isLoading || !invoiceData}
        className="w-max inline-flex items-center justify-center rounded-[20px] bg-primary px-4 py-2 text-[16px] font-medium text-white shadow-soft transition-colors duration-200 hover:bg-primaryHover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
            Generating PDF...
          </>
        ) : (
          <>
            <Download className="h-5 w-5 mr-2" />
            Download Invoice
          </>
        )}
      </button>

      {/* Error Message */}
      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
          {error.message}
        </div>
      )}
    </div>
  );
};