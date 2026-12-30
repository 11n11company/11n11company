import React, { useState } from 'react';
import { X, CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [service, setService] = useState('Web Experiences');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    wish: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '89f888d7-5447-42e8-8f4d-1ab85e0446d8',
          subject: `New Project Request from 11n11 Website: ${service} (${formData.name})`,
          from_name: '11n11 Company Website',
          replyto: formData.email,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          focus_service: service,
          wish_details: formData.wish,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || 'Unable to send request right now. Please email us directly.'
        );
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', wish: '' });
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 3000);
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Could not send request. Please email 11n11company@gmail.com directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0C]/55 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl bg-white rounded-3xl border border-[#E6E8ED] shadow-[0_32px_80px_-16px_rgba(10,10,12,0.3)] p-8 sm:p-10 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-[#7A7E89] hover:text-[#0A0A0C] p-1.5 rounded-full hover:bg-[#F7F8FA] transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center">
                <CheckCircle size={48} className="text-[#0A0A0C] mb-4 stroke-[1.5]" />
                <h3 className="font-display text-3xl text-[#0A0A0C] font-bold mb-2">
                  Wish Received.
                </h3>
                <p className="font-sans text-sm text-[#525560] max-w-sm leading-relaxed">
                  Thank you for reaching out to 11 n 11 Company. Our partners will review your vision and connect within 24 hours.
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-8">
                  <span className="text-[11px] uppercase font-sans tracking-[0.18em] text-[#0A0A0C] font-bold">
                    Make a Wish
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl text-[#0A0A0C] font-extrabold tracking-tight mt-1">
                    Start a Project
                  </h2>
                  <p className="font-sans text-sm text-[#525560] mt-2">
                    Tell us about the digital experience or product you wish to create.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[11px] uppercase font-sans tracking-[0.14em] text-[#0A0A0C] font-bold mb-2">
                      Select Focus
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {['Web Experiences', 'Mobile Applications', 'SaaS Products', 'AI & Automation'].map(
                        (item) => (
                          <button
                            type="button"
                            key={item}
                            onClick={() => setService(item)}
                            className={`text-xs py-2.5 px-3.5 rounded-full border transition-all text-left truncate cursor-pointer font-semibold ${
                              service === item
                                ? 'border-[#0A0A0C] bg-[#0A0A0C] text-white shadow-[0_8px_20px_-6px_rgba(10,10,12,0.45)]'
                                : 'border-[#E6E8ED] bg-[#F7F8FA] text-[#525560] hover:border-[#0A0A0C] hover:text-[#0A0A0C]'
                            }`}
                          >
                            {item}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase font-sans tracking-[0.14em] text-[#0A0A0C] font-bold mb-1.5">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#F7F8FA] border border-[#E6E8ED] rounded-xl text-[#0A0A0C] placeholder:text-[#9CA0AC] p-3 text-sm focus:border-[#0A0A0C] focus:bg-white outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-sans tracking-[0.14em] text-[#0A0A0C] font-bold mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#F7F8FA] border border-[#E6E8ED] rounded-xl text-[#0A0A0C] placeholder:text-[#9CA0AC] p-3 text-sm focus:border-[#0A0A0C] focus:bg-white outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-sans tracking-[0.14em] text-[#0A0A0C] font-bold mb-1.5">
                      What is your wish / idea?
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Describe your project, timeline, and goals..."
                      value={formData.wish}
                      onChange={(e) => setFormData({ ...formData, wish: e.target.value })}
                      className="w-full bg-[#F7F8FA] border border-[#E6E8ED] rounded-xl text-[#0A0A0C] placeholder:text-[#9CA0AC] p-3 text-sm focus:border-[#0A0A0C] focus:bg-white outline-none transition-colors resize-none"
                    />
                  </div>

                  {submitError && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 leading-relaxed">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full group inline-flex items-center justify-center bg-[#0A0A0C] text-white py-4 rounded-full text-sm font-semibold hover:bg-[#27272A] transition-all duration-300 shadow-[0_14px_30px_-8px_rgba(10,10,12,0.5)] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={15} className="animate-spin mr-2" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Make It Happen</span>
                        <ArrowRight size={15} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
