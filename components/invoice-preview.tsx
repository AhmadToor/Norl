"use client";

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import type { InvoiceData } from './invoice-types';
import { InvoicePreviewSkeleton } from './invoice-preview-skeleton';

const InvoiceComponent = dynamic(
  () => import('@/lib/toolsLib/invoiceGenerator').then((m) => m.InvoiceComponent),
  {
    ssr: false,
    loading: () => <InvoicePreviewSkeleton />,
  }
);

export function InvoicePreview({ invoiceData }: { invoiceData: InvoiceData }) {
  return (
    <Suspense fallback={<InvoicePreviewSkeleton />}>
      <InvoiceComponent invoiceData={invoiceData} />
    </Suspense>
  );
}


