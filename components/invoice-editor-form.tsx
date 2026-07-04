"use client";
import React, { useEffect } from "react";
import type { InvoiceData } from "./invoice-types";
import QRCode from 'qrcode';

type Props = {
  data: InvoiceData;
  onChange: (next: InvoiceData) => void;
  onReset?: () => void;
};



export const InvoiceEditorForm: React.FC<Props> = ({ data, onChange }) => {
  const update = (patch: Partial<InvoiceData>) => onChange({ ...data, ...patch });
  const addPaymentMethod = () => {
    const current = data.paymentMethods ?? [];
    if (current.length >= 3) return; // max 3
    update({
      paymentMethods: [
        ...current,
        { methodName: '', accountName: '', accountNumber: '' }
      ]
    });
  };

  const removePaymentMethod = (idx: number) => {
    const current = data.paymentMethods ?? [];
    update({ paymentMethods: current.filter((_, i) => i !== idx) });
  };

  const updatePaymentMethod = (idx: number, patch: Partial<{ methodName: string; accountName: string; accountNumber: string }>) => {
    const current = data.paymentMethods ?? [];
    const next = current.map((pm, i) => i === idx ? { ...pm, ...patch } : pm);
    update({ paymentMethods: next });
  };

const handleQrImageUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0] ?? null;

  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      update({ qrImageUrl: base64String });
    };
    reader.readAsDataURL(file);
  } else {
    update({ qrImageUrl: null });
  }
};


