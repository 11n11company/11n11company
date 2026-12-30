import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Receipt,
  MessageSquare,
  Bot,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  ListChecks,
  CheckCircle2,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import billingOrders from '../assets/products/billing/01-orders.png';
import billingDashboard from '../assets/products/billing/02-dashboard.jpg';
import billingInvoices from '../assets/products/billing/03-invoices.png';
import billingReports from '../assets/products/billing/04-reports.png';
import billingTables from '../assets/products/billing/05-tables.png';
import billingInventory from '../assets/products/billing/06-inventory.png';
import billingWizard from '../assets/products/billing/07-setup-wizard.jpg';
import billingCategories from '../assets/products/billing/08-categories.png';
import billingUnits from '../assets/products/billing/09-units.png';

interface ProductsProps {
  onOpenContactModal?: () => void;
}

const BILLING_SCREENS = [
  { label: 'Executive Dashboard', src: billingDashboard },
  { label: 'Order Management', src: billingOrders },
  { label: 'Invoice Management', src: billingInvoices },
  { label: 'Business Reports', src: billingReports },
  { label: 'Table Management', src: billingTables },
  { label: 'Inventory Dashboard', src: billingInventory },
  { label: 'Inventory Setup Wizard', src: billingWizard },
  { label: 'Ingredient Categories', src: billingCategories },
  { label: 'Measurement Units', src: billingUnits },
];

const BILLING_FEATURE_GROUPS = [
  {
    category: 'Key Loyalty & Points Features',
    items: [
      'Purchase Points Engine with configurable earn rules & rounding (FLOOR / ROUND / CEIL)',
      'Manual Loyalty Points Adjustment with reason & full auditable Points Ledger',
      'Visit & Stamp-Card Rewards (Free Product, % Discount, Flat ₹, or Bonus Points)',
      'Live Stamp Card Preview, Draft & Publish workflow, and Scheduled Activation',
      'Reward Wallet & direct POS checkout redemption',
      'Group Bill QR Check-Ins so multiple guests earn qualifying visits',
      'OTP-Verified Customer Loyalty Portal with Points, Stamp Progress & Member ID QR',
    ],
  },
  {
    category: 'POS, Orders & Kitchen',
    items: [
      'Fast Cashier POS with search, item codes, categories & split payments (Cash / UPI / Card)',
      'Live Dine-In Tables, Waiter App & incremental Kitchen Order Tickets (KOT)',
      'Dedicated Parcel / Takeaway queue with payment guards before handover',
      'Statutory GST invoices, Admin edit, void/delete audit trail & refunds/credit notes',
      'Quick 4-digit PIN Cashier Switch right at the terminal',
    ],
  },
  {
    category: 'QR Digital Menu & Self-Ordering',
    items: [
      'Public digital menu synced live with POS pricing, branding & printable table QRs',
      'Guest QR table self-ordering with real-time cashier alerts & accept controls',
    ],
  },
  {
    category: 'Customer CRM & WhatsApp Automation',
    items: [
      'Customer directory, mobile lookup, purchase history, consent & QR self-registration',
      'Meta WhatsApp Cloud API event rules, template verification & quiet hours',
      'Daily rate caps & outbox monitor with retry/cancel controls',
    ],
  },
  {
    category: 'Finance, Expenses & Business Reports',
    items: [
      'Custom expense types & daily expense tracking by payment mode, vendor & brand',
      'Live Executive Dashboard (Net Sales, Revenue, GST, AOV, Expenses & Payment Split)',
      'Summary, Period Breakdown, Payment, GST, Product & Cashier-Wise sales reports',
      'One-click PDF Report generation and download',
    ],
  },
  {
    category: 'Catalog, Inventory & System Admin',
    items: [
      'Multi-brand & multi-outlet company setup with GSTIN & state code',
      'Catalog with product images, categories & GST/Cess tax slabs',
      'Inventory & Recipes (BOM), stock adjustments, wastage logs & setup wizard',
      'Android/Wi-Fi Print Agent, real-time SSE sync, RBAC, audit logs & backups',
    ],
  },
];

