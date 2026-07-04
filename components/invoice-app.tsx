"use client";
import React, { useState, useEffect, useRef } from 'react';
import { InvoiceEditorForm } from './invoice-editor-form';
import { InvoicePreview } from './invoice-preview';
import type { InvoiceData } from './invoice-types';
import { defaultInvoiceData } from './invoice-types';
import { RotateCcw } from 'lucide-react';

export const InvoiceApp: React.FC<{ 
  initialData?: InvoiceData; 
  onDataChange?: (data: InvoiceData) => void 
}> = ({ initialData, onDataChange }) => {
  const [data, setData] = useState<InvoiceData>(initialData ?? defaultInvoiceData);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const asideRef = useRef<HTMLElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  
  const [isFixed, setIsFixed] = useState(false);
  const [asideStyle, setAsideStyle] = useState<React.CSSProperties>({});
  const [mobileScale, setMobileScale] = useState<number>(1);

  const update = (patch: Partial<InvoiceData>) => {
    const newData = { ...data, ...patch };
    setData(newData);
    onDataChange?.(newData);
  };
  
  const resetData = () => {
    const defaultData = defaultInvoiceData;
    defaultData.invoiceNo = `INV-${Date.now().toString().slice(-6)}`;
    update(defaultData);
  };

  const handleLogoUrl = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => update({ logoUrl: reader.result as string });
      reader.readAsDataURL(file);
    } else {
      update({ logoUrl: null });
    }
  };

  useEffect(() => {
    const handleScrollAndResize = () => {
      if (!containerRef.current || !asideRef.current) return;
      
      const parentRect = containerRef.current.getBoundingClientRect();
      const isDesktop = window.innerWidth >= 1024;

      // Handle Mobile/Tablet Scaling Logic dynamically
      if (!isDesktop) {
        setIsFixed(false);
        setAsideStyle({});
        asideRef.current.style.transform = 'none';

        // Calculate scale to fit an 850px wide document into the phone viewport padding rules
        if (previewContainerRef.current) {
          const availableWidth = previewContainerRef.current.clientWidth;
          // Scale it perfectly to the exact container width boundary
          const scaleRatio = availableWidth / 850; 
          setMobileScale(scaleRatio);
        }
        return;
      }

      // Desktop sticky handling math logic
      const calculatedWidth = (parentRect.width * 4) / 12 - 14; 
      const rightPosition = window.innerWidth - parentRect.right;

      if (parentRect.top <= 24) {
        if (parentRect.bottom <= asideRef.current.offsetHeight + 24) {
          setIsFixed(false);
          setAsideStyle({
            width: `${calculatedWidth}px`,
            position: 'relative'
          });
          asideRef.current.style.transform = `translateY(${parentRect.height - asideRef.current.offsetHeight}px)`;
        } else {
          setIsFixed(true);
          setAsideStyle({
            width: `${calculatedWidth}px`,
            position: 'fixed',
            top: '24px',
            right: `${rightPosition}px`
          });
          asideRef.current.style.transform = 'none';
        }
      } else {
        setIsFixed(false);
        setAsideStyle({
          width: `${calculatedWidth}px`,
          position: 'relative'
        });
        asideRef.current.style.transform = 'none';
      }
    };

    window.addEventListener('scroll', handleScrollAndResize, { passive: true });
    window.addEventListener('resize', handleScrollAndResize);
    handleScrollAndResize();

    return () => {
      window.removeEventListener('scroll', handleScrollAndResize);
      window.removeEventListener('resize', handleScrollAndResize);
    };
  }, []);

  return (
    <div ref={containerRef} className="mt-2 grid gap-5 items-start grid-cols-1 lg:grid-cols-[8fr_4fr] relative">
      
      {/* Forms/Editor section wrapper layer */}
      <section className="order-2 lg:order-1 rounded-[20px] border border-border bg-card p-4 md:p-6 shadow-sm">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-[13px] uppercase tracking-[0.18em] text-primary">Invoice editor</p>
            <h2 className="mt-2 min-w-max font-heading text-[22px] md:text-[28px] font-semibold tracking-[-0.05em]">Create your invoice</h2>
            <p className="mt-2 text-[16px] text-muted">Everything updates instantly in the preview as you edit your invoice.</p>
          </div>
          <button
            onClick={resetData}
            className="rounded-full hidden sm:flex items-center border border-border px-4 md:px-6  py-2 text-sm font-medium hover:bg-surfaceAlt transition-colors"
          >
            <RotateCcw className="md:h-5 md:w-5 h-4 w-4 mr-2" />
            <span className="text-[12px] md:text-[16px]">Reset</span>
          </button>
        </div>

        <div>
          <InvoiceEditorForm data={data} onChange={update} />
        </div>
      </section>

      {/* Aside Preview and Configuration Column Container */}
      <aside 
        ref={asideRef}
        style={asideStyle}
        className="order-1 lg:order-2 flex flex-col gap-6 h-max items-start justify-center overflow-hidden rounded-[20px] border border-border bg-card p-4 shadow-sm z-40 w-full lg:w-auto"
      >
        
        {/* FIXED RESPONsIVE CANVAS CONTAINER */}
        <div 
          ref={previewContainerRef}
          className="w-full relative overflow-hidden rounded-xl flex items-start justify-center"
          // This matches the dynamic calculated scale layout matrix box height so no empty gap appears below it
          style={{ 
            height: typeof window !== 'undefined' && window.innerWidth < 1024 
              ? `${1190 * mobileScale}px`  // Multiplied invoice content baseline height 
              : 'auto' 
          }}
        >
          <div 
            className="origin-top-left lg:origin-top"
            style={
              typeof window !== 'undefined' && window.innerWidth >= 1024 
                ? { zoom: 0.45 } 
                : { 
                    transform: `scale(${mobileScale})`,
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    width: '850px' 
                  }
            }
          >
            <InvoicePreview invoiceData={data} />
            
          </div>
          
        </div>
       
        <div className="rounded-[20px] w-full border border-border bg-surfaceAlt p-5">
          <h3 className="font-heading text-[22px] font-semibold">Branding (Optional)</h3>
          <div className="mt-4">
            <label className="block text-sm font-medium mb-2">Invoice Logo (215 * 215 px)</label>
            <input type="file" onChange={handleLogoUrl} accept='image/*' className="w-full cursor-pointer rounded-[12px] border border-border px-3 py-2 text-[16px] outline-none focus:border-primary" />
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium mb-2">Branding Color</label>
            <input type="color" value={data.color ?? '#000000'} onChange={(e) => update({ color: e.target.value })} className="w-16 h-10 rounded-[12px] border border-border px-3 py-2 text-[16px] outline-none bg-white" />
          </div>
        </div>
      </aside>

    </div>
  );
};