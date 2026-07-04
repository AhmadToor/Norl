export type Address = string[];

export type Party = {
  name?: string;
  tagline?: string;
  address?: Address;
  email?: string;
  phone?: string;
};

export type InvoiceItem = {
  id: string;
  name?: string;
  description?: string;
  qty?: number;
  unitPrice?: number;
};

export type QROption = 'none' | 'upload' | 'fromLink';

export type PaymentMethodDetail = {
  methodName: string;
  accountName: string;
  accountNumber: string;
};

export type InvoiceData = {
  invoiceNo?: string;
  date?: string;
  dueDate?: string;
  from?: Party;
  to?: Party & { attn?: string; company?: string };
  items?: InvoiceItem[];
  notes?: string;
  terms?: string;
  currency?: string;
  paymentMethods?: PaymentMethodDetail[];
  paymentDetails?: Record<string, string>;
  qrOption?: QROption;
  qrImageUrl?: string | null;
  logoUrl?: string | null;
  discountRate?: number;
  taxRate?: number;
  color?: string;
};

export const defaultInvoiceData: InvoiceData = {
  invoiceNo: `INV-${Date.now().toString().slice(-6)}`,
  date: new Date().toISOString().slice(0, 10),
  dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  from: {
    name: 'Norl',
    tagline: 'Tools to run your business smoothly',
    address: ['123 Business Avenue', 'Lahore, Punjab 54000', 'Pakistan'],
    email: 'hello@norl.app',
    phone: '+92 300 1234567'
  },
  to: {
    company: 'Client Company',
    attn: '',
    address: ['Client Address Line 1'],
    email: '',
    phone: ''
  },
  items: [
    { id: '1', name: 'Service', description: 'Describe the service' }
  ],
  notes: 'Thank you for your business and trust. Please complete the payment by the due date using any of the payment methods provided below. We look forward to serving you again.',
  terms: 'Payment due within 7 days.',
  currency: 'PKR',
  paymentMethods: [{
    methodName: 'HSBC Bank Transfer', accountName: 'Norl', accountNumber: '1234567890'}
  ],
  paymentDetails: {},
  qrOption: 'none',
  qrImageUrl: '',
  logoUrl: '',
  discountRate: undefined,
  taxRate: undefined,
  color: '#2563EB'
};
