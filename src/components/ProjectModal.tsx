import React, { useState } from 'react';
import { X, CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [service, setService] = useState('Web Experiences');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    wish: '',
    budget: '$10k - $25k',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await fetch('https://formsubmit.co/ajax/11n11company@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: `New Project Request from 11:11 Website: ${service} (${formData.name})`,
          focus_service: service,
          wish_details: formData.wish,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 3000);
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 3000);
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181714]/45 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl bg-white rounded-[32px] border border-[#EFECE4] shadow-[0_32px_80px_-16px_rgba(28,25,19,0.28)] p-8 sm:p-10 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-[#8F8A7F] hover:text-[#181714] p-1.5 rounded-full hover:bg-[#FAF9F6] transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center">
                <CheckCircle size={48} className="text-[#C5A56A] mb-4 stroke-1" />
                <h3 className="font-serif-editorial text-3xl text-[#181714] font-normal mb-2">
                  Wish Received.
                </h3>
                <p className="font-sans text-xs text-[#5C5850] max-w-sm leading-relaxed">
                  Thank you for reaching out to 11 n 11 Company. Our partners will review your vision and connect within 24 hours.
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-8">
                  <span className="text-[10px] uppercase font-sans tracking-[0.24em] text-[#C5A56A] font-semibold">
                    MAKE A WISH
                  </span>
                  <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[#181714] font-normal mt-1">
                    Start a Project
                  </h2>
                  <p className="font-sans text-xs text-[#5C5850] mt-2">
                    Tell us about the digital experience or product you wish to create.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[10px] uppercase font-sans tracking-[0.16em] text-[#5C5850] font-semibold mb-2">
                      Select Focus
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {['Web Experiences', 'Mobile Applications', 'SaaS Products', 'AI & Automation'].map(
                        (item) => (
                          <button
                            type="button"
                            key={item}
                            onClick={() => setService(item)}
                            className={`text-xs py-2.5 px-3.5 rounded-full border transition-all text-left truncate cursor-pointer ${
                              service === item
                                ? 'border-[#C5A56A] bg-[#C5A56A] text-white font-semibold shadow-[0_6px_16px_-4px_rgba(197,165,106,0.45)]'
                                : 'border-[#EAE5DA] bg-[#FAF9F6] text-[#5C5850] hover:border-[#C5A56A] hover:text-[#181714]'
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
                      <label className="block text-[10px] uppercase font-sans tracking-[0.16em] text-[#5C5850] font-semibold mb-1.5">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#FAF9F6] border border-[#E9E4D8] rounded-xl text-[#181714] placeholder:text-[#A39D91] p-3 text-xs focus:border-[#C5A56A] focus:bg-white outline-none focus:outline-none focus:ring-0 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-sans tracking-[0.16em] text-[#5C5850] font-semibold mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#FAF9F6] border border-[#E9E4D8] rounded-xl text-[#181714] placeholder:text-[#A39D91] p-3 text-xs focus:border-[#C5A56A] focus:bg-white outline-none focus:outline-none focus:ring-0 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-sans tracking-[0.16em] text-[#5C5850] font-semibold mb-1.5">
                      What is your wish / idea?
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Describe your project, timeline, and goals..."
                      value={formData.wish}
                      onChange={(e) => setFormData({ ...formData, wish: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#E9E4D8] rounded-xl text-[#181714] placeholder:text-[#A39D91] p-3 text-xs focus:border-[#C5A56A] focus:bg-white outline-none focus:outline-none focus:ring-0 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full group inline-flex items-center justify-center bg-[#C5A56A] text-white py-4 rounded-full text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#B59458] transition-all duration-300 shadow-[0_14px_30px_-8px_rgba(197,165,106,0.55)] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin mr-2" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Make It Happen</span>
                        <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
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
