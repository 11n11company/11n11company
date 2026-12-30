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
  { label: 'Order Management', src: billingOrders },
  { label: 'Executive Dashboard', src: billingDashboard },
  { label: 'Invoice Management', src: billingInvoices },
  { label: 'Business Reports', src: billingReports },
  { label: 'Table Management', src: billingTables },
  { label: 'Inventory Dashboard', src: billingInventory },
  { label: 'Inventory Setup Wizard', src: billingWizard },
  { label: 'Ingredient Categories', src: billingCategories },
  { label: 'Measurement Units', src: billingUnits },
];

export const Products: React.FC<ProductsProps> = ({ onOpenContactModal }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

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
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0A0A0C] tracking-tight leading-tight">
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
          {/* CARD 1: BILLING SOFTWARE WITH REAL 9-SCREEN CAROUSEL */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="group bg-white border border-[#E6E8ED] hover:border-[#0A0A0C] rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-[0_14px_38px_-16px_rgba(10,10,12,0.08)]"
          >
            <div>
              {/* Real Screenshot Carousel */}
              <div className="mb-7">
                <div className="relative bg-[#F7F8FA] border border-[#E6E8ED] rounded-2xl p-3 sm:p-4">
                  {/* Top Bar: Screen Label + Expand Button */}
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

                  {/* Image Frame (Full Uncropped) */}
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

                    {/* Prev / Next Overlay Controls */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        prevSlide();
                      }}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 border border-[#E6E8ED] shadow-md flex items-center justify-center text-[#0A0A0C] hover:bg-[#0A0A0C] hover:text-white transition-colors cursor-pointer"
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
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 border border-[#E6E8ED] shadow-md flex items-center justify-center text-[#0A0A0C] hover:bg-[#0A0A0C] hover:text-white transition-colors cursor-pointer"
                      aria-label="Next screenshot"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>

                  {/* Dots Navigation */}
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
                  SaaS Product · 9 Live Screens
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0C] tracking-tight mb-3">
                Billing & POS Software
              </h3>
              <p className="font-sans text-sm text-[#525560] leading-relaxed mb-6">
                A complete cloud-based billing, order management, table & floor control, GST reporting, and inventory platform built for cafés, restaurants, and multi-outlet businesses.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  'Live Orders & GST Invoices',
                  'Tables, Floor & Kitchen KOT',
                  'Full Inventory & Setup Wizard',
                  'Business & P&L PDF Reports',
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

            <div className="pt-5 border-t border-[#F0F1F5] flex items-center justify-between gap-4">
              <span className="font-sans text-xs text-[#7A7E89] font-medium">
                Available for custom deployment
              </span>

              <button
                onClick={onOpenContactModal}
                className="group/btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0A0A0C] text-white text-xs font-semibold hover:bg-[#27272A] transition-all duration-300 cursor-pointer active:scale-95 shrink-0"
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
            className="group bg-white border border-[#E6E8ED] hover:border-[#0A0A0C] rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-[0_14px_38px_-16px_rgba(10,10,12,0.08)]"
          >
            <div>
              {/* Embedded UI Preview */}
              <div className="mb-7">
                <div className="bg-[#08080A] text-white rounded-2xl p-6 sm:p-7 border border-white/10 min-h-[270px] flex flex-col justify-between">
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
                      <div className="bg-white/10 text-white/90 text-xs leading-relaxed px-4 py-2.5 rounded-2xl rounded-tl-sm max-w-[82%]">
                        Hi, I'd like to check prices and book a demo.
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <div className="bg-white text-[#0A0A0C] text-xs leading-relaxed px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-[85%] font-medium">
                        Welcome! Choose an option below and I'll handle it instantly.
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-1">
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
                Turn WhatsApp into an automated sales and support channel — reply instantly, qualify leads, take orders, and send updates without manual work.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  '24/7 Instant Auto-Replies',
                  'Order & Appointment Bots',
                  'Broadcast & Follow-Up Flows',
                  'Lead Capture & CRM Sync',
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

            <div className="pt-5 border-t border-[#F0F1F5] flex items-center justify-between gap-4">
              <span className="font-sans text-xs text-[#7A7E89] font-medium">
                Available for custom deployment
              </span>

              <button
                onClick={onOpenContactModal}
                className="group/btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0A0A0C] text-white text-xs font-semibold hover:bg-[#27272A] transition-all duration-300 cursor-pointer active:scale-95 shrink-0"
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0C]/70 backdrop-blur-sm"
            onClick={() => setIsLightboxOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-5xl w-full rounded-3xl p-5 sm:p-7 border border-[#E6E8ED] shadow-2xl relative max-h-[92vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7A7E89] block">
                    Billing & POS Software · {activeSlide + 1} / {BILLING_SCREENS.length}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0C]">
                    {currentScreen.label}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  className="p-2 rounded-full bg-[#F7F8FA] border border-[#E6E8ED] text-[#525560] hover:text-[#0A0A0C] transition-colors cursor-pointer"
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
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 border border-[#E6E8ED] shadow-lg flex items-center justify-center text-[#0A0A0C] hover:bg-[#0A0A0C] hover:text-white transition-colors cursor-pointer"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 border border-[#E6E8ED] shadow-lg flex items-center justify-center text-[#0A0A0C] hover:bg-[#0A0A0C] hover:text-white transition-colors cursor-pointer"
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                {BILLING_SCREENS.map((screen, idx) => (
                  <button
                    key={screen.label}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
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
    </section>
  );
};
