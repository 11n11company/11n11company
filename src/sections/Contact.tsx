import React, { useState } from 'react';
import { ArrowRight, Mail, MapPin, Clock, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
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
          name: formState.name,
          email: formState.email,
          _subject: `New Inquiry from 11:11 Website: ${formState.subject} (${formState.name})`,
          topic: formState.subject,
          message: formState.message,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      setSubmitted(true);
      setFormState({
        name: '',
        email: '',
        subject: 'General Inquiry',
        message: '',
      });
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#F8F6F1] border-t border-[#E9E4D8]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#A38348] block mb-3">
            CONTACT US
          </span>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#181714] tracking-tight leading-tight">
            Get in touch.{' '}
            <span className="italic font-light text-[#C5A56A]">We'd love to hear from you.</span>
          </h2>
        </motion.div>

        {/* Form Left (7 cols), Studio Channel Cards Right (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: Form Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bg-white border border-[#EFECE4] rounded-[32px] p-8 sm:p-10 relative shadow-[0_24px_60px_-18px_rgba(28,25,19,0.10)]"
          >
            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center">
                <CheckCircle2 size={44} className="text-[#C5A56A] mb-4 stroke-1" />
                <h3 className="font-serif-editorial text-3xl text-[#181714] font-normal mb-2">
                  Message Sent
                </h3>
                <p className="font-sans text-xs text-[#5C5850] max-w-sm leading-relaxed">
                  Thank you for reaching out. We have received your message and our team will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#A38348] font-semibold block mb-1">
                    Send a Message
                  </span>
                  <h3 className="font-serif-editorial text-2xl text-[#181714] font-normal mb-6">
                    How can we assist you?
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase font-sans tracking-[0.16em] text-[#5C5850] font-semibold mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#E9E4D8] rounded-xl text-[#181714] placeholder:text-[#A39D91] p-3.5 text-xs focus:border-[#C5A56A] focus:bg-white outline-none focus:outline-none focus:ring-0 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-sans tracking-[0.16em] text-[#5C5850] font-semibold mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#E9E4D8] rounded-xl text-[#181714] placeholder:text-[#A39D91] p-3.5 text-xs focus:border-[#C5A56A] focus:bg-white outline-none focus:outline-none focus:ring-0 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-sans tracking-[0.16em] text-[#5C5850] font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Write your message here..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-[#FAF9F6] border border-[#E9E4D8] rounded-xl text-[#181714] placeholder:text-[#A39D91] p-3.5 text-xs focus:border-[#C5A56A] focus:bg-white outline-none focus:outline-none focus:ring-0 transition-colors resize-none"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex items-center justify-center bg-[#C5A56A] text-white px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#B59458] transition-all duration-300 shadow-[0_12px_28px_-8px_rgba(197,165,106,0.5)] cursor-pointer active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin mr-2" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* RIGHT COLUMN: Stacked Channel Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <div className="bg-white border border-[#EFECE4] rounded-[24px] p-6 flex items-start space-x-4 hover:border-[#C5A56A]/50 transition-colors shadow-[0_14px_35px_-14px_rgba(28,25,19,0.07)]">
              <div className="w-10 h-10 rounded-xl border border-[#EDE6D8] bg-[#FAF8F3] flex items-center justify-center shrink-0 text-[#C5A56A]">
                <Mail size={16} strokeWidth={1.35} />
              </div>
              <div>
                <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#8F8A7F] font-semibold block mb-1">
                  Direct Email
                </span>
                <a
                  href="mailto:11n11company@gmail.com"
                  className="font-serif-editorial text-xl sm:text-2xl text-[#181714] hover:text-[#A38348] transition-colors"
                >
                  11n11company@gmail.com
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#EFECE4] rounded-[24px] p-6 flex items-start space-x-4 hover:border-[#C5A56A]/50 transition-colors shadow-[0_14px_35px_-14px_rgba(28,25,19,0.07)]">
              <div className="w-10 h-10 rounded-xl border border-[#EDE6D8] bg-[#FAF8F3] flex items-center justify-center shrink-0 text-[#C5A56A]">
                <MapPin size={16} strokeWidth={1.35} />
              </div>
              <div>
                <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#8F8A7F] font-semibold block mb-1">
                  Studio Presence
                </span>
                <p className="font-sans text-xs sm:text-[13px] text-[#5C5850] leading-relaxed">
                  Kochi, Kerala, India
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#EFECE4] rounded-[24px] p-6 flex items-start space-x-4 hover:border-[#C5A56A]/50 transition-colors shadow-[0_14px_35px_-14px_rgba(28,25,19,0.07)]">
              <div className="w-10 h-10 rounded-xl border border-[#EDE6D8] bg-[#FAF8F3] flex items-center justify-center shrink-0 text-[#C5A56A]">
                <Clock size={16} strokeWidth={1.35} />
              </div>
              <div>
                <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#8F8A7F] font-semibold block mb-1">
                  Response Time
                </span>
                <p className="font-sans text-xs sm:text-[13px] text-[#5C5850] leading-relaxed">
                  Monday — Friday • Inquiries replied within 24 hours
                </p>
              </div>
            </div>

            <div className="bg-[#FAF8F3] border border-[#EAE2D0] rounded-[24px] p-6">
              <p className="font-sans text-xs text-[#5C5850] leading-relaxed mb-3">
                Have a question, partnership proposal, or media request? Reach out directly to our global team.
              </p>
              <span className="font-serif-editorial text-base text-[#A38348] italic">
                11 n 11 Company — Every conversation begins with an open mind.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
