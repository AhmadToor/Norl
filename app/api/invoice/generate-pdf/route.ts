import puppeteer, { type PDFOptions } from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
import { NextResponse, NextRequest } from 'next/server';
import { recordAnalyticsEvent } from '@/lib/db';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const invoiceHtml = await request.text();

    // Collect analytics metadata from headers (sent by client) and record server-side.
    try {
      const userEmail = request.headers.get('x-user-email') || undefined;
      const totalAmount = request.headers.get('x-total-amount');
      const eventType = request.headers.get('x-event') || undefined;
      const documentTitle = request.headers.get('x-document-title') || undefined;

      if (eventType && userEmail) {
        // Fire-and-forget analytics recording so PDF generation isn't blocked.
        (async () => {
          try {
            await recordAnalyticsEvent({
              userEmail: String(userEmail),
              eventType: String(eventType),
              entityId: documentTitle ?? undefined,
              metadata: {
                amount: totalAmount ? Math.round(Number(totalAmount) * 100) : undefined,
                documentTitle,
                format: 'pdf',
              },
            });
          } catch (e) {
            // eslint-disable-next-line no-console
            console.error('Analytics recording failed:', e);
          }
        })();
      }
    } catch (e) {
      // swallow header/analytics errors
      // eslint-disable-next-line no-console
      console.error('Failed to parse analytics headers', e);
    }


    const browser = await puppeteer.launch({
      headless: true,
      executablePath: await chromium.executablePath(),
      args: [...chromium.args, '--no-sandbox', '--disable-setuid-sandbox'],
    });
try {
    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&family=Work+Sans:wght@300;400;500;600;700;900&display=swap" rel="stylesheet">

  <script src="https://cdn.tailwindcss.com"></script>

  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            // Swap 'Inter' out for 'Work Sans' here if preferred
            sans: ['Inter', 'Work Sans', 'sans-serif'],
          }
        }
      }
    }
  </script>
  <style>
  
    html, body {
      margin: 0;
      padding: 0;
      background: white;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      font-family: 'Inter', 'Work Sans', sans-serif;
      font-size: 16px;
      line-height: 1.7;
    }
  </style>
</head>

<body>
  ${invoiceHtml}
</body>
</html>
`;
    const page = await browser.newPage();

    await page.setViewport({
      width: 1200,
      height: 800,
    });

    await page.setContent(html, {
      waitUntil: "domcontentloaded",
    });
await page.evaluate(async () => {
  try {
    await document.fonts.ready;
  } catch (e) {
    console.log("Font loading failed:", e);
  }
});

const pdfOptions: PDFOptions = {
  printBackground: true,
  margin: {
    top: "0",
    right: "0",
    bottom: "0",
    left: "0",
  },
};


const height = await page.evaluate(() => {
  const invoice = document.getElementById("invoice");

  if (!invoice) return document.body.scrollHeight;

  const rect = invoice.getBoundingClientRect();

  const style = window.getComputedStyle(invoice);

  const marginTop = parseFloat(style.marginTop) || 0;
  const marginBottom = parseFloat(style.marginBottom) || 0;

  return rect.height + marginTop + marginBottom;
});

  const heightInMm = (height * 25.4) / 96;

  pdfOptions.width = "210mm";
pdfOptions.height = `${heightInMm + 2}mm`;

  


const pdfBuffer = await page.pdf(pdfOptions);

return new NextResponse(Buffer.from(pdfBuffer), {
  status: 200,
  headers: {
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename=invoice.pdf`,
    "Content-Length": pdfBuffer.length.toString(),
  },
});
    } finally {
      await browser.close();
    }
  } catch (error) {
    console.error('PDF generation error:', error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Failed to generate PDF.' },
      { status: 500 }
    );
  }
}