export const Products: React.FC<ProductsProps> = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
  const [demoProduct, setDemoProduct] = useState<string | null>(null);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoError, setDemoError] = useState<string | null>(null);
  const [isDemoSubmitting, setIsDemoSubmitting] = useState(false);
  const [demoForm, setDemoForm] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    budget: '',
  });

  const openDemoModal = (productName: string) => {
    setDemoSubmitted(false);
    setDemoError(null);
    setDemoProduct(productName);
  };

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsDemoSubmitting(true);
    setDemoError(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '89f888d7-5447-42e8-8f4d-1ab85e0446d8',
          subject: `Demo Request: ${demoProduct} — ${demoForm.businessName} (${demoForm.name})`,
          from_name: '11n11 Company Website',
          replyto: demoForm.email,
          product: demoProduct || '',
          name: demoForm.name,
          business_name: demoForm.businessName,
          email: demoForm.email,
          phone: demoForm.phone,
          budget: demoForm.budget,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || 'Unable to send request right now. Please email us directly.'
        );
      }

      setDemoSubmitted(true);
      setDemoForm({ name: '', businessName: '', email: '', phone: '', budget: '' });
      setTimeout(() => {
        setDemoSubmitted(false);
        setDemoProduct(null);
      }, 3000);
    } catch (error) {
      console.error('Demo submission error:', error);
      setDemoError(
        error instanceof Error
          ? error.message
          : 'Could not send request. Please email 11n11company@gmail.com directly.'
      );
    } finally {
      setIsDemoSubmitting(false);
    }
  };

  const prevSlide = () =>
    setActiveSlide((prev) => (prev === 0 ? BILLING_SCREENS.length - 1 : prev - 1));
  const nextSlide = () =>
    setActiveSlide((prev) => (prev === BILLING_SCREENS.length - 1 ? 0 : prev + 1));

  const currentScreen = BILLING_SCREENS[activeSlide];

  return (
    <section id="products" className="py-24 sm:py-32 bg-[#F7F8FA] border-t border-[#E6E8ED]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-6"
        >
          <div>
            <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0C] block mb-3">
              Products & Platforms
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0A0A0C] tracking-tight leading-tight">
              Ready-to-deploy{' '}
              <span className="text-[#525560]">software.</span>
            </h2>
          </div>

          <p className="font-sans text-sm text-[#525560] max-w-sm leading-relaxed">
            Built in-house by 11n11 to help businesses streamline billing, automate customer conversations, and scale faster.
          </p>
        </motion.div>

        {/* 2-Column Products Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* CARD 1: BILLING & CLOUD POS SOFTWARE */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="group bg-white border border-[#E6E8ED] hover:border-[#0A0A0C] rounded-3xl p-5 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-[0_14px_38px_-16px_rgba(10,10,12,0.08)]"
          >
            <div>
              {/* Real Screenshot Carousel */}
              <div className="mb-7">
                <div className="relative bg-[#F7F8FA] border border-[#E6E8ED] rounded-2xl p-3 sm:p-4">
                  <div className="flex items-center justify-between mb-3 px-1">
                    <span className="text-[11px] font-sans font-semibold text-[#0A0A0C]">
                      {currentScreen.label}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-[#7A7E89]">
                        {activeSlide + 1} / {BILLING_SCREENS.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsLightboxOpen(true)}
                        className="p-1.5 rounded-lg bg-white border border-[#E6E8ED] text-[#525560] hover:text-[#0A0A0C] hover:border-[#0A0A0C] transition-colors cursor-pointer"
                        aria-label="Open full-screen preview"
                      >
                        <Maximize2 size={12} />
                      </button>
                    </div>
                  </div>

                  <div
                    onClick={() => setIsLightboxOpen(true)}
                    className="relative overflow-hidden rounded-xl border border-[#E6E8ED] bg-white cursor-pointer"
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentScreen.src}
                        src={currentScreen.src}
                        alt={currentScreen.label}
                        initial={{ opacity: 0.25 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0.25 }}
                        transition={{ duration: 0.2 }}
                        className="w-full h-auto block object-contain"
                      />
                    </AnimatePresence>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        prevSlide();
                      }}
                      className="absolute left-2 sm:left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 border border-[#E6E8ED] shadow-md flex items-center justify-center text-[#0A0A0C] hover:bg-[#0A0A0C] hover:text-white transition-colors cursor-pointer"
                      aria-label="Previous screenshot"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        nextSlide();
                      }}
                      className="absolute right-2 sm:right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 border border-[#E6E8ED] shadow-md flex items-center justify-center text-[#0A0A0C] hover:bg-[#0A0A0C] hover:text-white transition-colors cursor-pointer"
                      aria-label="Next screenshot"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 mt-3.5">
                    {BILLING_SCREENS.map((screen, idx) => (
                      <button
                        key={screen.label}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`View ${screen.label}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === activeSlide
                            ? 'w-5 bg-[#0A0A0C]'
                            : 'w-1.5 bg-[#D4D7DF] hover:bg-[#7A7E89]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Meta Row */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center text-[#0A0A0C]">
                  <Receipt size={20} strokeWidth={1.8} />
                </div>
                <span className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-[#525560]">
                  Cloud POS · SaaS Product
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0C] tracking-tight mb-3">
                Billing & Cloud POS Software
              </h3>
              <p className="font-sans text-sm text-[#525560] leading-relaxed mb-6">
                Complete cloud-based billing, loyalty points & stamp rewards, QR self-ordering, WhatsApp Cloud API automation, inventory/recipes, and GST reporting for multi-outlet businesses.
              </p>

              {/* Key Feature Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  'POS, Dine-In, Parcel & KOT',
                  'Loyalty Points & Stamp Cards',
                  'QR Menu & Self-Ordering',
                  'Meta WhatsApp Automation',
                  'GST Reports, Expenses & PDF',
                  'Inventory, BOM & Multi-Brand',
                ].map((feat) => (
                  <div key={feat} className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#0A0A0C] font-medium">
                    <span className="w-5 h-5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center shrink-0">
                      <Check size={11} strokeWidth={2.5} className="text-[#0A0A0C]" />
                    </span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Footer */}
            <div className="pt-5 border-t border-[#F0F1F5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIsFeaturesOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#E6E8ED] bg-[#F7F8FA] text-[#0A0A0C] text-xs font-semibold hover:border-[#0A0A0C] transition-all duration-300 cursor-pointer"
              >
                <ListChecks size={14} />
                <span>View All Features</span>
              </button>

              <button
                onClick={() => openDemoModal('Billing & Cloud POS Software')}
                className="group/btn w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0A0A0C] text-white text-xs font-semibold hover:bg-[#27272A] transition-all duration-300 cursor-pointer active:scale-95 shrink-0"
              >
                <span>Request Demo</span>
                <ArrowUpRight size={13} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
              </button>
            </div>
          </motion.div>

          {/* CARD 2: WHATSAPP AUTOMATION */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group bg-white border border-[#E6E8ED] hover:border-[#0A0A0C] rounded-3xl p-5 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-[0_14px_38px_-16px_rgba(10,10,12,0.08)]"
          >
            <div>
              {/* Embedded UI Preview */}
              <div className="mb-7">
                <div className="bg-[#08080A] text-white rounded-2xl p-5 sm:p-7 border border-white/10 min-h-[260px] flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <Bot size={15} className="text-white/75" />
                      <span className="font-sans text-xs font-semibold tracking-wide text-white/85">
                        WhatsApp Flow Engine
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-2.5 py-0.5 rounded-full">
                      24/7 ACTIVE
                    </span>
                  </div>

                  <div className="space-y-3.5 my-auto">
                    <div className="flex justify-start">
                      <div className="bg-white/10 text-white/90 text-xs leading-relaxed px-4 py-2.5 rounded-2xl rounded-tl-sm max-w-[85%]">
                        Hi, I'd like to check prices and book a demo.
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <div className="bg-white text-[#0A0A0C] text-xs leading-relaxed px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-[88%] font-medium">
                        Welcome! Choose an option below and I'll handle it instantly.
                      </div>
                    </div>

                    <div className="flex flex-wrap justify-end gap-2 pt-1">
                      <span className="text-[11px] font-semibold border border-white/25 text-white/85 px-3.5 py-1.5 rounded-full">
                        View Pricing
                      </span>
                      <span className="text-[11px] font-semibold bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 px-3.5 py-1.5 rounded-full">
                        Book Demo ✓
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center text-[#0A0A0C]">
                  <MessageSquare size={20} strokeWidth={1.8} />
                </div>
                <span className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-[#525560]">
                  AI & Automation
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0C] tracking-tight mb-3">
                WhatsApp Automation
              </h3>
              <p className="font-sans text-sm text-[#525560] leading-relaxed mb-6">
                Meta WhatsApp Cloud API automation built to reply instantly, verify templates, run event-based messaging, capture leads, and manage outbox delivery with retries.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  'Meta WhatsApp Cloud API',
                  'Event-Based Auto-Replies',
                  'Templates, Caps & Quiet Hours',
                  'CRM Sync & Outbox Monitor',
                ].map((feat) => (
                  <div key={feat} className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#0A0A0C] font-medium">
                    <span className="w-5 h-5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center shrink-0">
                      <Check size={11} strokeWidth={2.5} className="text-[#0A0A0C]" />
                    </span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-[#F0F1F5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="font-sans text-xs text-[#7A7E89] font-medium">
                Available for custom deployment
              </span>

              <button
                onClick={() => openDemoModal('WhatsApp Automation')}
                className="group/btn w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0A0A0C] text-white text-xs font-semibold hover:bg-[#27272A] transition-all duration-300 cursor-pointer active:scale-95 shrink-0"
              >
                <span>Request Demo</span>
                <ArrowUpRight size={13} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* FULL-SCREEN LIGHTBOX FOR BILLING SCREENSHOTS */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0A0A0C]/70 backdrop-blur-sm"
            onClick={() => setIsLightboxOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-5xl w-full rounded-3xl p-4 sm:p-7 border border-[#E6E8ED] shadow-2xl relative max-h-[92vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4 gap-3">
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7A7E89] block">
                    Billing & POS Software · {activeSlide + 1} / {BILLING_SCREENS.length}
                  </span>
                  <h3 className="font-display text-lg sm:text-2xl font-bold text-[#0A0A0C] truncate">
                    {currentScreen.label}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  className="p-2 rounded-full bg-[#F7F8FA] border border-[#E6E8ED] text-[#525560] hover:text-[#0A0A0C] transition-colors cursor-pointer shrink-0"
                  aria-label="Close preview"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="relative bg-[#F7F8FA] border border-[#E6E8ED] rounded-2xl p-2 sm:p-3">
                <img
                  src={currentScreen.src}
                  alt={currentScreen.label}
                  className="w-full h-auto block rounded-xl object-contain"
                />
                <button
                  type="button"
                  onClick={prevSlide}
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 border border-[#E6E8ED] shadow-lg flex items-center justify-center text-[#0A0A0C] hover:bg-[#0A0A0C] hover:text-white transition-colors cursor-pointer"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 border border-[#E6E8ED] shadow-lg flex items-center justify-center text-[#0A0A0C] hover:bg-[#0A0A0C] hover:text-white transition-colors cursor-pointer"
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1 mt-4 sm:flex-wrap sm:justify-center">
                {BILLING_SCREENS.map((screen, idx) => (
                  <button
                    key={screen.label}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      idx === activeSlide
                        ? 'bg-[#0A0A0C] text-white'
                        : 'bg-[#F4F4F5] text-[#525560] hover:bg-[#E4E4E7]'
                    }`}
                  >
                    {screen.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FULL KEY FEATURES MODAL */}
      <AnimatePresence>
        {isFeaturesOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0A0A0C]/70 backdrop-blur-sm"
            onClick={() => setIsFeaturesOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-4xl w-full rounded-3xl p-5 sm:p-8 border border-[#E6E8ED] shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[#E6E8ED]">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7A7E89] block mb-1">
                    11n11 Cloud POS
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A0A0C] tracking-tight">
                    Complete Feature Suite
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsFeaturesOpen(false)}
                  className="p-2 rounded-full bg-[#F7F8FA] border border-[#E6E8ED] text-[#525560] hover:text-[#0A0A0C] transition-colors cursor-pointer shrink-0"
                  aria-label="Close features modal"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {BILLING_FEATURE_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="bg-[#F7F8FA] border border-[#E6E8ED] rounded-2xl p-5"
                  >
                    <h4 className="font-display text-base font-bold text-[#0A0A0C] mb-3.5">
                      {group.category}
                    </h4>
                    <ul className="space-y-2.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#3F434D] leading-relaxed"
                        >
                          <span className="w-4 h-4 rounded-full bg-white border border-[#D4D7DF] flex items-center justify-center shrink-0 mt-0.5">
                            <Check size={10} strokeWidth={2.5} className="text-[#0A0A0C]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#E6E8ED] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="font-sans text-xs text-[#7A7E89]">
                  Ready to deploy for your café, restaurant, or multi-outlet brand.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIsFeaturesOpen(false);
                    openDemoModal('Billing & Cloud POS Software');
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-full bg-[#0A0A0C] text-white text-xs font-semibold hover:bg-[#27272A] transition-colors cursor-pointer"
                >
                  <span>Request Demo</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DEDICATED DEMO REQUEST MODAL */}
      <AnimatePresence>
        {demoProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0A0A0C]/65 backdrop-blur-sm"
            onClick={() => setDemoProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-white rounded-3xl border border-[#E6E8ED] shadow-[0_32px_80px_-16px_rgba(10,10,12,0.3)] p-6 sm:p-8 max-h-[92vh] overflow-y-auto my-auto"
            >
              <button
                type="button"
                onClick={() => setDemoProduct(null)}
                className="absolute top-5 right-5 text-[#7A7E89] hover:text-[#0A0A0C] p-1.5 rounded-full hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                aria-label="Close demo modal"
              >
                <X size={20} />
              </button>

              {demoSubmitted ? (
                <div className="py-10 text-center flex flex-col items-center">
                  <CheckCircle2 size={46} className="text-[#0A0A0C] mb-4 stroke-[1.5]" />
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0C] mb-2">
                    Demo Requested!
                  </h3>
                  <p className="font-sans text-sm text-[#525560] max-w-xs leading-relaxed">
                    Thank you! Our team will reach out shortly to schedule your <strong className="text-[#0A0A0C]">{demoProduct}</strong> demo.
                  </p>
                </div>
              ) : (
                <div>
                  <div className="mb-7 pr-8">
                    <span className="text-[11px] uppercase font-sans tracking-[0.18em] text-[#7A7E89] font-bold block mb-1">
                      Request a Demo
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A0A0C] tracking-tight">
                      {demoProduct}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-[#525560] mt-1.5">
                      Share your details and we'll get in touch to show you a live walkthrough.
                    </p>
                  </div>

                  <form onSubmit={handleDemoSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] uppercase font-sans tracking-[0.14em] text-[#0A0A0C] font-bold mb-1.5">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={demoForm.name}
                        onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                        className="w-full bg-[#F7F8FA] border border-[#E6E8ED] rounded-xl text-[#0A0A0C] placeholder:text-[#9CA0AC] p-3 text-sm focus:border-[#0A0A0C] focus:bg-white outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase font-sans tracking-[0.14em] text-[#0A0A0C] font-bold mb-1.5">
                        Business Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your business or brand name"
                        value={demoForm.businessName}
                        onChange={(e) => setDemoForm({ ...demoForm, businessName: e.target.value })}
                        className="w-full bg-[#F7F8FA] border border-[#E6E8ED] rounded-xl text-[#0A0A0C] placeholder:text-[#9CA0AC] p-3 text-sm focus:border-[#0A0A0C] focus:bg-white outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase font-sans tracking-[0.14em] text-[#0A0A0C] font-bold mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={demoForm.email}
                        onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                        className="w-full bg-[#F7F8FA] border border-[#E6E8ED] rounded-xl text-[#0A0A0C] placeholder:text-[#9CA0AC] p-3 text-sm focus:border-[#0A0A0C] focus:bg-white outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase font-sans tracking-[0.14em] text-[#0A0A0C] font-bold mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={demoForm.phone}
                        onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })}
                        className="w-full bg-[#F7F8FA] border border-[#E6E8ED] rounded-xl text-[#0A0A0C] placeholder:text-[#9CA0AC] p-3 text-sm focus:border-[#0A0A0C] focus:bg-white outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase font-sans tracking-[0.14em] text-[#0A0A0C] font-bold mb-1.5">
                        Budget
                      </label>
                      <select
                        required
                        value={demoForm.budget}
                        onChange={(e) => setDemoForm({ ...demoForm, budget: e.target.value })}
                        className="w-full bg-[#F7F8FA] border border-[#E6E8ED] rounded-xl text-[#0A0A0C] p-3 text-sm focus:border-[#0A0A0C] focus:bg-white outline-none transition-colors"
                      >
                        <option value="" disabled>
                          Select your budget range
                        </option>
                        <option value="Under ₹15,000">Under ₹15,000</option>
                        <option value="₹15,000 – ₹35,000">₹15,000 – ₹35,000</option>
                        <option value="₹35,000 – ₹75,000">₹35,000 – ₹75,000</option>
                        <option value="₹75,000 – ₹1,50,000">₹75,000 – ₹1,50,000</option>
                        <option value="₹1,50,000+">₹1,50,000+</option>
                        <option value="Not sure yet">Not sure yet</option>
                      </select>
                    </div>

                    {demoError && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 leading-relaxed">
                        {demoError}
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isDemoSubmitting}
                        className="w-full group inline-flex items-center justify-center bg-[#0A0A0C] text-white py-3.5 rounded-full text-sm font-semibold hover:bg-[#27272A] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {isDemoSubmitting ? (
                          <>
                            <Loader2 size={15} className="animate-spin mr-2" />
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <span>Request Demo</span>
                            <ArrowRight size={15} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
