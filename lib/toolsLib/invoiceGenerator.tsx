"use client";
import React from 'react';
import Image from 'next/image';
import type { InvoiceData, InvoiceItem as SimpleItem } from '@/components/invoice-types';
import { 
  FileText, 
  QrCode, 
  Landmark, 
  CheckCircle,
  Heart
} from 'lucide-react';
import { useInvoice } from '../invoiceContext';




export const InvoiceComponent: React.FC<{ invoiceData?: InvoiceData }> = ({ invoiceData }) => { 
  const data: InvoiceData = invoiceData ?? ({} as InvoiceData);
const { invoiceRef } = useInvoice();

  const invoiceInfo = {
    invoiceNo: data.invoiceNo ?? `INV-${String(Date.now()).slice(-6)}`,
    date: data.date ?? new Date().toISOString().slice(0,10),
    dueDate: data.dueDate ?? new Date(Date.now() + 7*24*60*60*1000).toISOString().slice(0,10),
    status: 'Pending'
  };

  const companyFrom = data.from ?? {
    name: 'Norl',
    tagline: 'Tools to run your business smoothly',
    address: ['123 Business Avenue', 'Lahore, Punjab 54000', 'Pakistan'],
    email: 'hello@norl.app',
    phone: '+92 300 1234567'
  };

  const billTo = data.to ?? {
    company: 'Client Company',
    attn: '',
    address: ['Client Address Line 1'],
    email: '',
    phone: ''
  };

  const items: SimpleItem[] = (data.items ?? []).map((it, idx) => ({ id: it.id ?? String(idx+1), name: it.name, description: it.description, qty: it.qty ?? 0, unitPrice: it.unitPrice ?? 0 }));



  // --- Calculations ---
  const subtotal = items.reduce((sum, item) => sum + ((item.qty ?? 0) * (item.unitPrice ?? 0)), 0);
  const discountRate = Number(data.discountRate ?? 0) / 100;
  const discount = subtotal * discountRate;
  const taxRate = Number(data.taxRate ?? 0) / 100;
  const tax = (subtotal - discount) * taxRate;
  const total = subtotal - discount + tax;
  const hasPaymentMethods = (data.paymentMethods ?? []).length > 0;
  const color = data.color ?? '#000000';
  const hasQR = data.qrOption === 'upload'
    ? Boolean(data.qrImageUrl)
    : data.qrOption === 'fromLink'
      ? Boolean(data.paymentDetails?.['link'])
      : false;

  const formatCurrency = (value: number) => {
    const currency = data.currency ?? 'PKR';
    const symbols: Record<string, string> = {
      'PKR': 'PKR',
      'USD': '$',
      'EUR': '€',
      'GBP': '£',
      'AED': 'AED',
      'SAR': 'SAR',
      'INR': '₹',
      'CAD': 'C$',
      'AUD': 'A$'
    };
    const symbol = symbols[currency] || currency;
    return `${symbol} ${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };
 
  return (
    <div id='invoice'  ref={invoiceRef} className=" max-w-[794px] w-full mx-auto
      p-10
      bg-white
      rounded-3xl
      shadow-xl
      font-sans
      text-slate-800
      border
      border-slate-100
      pdf:my-0
      print:my-0 print:rounded-none print:shadow-none print:border-none print:break-inside-avoid print:mb-[-100px]
      
      ">
      
      {/* Header Section */}
      <div className="flex justify-between items-start mb-12">
        {/* Logo and Brand */}
        <div>
            <div className="flex items-center gap-2 mb-1">
            {data.logoUrl ? (
              <Image src={data.logoUrl} alt="Logo" width={48} height={48} className="h-12 w-12 object-contain" />
            ) : (
              <div style={{ backgroundColor: color }} className={`w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-xl tracking-tighter transform -rotate-12`}>{companyFrom.name?.charAt(0) ?? 'S'}</div>
            )}
            <span className="text-2xl font-bold text-slate-900 tracking-tight">{companyFrom.name}</span>
          </div>
          <p className="text-xs mt-2 text-slate-500 font-medium pl-1">{companyFrom.tagline}</p>
          <h1 style={{ borderBottom: `4px solid ${color}` }} className="text-4xl font-black text-slate-900 tracking-wide mt-12 inline-block pb-1">INVOICE</h1>
        </div>

        {/* Invoice Metadata */}
        <div className="text-right flex flex-col items-end">
          <div className="mb-4">
            <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">Invoice No.</span>
            <span style={{color: color}} className={`text-lg font-bold`}>{invoiceInfo.invoiceNo}</span>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm mb-6">
            <span className="text-slate-400 text-right">Date:</span>
            <span className="font-semibold text-slate-700 text-right">{invoiceInfo.date}</span>
            <span className="text-slate-400 text-right">Due Date:</span>
            <span className="font-semibold text-slate-700 text-right">{invoiceInfo.dueDate}</span>
          </div>
          {/* Status Badge
          <div className="bg-emerald-50 text-emerald-600 px-6 py-2 rounded-xl flex items-center gap-2 border border-emerald-100 font-semibold text-sm">
            <CheckCircle className="w-4 h-4 fill-emerald-600 text-white" />
            {invoiceInfo.status}
          </div> */}
        </div>
      </div>

      {/* Address & Notes Grid */}
      <div
        className="
        grid
        grid-cols-3
        gap-8
        mb-12
        "
      >
        {/* From Address */}
        <div>
          <span style={{ color: color }} className={`text-xs font-bold uppercase tracking-wider block mb-2`}>From</span>
          <h3 className="font-bold text-slate-900 mb-1">{companyFrom.name}</h3>
          <div className="text-sm text-slate-500 space-y-0.5 leading-relaxed">
            {(companyFrom.address ?? []).map((line, idx) => <p key={idx}>{line}</p>)}
            <p className="pt-2 text-slate-600 font-medium">{companyFrom.email}</p>
            <p className="text-slate-600 font-medium">{companyFrom.phone}</p>
          </div>
        </div>

        {/* Bill To Address */}
        <div className="border-l border-slate-100 pl-6">
          <span className={`text-xs font-bold`} style={{ color: color }}>Bill To</span>
          <h3 className="font-bold text-slate-900 mb-1">{billTo.company}</h3>
          <div className="text-sm text-slate-500 space-y-0.5 leading-relaxed">
            <p className="text-slate-700 font-medium"><span className="text-slate-400 font-normal">Attn:</span> {billTo.attn}</p>
            {(billTo.address ?? []).map((line, idx) => <p key={idx}>{line}</p>)}
            <p className="pt-2 text-slate-600 font-medium">{billTo.email}</p>
            <p className="text-slate-600 font-medium">{billTo.phone}</p>
          </div>
        </div>

        {/* Notes Container */}
          <div className="bg-slate-50/70 rounded-2xl p-5 border border-slate-100 flex flex-col justify-start">
          <div className={`flex items-center gap-2`} style={{ color: color }}>
            <FileText className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider ">Notes</span>
          </div>
          <p className="text-xs mt-2 text-slate-500 leading-relaxed font-medium">
            {data.notes ?? 'It was a pleasure working with you on this project. Thank you for your trust and support.'}
          </p>
        </div>
      </div>

      {/* Line Items Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 mb-6">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr style={{ backgroundColor: color }} className={` text-white text-xs font-bold uppercase tracking-wider`}>
              <th className="py-3 px-4 w-12 text-center">#</th>
              <th className="py-3 px-4">Item / Service</th>
              <th className="py-3 px-4 w-2/5">Description</th>
              <th className="py-3 px-4 text-center">Qty</th>
              <th className="py-3 px-4 text-right">Unit Price</th>
              <th className="py-3 px-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-slate-100 bg-white">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="py-4 px-4 text-center text-slate-400 font-medium">{item.id}</td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 rounded-xl hidden sm:flex">
                      <FileText className={`w-4 h-4`} style={{ color: color }} />
                    </div>
                    <span className="font-bold text-slate-900">{item.name}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-slate-500 text-xs leading-relaxed font-medium">{item.description}</td>
                <td className="py-4 px-4 text-center text-slate-700 font-semibold">{(item.qty ?? 0).toLocaleString()}</td>
                <td className="py-4 px-4 text-right text-slate-600 font-medium">{formatCurrency(item.unitPrice ?? 0)}</td>
                <td className="py-4 px-4 text-right font-bold text-slate-900">{formatCurrency((item.qty ?? 0) * (item.unitPrice ?? 0))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary Calculations */}
      <div className=" flex justify-end mb-12">
        <div className="w-72 space-y-2 text-sm border-t border-slate-100 pt-4">
          <div className="flex justify-between text-slate-500">
            <span className="font-medium">Subtotal</span>
            <span className="font-bold text-slate-800">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between  text-slate-500 px-2 py-0.5 rounded-lg -mx-2">
            <span className="font-medium">Discount ({Number(data.discountRate ?? 0)}%)</span>
            <span className="font-bold">- {formatCurrency(discount)}</span>
          </div>
          <div className="flex justify-between text-slate-500 ">
            <span className="font-medium">Tax ({Number(data.taxRate ?? 0)}%)</span>
            <span className="font-bold ">{formatCurrency(tax)}</span>
          </div>
          <div className="flex justify-between items-center pt-3 border-t-2 border-slate-100 text-base">
            <span className="font-black text-slate-900">Total</span>
            <span className={`font-black text-xl`} style={{ color: color }}>{formatCurrency(total)}</span>
          </div>
        </div>
      </div>


      {/* Bottom Features Section */}
      {hasPaymentMethods || hasQR ? (
        <div className="  grid grid-cols-12 gap-6  bg-slate-50/60 rounded-3xl p-6 border border-slate-100 items-center mb-8">
          {hasPaymentMethods ? (
            <div className={`space-y-3 mt-6 ml-6 self-start ${hasQR ? 'col-span-5' : 'col-span-7'}`}>
              <h4 className={`text-xs font-bold`} style={{ color: color }}>Payment Information</h4>
              {(data.paymentMethods ?? []).map((pm, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-7 h-7 bg-white rounded-lg shadow-sm border border-slate-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Landmark className="w-4 h-4 text-gray-600" />
                  </div>
                  <div className="text-xs">
                    <p className="font-bold text-slate-800">{pm.methodName}</p>
                    <p className="text-slate-500 font-medium">
                      {pm.accountName}{pm.accountName && pm.accountNumber ? ' - ' : ''}{pm.accountNumber}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          <div className={`${hasPaymentMethods && hasQR ? 'col-span-4' : hasPaymentMethods || hasQR ? 'col-span-5' : 'col-span-12'} text-center flex flex-col items-center justify-center px-4`}>
            <div style={{color: color}} className={`w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center mb-2`}>
              <CheckCircle className="w-4 h-4" />
            </div>
            <h4 className={`text-sm font-bold`} style={{ color: color }}>Thank you!</h4>
            <p className="text-[11px] mt-2 text-slate-400 leading-normal font-medium max-w-[180px] text-justify">
              We truly appreciate the opportunity to serve you and be a part of your journey. Your business means a great deal to us, and we look forward to working with you again in the future.
            </p>
          </div>

          {hasQR ? (
            <div className={`${hasPaymentMethods ? 'col-span-3' : 'col-span-7'} flex flex-col items-center justify-center text-center`}>
              <span className={`text-[11px] mb-2 font-bold`} style={{ color: color }}>Scan to Pay</span>
              <div className="p-2.5 bg-white rounded-xl shadow-sm border border-slate-100 mb-1.5">
                {data.qrOption === 'upload' && data.qrImageUrl ? (
                  <Image src={data.qrImageUrl} alt="QR" width={80} height={80} className="h-20 w-20 object-contain" />
                ) : data.qrOption === 'fromLink' && data.paymentDetails?.['link'] && data.qrImageUrl ? (
                  <Image src={data.qrImageUrl} alt="QR" width={80} height={80} className="h-20 w-20 object-contain" />
                ) : (
                  <QrCode className="w-16 h-16 text-slate-900" strokeWidth={1.5} />
                )}
              </div>
              <span className="text-xs font-bold text-slate-800">{companyFrom.name}</span>
              <span className="text-[10px] text-slate-400 font-medium">Fast. Secure. Simple.</span>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="mb-8">
          <div className="bg-slate-50/70 rounded-2xl p-5 border border-slate-100 flex flex-col justify-start">
            <div className={`flex items-center gap-2`} style={{ color: color }}>
              <CheckCircle className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Thank You!</span>
            </div>
            <p className="text-xs mt-2 text-slate-500 leading-relaxed font-medium text-left">
                           We truly appreciate the opportunity to serve you and be a part of your journey. Your business means a great deal to us, and we look forward to working with you again in the future.
            </p>
          </div>
        </div>
      )}

      {/* Footer Navigation / Sub-Footer */}
      <div className="flex justify-end items-center text-xs text-slate-400 font-medium px-2">
        <div className="flex items-center gap-1">
          <span>Made with</span>
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
          <span>by <span className="font-bold text-slate-500">{companyFrom.name}</span></span>
        </div>
      </div>

    </div>
  );
};