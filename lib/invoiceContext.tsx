'use client';
import React, { createContext, useContext, useRef } from 'react';

interface InvoiceContextType {
  invoiceRef: React.RefObject<HTMLDivElement | null>;
}

const InvoiceContext = createContext<InvoiceContextType | undefined>(undefined);

export const InvoiceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const invoiceRef = useRef<HTMLDivElement>(null);

  return (
    <InvoiceContext.Provider value={{ invoiceRef }}>
      {children}
    </InvoiceContext.Provider>
  );
};

export const useInvoice = () => {
  const context = useContext(InvoiceContext);
  if (!context) {
    throw new Error('useInvoice must be used within an InvoiceProvider');
  }
  return context;
};