useEffect(() => {
  if (data.qrOption !== 'fromLink') {
    return;
  }

  const currentLink = data.paymentDetails?.['link'] || '';

  if (!currentLink) {
    if (data.qrImageUrl !== null) {
      update({ qrImageUrl: null });
    }
    return;
  }
  QRCode.toDataURL(
    currentLink,
    {
      width: 250,
      margin: 1,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    },
    (err, url) => {
      if (err) {
        console.error('Error generating QR base64:', err);
        return;
      }
      if (data.qrImageUrl !== url) {
        update({ qrImageUrl: url });
      }
    }
  );
}, [data.paymentDetails?.['link'], data.qrOption, data.qrImageUrl, update]);
useEffect(() => {
  if (data.qrOption !== 'fromLink' && data.qrImageUrl) {
    update({ qrImageUrl: null });
  }
}, [data.qrOption, update]);

  return (
<section className={`space-y-4 sm:space-y-5 [&_input]:min-w-0 ${document.documentElement.getAttribute('data-theme') === 'dark' ? '[&_input]:bg-gray-700 [&_textarea]:bg-gray-700' : 'bg-white'} [&_textarea]:min-w-0`}>

      {/* Business Information */}
      <div className="rounded-[20px] border border-border bg-surfaceAlt p-4 sm:p-5">
        <h3 className="font-heading text-[22px] font-semibold">Business Information</h3>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <input
            placeholder="Business Name"
            value={data.from?.name ?? ""}
            onChange={(e) => update({ from: { ...(data.from ?? {}), name: e.target.value } })}
            className="rounded-[16px] border border-border px-4 py-3 outline-none focus:border-primary text-[16px]"
          />

          <input
            placeholder="Tagline (Optional)"
            value={data.from?.tagline ?? ""}
            onChange={(e) => update({ from: { ...(data.from ?? {}), tagline: e.target.value } })}
            className="rounded-[16px] border border-border px-4 py-3 outline-none focus:border-primary text-[16px]"
          />

          <input
            placeholder="Email"
            value={data.from?.email ?? ""}
            onChange={(e) => update({ from: { ...(data.from ?? {}), email: e.target.value } })}
            className="rounded-[16px] border border-border px-4 py-3 outline-none focus:border-primary text-[16px]"
          />

          <input
            placeholder="Phone Number"
            value={data.from?.phone ?? ""}
            onChange={(e) => update({ from: { ...(data.from ?? {}), phone: e.target.value } })}
            className="rounded-[16px] border border-border px-4 py-3 outline-none focus:border-primary text-[16px]"
          />
        </div>

        <textarea
          placeholder="Business Address (one line per row)"
          rows={3}
          value={(data.from?.address ?? []).join("\n")}
          onChange={(e) => update({ from: { ...(data.from ?? {}), address: e.target.value.split("\n") } })}
          className="mt-4 w-full rounded-[16px] border border-border px-4 py-3 outline-none focus:border-primary text-[16px]"
        />
      </div>

      {/* Client Information */}
      <div className="rounded-[20px] border border-border bg-surfaceAlt p-4 sm:p-5">
        <h3 className="font-heading text-[22px] font-semibold">Client Information</h3>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <input
            placeholder="Client Company"
            value={data.to?.company ?? ""}
            onChange={(e) => update({ to: { ...(data.to ?? {}), company: e.target.value } })}
            className="rounded-[16px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary"
          />

          <input
            placeholder="Attention To"
            value={data.to?.attn ?? ""}
            onChange={(e) => update({ to: { ...(data.to ?? {}), attn: e.target.value } })}
            className="rounded-[16px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary"
          />

          <input
            placeholder="Client Email"
            value={data.to?.email ?? ""}
            onChange={(e) => update({ to: { ...(data.to ?? {}), email: e.target.value } })}
            className="rounded-[16px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary"
          />

          <input
            placeholder="Client Phone"
            value={data.to?.phone ?? ""}
            onChange={(e) => update({ to: { ...(data.to ?? {}), phone: e.target.value } })}
            className="rounded-[16px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary"
          />
        </div>

        <textarea
          placeholder="Client Address"
          rows={3}
          value={(data.to?.address ?? []).join("\n")}
          onChange={(e) => update({ to: { ...(data.to ?? {}), address: e.target.value.split("\n") } })}
          className="mt-4 w-full rounded-[16px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary"
        />
      </div>

      {/* Invoice Details */}
      <div className="rounded-[20px] border border-border bg-surfaceAlt p-4 sm:p-5">
        <h3 className="font-heading text-[22px] font-semibold">Invoice Details</h3>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <input
            placeholder="Invoice Number"
            value={data.invoiceNo ?? ""}
            onChange={(e) => update({ invoiceNo: e.target.value })}
            className="rounded-[16px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary "
          />

          <select
            value={data.currency ?? 'USD'}
            onChange={(e) => update({ currency: e.target.value })}
            className={`rounded-[16px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary focus:ring-1 focus:ring-primary ${document.documentElement.getAttribute('data-theme') === 'dark' ? 'bg-gray-700 text-white' : 'bg-white text-black'}`}
          >
            <option value="PKR">PKR - Pakistani Rupee</option>
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="GBP">GBP - British Pound</option>
            <option value="AED">AED - UAE Dirham</option>
            <option value="SAR">SAR - Saudi Riyal</option>
            <option value="INR">INR - Indian Rupee</option>
            <option value="CAD">CAD - Canadian Dollar</option>
            <option value="AUD">AUD - Australian Dollar</option>
          </select>

          <input
            type="date"
            value={data.date ?? ''}
            onChange={(e) => update({ date: e.target.value })}
            className="rounded-[16px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary "
          />

          <input
            type="date"
            value={data.dueDate ?? ''}
            onChange={(e) => update({ dueDate: e.target.value })}
            className="rounded-[16px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary "
          />

          <input
            type="number"
            step="0.01"
            min="0"
            placeholder="Discount %"
            value={String(data.discountRate ?? null)}
            onChange={(e) => update({ discountRate: Number(e.target.value) })}
            className="rounded-[16px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary "
          />

          <input
            type="number"
            step="0.01"
            min="0"
            placeholder="Tax %"
            value={String(data.taxRate ?? null)}
            onChange={(e) => update({ taxRate: Number(e.target.value) })}
            className="rounded-[16px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary "
          />

          {/* <select
            className="rounded-[16px] border border-border px-4 py-3"
          >
            <option>Draft</option>
            <option>Pending</option>
            <option>Paid</option>
          </select> */}
        </div>
      </div>

      {/* Items */}
      <div className="rounded-[20px] border border-border bg-surfaceAlt p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-[22px] font-semibold">Invoice Items</h3>
          <button
            onClick={() => {
              const next = [...(data.items ?? [])];
              next.push({ id: data.items?.length ? String(Math.max(...data.items.map((i) => Number(i.id))) + 1) : '1', name: '', description: '', });
              update({ items: next });
            }}
            className="rounded-full  ml-2 bg-primary px-3 py-0.5 sm:px-4 sm:py-2 font-medium text-white"
          >
             <span className="text-2xl sm:hidden">+</span>
            <span className="hidden sm:block">Add Item</span> 
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {(data.items ?? []).map((item, idx) => (
            <div key={item.id} className="rounded-[16px] border border-border bg-card p-4">
              <input
                placeholder="Item Name"
                value={item.name ?? ''}
                onChange={(e) => {
                  const next = [...(data.items ?? [])];
                  next[idx] = { ...next[idx], name: e.target.value };
                  update({ items: next });
                }}
                className="mb-3 w-full rounded-[14px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary "
              />

              <textarea
                rows={2}
                placeholder="Description"
                value={item.description ?? ''}
                onChange={(e) => {
                  const next = [...(data.items ?? [])];
                  next[idx] = { ...next[idx], description: e.target.value };
                  update({ items: next });
                }}
                className="mb-3 w-full rounded-[14px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary "
              />

              <div className="grid gap-3 md:grid-cols-2">
                <input
                  type="number"
                  placeholder="Quantity"
                  value={String(item.qty ?? null)}
                  onChange={(e) => {
                    const next = [...(data.items ?? [])];
                    next[idx] = { ...next[idx], qty: Number(e.target.value) };
                    update({ items: next });
                  }}
                  className="rounded-[14px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary "
                />

                <input
                  type="number"
                  placeholder="Unit Price"
                  value={String(item.unitPrice ?? null)}
                  onChange={(e) => {
                    const next = [...(data.items ?? [])];
                    next[idx] = { ...next[idx], unitPrice: Number(e.target.value) };
                    update({ items: next });
                  }}
                  className="rounded-[14px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary "
                />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm text-slate-600 font-semibold">Total: {(item.qty ?? 0) * (item.unitPrice ?? 0)}</span>
                <button
                  onClick={() => {
                    const next = [...(data.items ?? [])];
                    next.splice(idx, 1);
                    update({ items: next });
                  }}
                  className="text-xs text-red-600 hover:text-red-700 font-medium"
                >
                  Remove Item
                </button>
              </div>
            </div>
          ))}

          {(data.items ?? []).length === 0 && (
            <div className="text-sm text-slate-500 italic py-2">
              No items added. Click &apos;Add Item&apos; to add one.
            </div>
          )}
        </div>
      </div>
         

      {/* Payment Methods */}
      <div className="rounded-[20px] border border-border bg-surfaceAlt p-4 sm:p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading min-w-max text-[20px] sm:text-[22px] font-semibold">Payment Information</h3>
          <button
            onClick={addPaymentMethod}
            disabled={(data.paymentMethods ?? []).length >= 3}
            className="text-[12px] md:text-[16px] ml-2 rounded-full bg-primary px-3 py-0.5 sm:px-4 sm:py-2  font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="text-2xl sm:hidden">+</span>
            <span className="hidden sm:block">Add Payment Method</span>
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="text-sm font-medium text-slate-600">
            Payment Methods ({(data.paymentMethods ?? []).length}/3)
          </div>

          {(data.paymentMethods ?? []).map((pm, idx) => (
            <div key={idx} className="rounded-[16px] border border-border bg-card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700">Method {idx + 1}</span>
                <button
                  onClick={() => removePaymentMethod(idx)}
                  className="text-xs text-red-600 hover:text-red-700 font-medium"
                >
                  Remove
                </button>
              </div>

          <div className="grid gap-3 md:grid-cols-3 min-w-0">
                <input
                  placeholder="Method Name (e.g., UBL Bank Transfer)"
                  value={pm.methodName}
                  onChange={(e) => updatePaymentMethod(idx, { methodName: e.target.value })}
                  className="rounded-[14px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary "
                />
                <input
                  placeholder="Account Name (e.g., AHMAD)"
                  value={pm.accountName}
                  onChange={(e) => updatePaymentMethod(idx, { accountName: e.target.value })}
                  className="rounded-[14px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary "
                />
                <input
                  placeholder="Account Number"
                  value={pm.accountNumber}
                  onChange={(e) => updatePaymentMethod(idx, { accountNumber: e.target.value })}
                  className="rounded-[14px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary "
                />
              </div>
            </div>
          ))}

          {(data.paymentMethods ?? []).length === 0 && (
            <div className="text-sm text-slate-500 italic py-2">
              No payment methods added. Click &apos;Add Payment Method&apos; to add one.
            </div>
          )}

          <div className="pt-3">
            <div className="text-sm font-medium">Scan to pay QR Code:</div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2">
              <label className="inline-flex items-center gap-2"><input type="radio" name="qr" checked={data.qrOption === 'none'} onChange={() => update({ qrOption: 'none' })} /> No QR</label>
              <label className="inline-flex items-center gap-2"><input type="radio" name="qr" checked={data.qrOption === 'upload'} onChange={() => update({ qrOption: 'upload' })} /> Upload QR Image</label>
              <label className="inline-flex items-center gap-2"><input type="radio" name="qr" checked={data.qrOption === 'fromLink'} onChange={() => update({ qrOption: 'fromLink' })} /> Generate From Payment Link</label>
            </div>

            {data.qrOption === 'upload' && (
              <input type="file" placeholder="QR image" accept="image/*" onChange={handleQrImageUrlChange} className="mt-3 w-full rounded-[12px] border border-border px-3 py-2 text-[16px] outline-none focus:border-primary" />
            )}

            {data.qrOption === 'fromLink' && (
              <input type="text" placeholder="Payment link (used to generate QR)" value={data.paymentDetails?.['link'] || ''} className="mt-3 w-full rounded-[12px] border border-border px-3 py-2 text-[16px] outline-none focus:border-primary"
              onChange={(e) => {
                update({
                  paymentDetails: {
                    ...data.paymentDetails,
                    link: e.target.value
                  }
                });
              }} />
            )}

          </div>
        </div>
      </div>

      {/* Notes & Terms */}
      <div className="rounded-[20px] border border-border bg-surfaceAlt p-4 sm:p-5">
        <h3 className="font-heading text-[22px] font-semibold">Notes & Terms</h3>

        <textarea
          rows={4}
          placeholder="Thank you for your business..."
          value={data.notes ?? ''}
          onChange={(e) => update({ notes: e.target.value })}
          className="mt-5 w-full rounded-[16px] border border-border px-4 py-3 text-[16px] outline-none focus:border-primary"
        />

      </div>

     
  
    </section>
  );
};
