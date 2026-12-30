import React, { useState } from 'react';
import { ArrowRight, Mail, MapPin, Clock, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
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
          subject: `New Inquiry from 11n11 Website: ${formState.subject} (${formState.name})`,
          from_name: '11n11 Company Website',
          replyto: formState.email,
          name: formState.name,
          email: formState.email,
          phone: formState.phone,
          topic: formState.subject,
          message: formState.message,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || 'Unable to send message right now. Please email us directly.'
        );
      }

      setSubmitted(true);
      setFormState({
        name: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: '',
      });
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Could not send message. Please email 11n11company@gmail.com directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#F7F8FA] border-t border-[#E6E8ED]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0C] block mb-3">
            Contact Us
          </span>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0A0A0C] tracking-tight leading-tight">
            Get in touch.{' '}
            <span className="text-[#0A0A0C]">We'd love to hear from you.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT: Form Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bg-white border border-[#E6E8ED] rounded-3xl p-8 sm:p-10 shadow-[0_16px_42px_-16px_rgba(10,10,12,0.08)]"
          >
            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center">
                <CheckCircle2 size={44} className="text-[#0A0A0C] mb-4 stroke-[1.5]" />
                <h3 className="font-display text-3xl text-[#0A0A0C] font-bold mb-2">
                  Message Sent
                </h3>
                <p className="font-sans text-sm text-[#525560] max-w-sm leading-relaxed">
                  Thank you for reaching out. We have received your message and our team will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <span className="text-[11px] uppercase font-sans tracking-[0.16em] text-[#0A0A0C] font-bold block mb-1">
                    Send a Message
                  </span>
                  <h3 className="font-display text-2xl text-[#0A0A0C] font-bold mb-6">
                    How can we assist you?
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] uppercase font-sans tracking-[0.12em] text-[#0A0A0C] font-bold mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-[#F7F8FA] border border-[#E6E8ED] rounded-xl text-[#0A0A0C] placeholder:text-[#9CA0AC] p-3.5 text-sm focus:border-[#0A0A0C] focus:bg-white outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-sans tracking-[0.12em] text-[#0A0A0C] font-bold mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bg-[#F7F8FA] border border-[#E6E8ED] rounded-xl text-[#0A0A0C] placeholder:text-[#9CA0AC] p-3.5 text-sm focus:border-[#0A0A0C] focus:bg-white outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-sans tracking-[0.12em] text-[#0A0A0C] font-bold mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full bg-[#F7F8FA] border border-[#E6E8ED] rounded-xl text-[#0A0A0C] placeholder:text-[#9CA0AC] p-3.5 text-sm focus:border-[#0A0A0C] focus:bg-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-sans tracking-[0.12em] text-[#0A0A0C] font-bold mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Write your message here..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-[#F7F8FA] border border-[#E6E8ED] rounded-xl text-[#0A0A0C] placeholder:text-[#9CA0AC] p-3.5 text-sm focus:border-[#0A0A0C] focus:bg-white outline-none transition-colors resize-none"
                  />
                </div>

                {submitError && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 leading-relaxed">
                    {submitError}
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex items-center justify-center bg-[#0A0A0C] text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-[#27272A] transition-all duration-300 shadow-[0_12px_28px_-8px_rgba(10,10,12,0.45)] cursor-pointer active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={15} className="animate-spin mr-2" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <ArrowRight size={15} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* RIGHT: Stacked Channel Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <div className="bg-white border border-[#E6E8ED] rounded-2xl p-6 flex items-start space-x-4 hover:border-[#0A0A0C] transition-colors shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center shrink-0 text-[#0A0A0C]">
                <Mail size={18} strokeWidth={1.8} />
              </div>
              <div>
                <span className="text-[11px] uppercase font-sans tracking-[0.14em] text-[#7A7E89] font-bold block mb-1">
                  Direct Email
                </span>
                <a
                  href="mailto:11n11company@gmail.com"
                  className="font-display text-lg sm:text-xl text-[#0A0A0C] font-bold hover:text-[#0A0A0C] transition-colors break-all sm:break-normal"
                >
                  11n11company@gmail.com
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#E6E8ED] rounded-2xl p-6 flex items-start space-x-4 hover:border-[#0A0A0C] transition-colors shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center shrink-0 text-[#0A0A0C]">
                <MapPin size={18} strokeWidth={1.8} />
              </div>
              <div>
                <span className="text-[11px] uppercase font-sans tracking-[0.14em] text-[#7A7E89] font-bold block mb-1">
                  Studio Presence
                </span>
                <p className="font-sans text-sm text-[#525560] font-medium">
                  Kochi, Kerala, India
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#E6E8ED] rounded-2xl p-6 flex items-start space-x-4 hover:border-[#0A0A0C] transition-colors shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center shrink-0 text-[#0A0A0C]">
                <Clock size={18} strokeWidth={1.8} />
              </div>
              <div>
                <span className="text-[11px] uppercase font-sans tracking-[0.14em] text-[#7A7E89] font-bold block mb-1">
                  Response Time
                </span>
                <p className="font-sans text-sm text-[#525560] font-medium">
                  Monday — Friday • Replies within 24 hours
                </p>
              </div>
            </div>

            <div className="bg-[#0A0A0C] text-white rounded-2xl p-6">
              <p className="font-sans text-sm text-white/75 leading-relaxed mb-3">
                Have a question, partnership proposal, or media request? Reach out directly to our global team.
              </p>
              <span className="font-display text-sm font-bold text-white">
                11 n 11 Company — Every conversation begins with an open mind.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
