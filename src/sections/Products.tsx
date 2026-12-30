import React from 'react';
import {
  ArrowUpRight,
  Check,
  Receipt,
  MessageSquare,
  TrendingUp,
  Bot,
} from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductsProps {
  onOpenContactModal?: () => void;
}

export const Products: React.FC<ProductsProps> = ({ onOpenContactModal }) => {
  const products = [
    {
      badge: 'SaaS Product',
      icon: <Receipt size={20} strokeWidth={1.8} />,
      title: 'Billing & Invoicing Software',
      description:
        'A fast, cloud-based billing platform built for retail stores, wholesalers, and growing businesses to manage invoices, stock, and sales effortlessly.',
      features: [
        'GST & Tax-Ready Invoicing',
        'Inventory & Low-Stock Alerts',
        'Real-Time Sales Analytics',
        'Multi-Branch Cloud Access',
      ],
      preview: (
        <div className="bg-[#08080A] text-white rounded-2xl p-5 sm:p-6 border border-white/10">
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <TrendingUp size={14} className="text-white/70" />
              <span className="font-sans text-[11px] font-semibold tracking-wide text-white/80">
                11n11 Billing Dashboard
              </span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-2.5 py-0.5 rounded-full">
              LIVE SAAS
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
              <span className="text-[10px] text-white/50 block mb-1">Today's Revenue</span>
              <span className="font-display text-xl font-bold text-white">₹48,250</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
              <span className="text-[10px] text-white/50 block mb-1">Invoices Paid</span>
              <span className="font-display text-xl font-bold text-white">128</span>
            </div>
          </div>

          <div className="space-y-2">
            {[
              { id: 'INV-1042', client: 'Metro Retail', amount: '₹12,400', status: 'Paid' },
              { id: 'INV-1043', client: 'Apex Traders', amount: '₹8,950', status: 'Paid' },
            ].map((inv) => (
              <div
                key={inv.id}
                className="flex items-center justify-between bg-white/[0.04] border border-white/[0.07] rounded-lg px-3.5 py-2 text-[11px]"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-white/50">{inv.id}</span>
                  <span className="text-white/90 font-medium">{inv.client}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-white font-semibold">{inv.amount}</span>
                  <span className="text-[10px] text-emerald-400 font-medium">{inv.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      badge: 'AI & Automation',
      icon: <MessageSquare size={20} strokeWidth={1.8} />,
      title: 'WhatsApp Automation',
      description:
        'Turn WhatsApp into an automated sales and support channel — reply instantly, qualify leads, take orders, and send updates without manual work.',
      features: [
        '24/7 Instant Auto-Replies',
        'Order & Appointment Bots',
        'Broadcast & Follow-Up Flows',
        'Lead Capture & CRM Sync',
      ],
      preview: (
        <div className="bg-[#08080A] text-white rounded-2xl p-5 sm:p-6 border border-white/10">
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Bot size={14} className="text-white/70" />
              <span className="font-sans text-[11px] font-semibold tracking-wide text-white/80">
                WhatsApp Flow Engine
              </span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-2.5 py-0.5 rounded-full">
              24/7 ACTIVE
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex justify-start">
              <div className="bg-white/10 text-white/90 text-[11px] leading-relaxed px-3.5 py-2.5 rounded-2xl rounded-tl-sm max-w-[82%]">
                Hi, I'd like to check prices and book a demo.
              </div>
            </div>

            <div className="flex justify-end">
              <div className="bg-white text-[#0A0A0C] text-[11px] leading-relaxed px-3.5 py-2.5 rounded-2xl rounded-tr-sm max-w-[85%] font-medium">
                Welcome! Choose an option below and I'll handle it instantly.
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-0.5">
              <span className="text-[10px] font-semibold border border-white/25 text-white/85 px-3 py-1 rounded-full">
                View Pricing
              </span>
              <span className="text-[10px] font-semibold bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 px-3 py-1 rounded-full">
                Book Demo ✓
              </span>
            </div>
          </div>
        </div>
      ),
    },
  ];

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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-white border border-[#E6E8ED] hover:border-[#0A0A0C] rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-[0_14px_38px_-16px_rgba(10,10,12,0.08)]"
            >
              <div>
                {/* Embedded UI Preview */}
                <div className="mb-7">{product.preview}</div>

                {/* Meta Row */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center text-[#0A0A0C]">
                    {product.icon}
                  </div>
                  <span className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-[#525560]">
                    {product.badge}
                  </span>
                </div>

                {/* Heading & Copy */}
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0C] tracking-tight mb-3">
                  {product.title}
                </h3>
                <p className="font-sans text-sm text-[#525560] leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Feature Checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {product.features.map((feat) => (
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
              <div className="pt-5 border-t border-[#F0F1F5] flex items-center justify-between">
                <span className="font-sans text-xs text-[#7A7E89] font-medium">
                  Available for custom deployment
                </span>

                <button
                  onClick={onOpenContactModal}
                  className="group/btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0A0A0C] text-white text-xs font-semibold hover:bg-[#27272A] transition-all duration-300 cursor-pointer active:scale-95"
                >
                  <span>Request Demo</span>
                  <ArrowUpRight size={13} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
