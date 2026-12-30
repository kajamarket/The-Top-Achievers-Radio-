import React, { useState } from 'react';
import { Seo } from '../components/Seo';
import { BRAND } from '../data/radioData';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    topic: 'General Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#e9e9ec] py-12 md:py-16 px-5 md:px-8">
      <Seo
        title="Contact"
        description={`Contact ${BRAND.name} for prayer requests, program inquiries, or listener feedback.`}
        path="/contact/"
        type="website"
        pageType="ContactPage"
        breadcrumbs={[{ name: 'Contact', path: '/contact/' }]}
      />

      <div className="max-w-[820px] mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-7 sm:p-12 md:p-14">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-3">
          Studio Desk
        </p>
        <h1 className="text-[34px] md:text-[44px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#17181c] mb-4">
          Contact {BRAND.name}
        </h1>
        <p className="text-[15.5px] text-[#17181c]/68 leading-relaxed max-w-2xl mb-10">
          Reach out with listener notes, program questions, or prayer requests. You can also call the studio line at{' '}
          <span className="font-mono text-[13px] text-[#17181c]">{BRAND.callInLine}</span>.
        </p>

        {submitted ? (
          <div className="py-10 px-6 bg-[#f4f4f6] rounded-[4px] border border-[#17181c]/10 text-center">
            <h2 className="text-[22px] font-extrabold text-[#17181c] mb-2">
              Message received
            </h2>
            <p className="text-[14px] text-[#17181c]/65 max-w-md mx-auto">
              Thank you for writing to {BRAND.name}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 max-w-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#17181c]/60 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 border border-[#17181c]/18 rounded-[4px] text-[14px] text-[#17181c] bg-white focus:border-[#17181c] outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-location"
                  className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#17181c]/60 mb-1.5"
                >
                  City / Country
                </label>
                <input
                  id="contact-location"
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g. Lagos, Nigeria"
                  className="w-full px-3.5 py-2.5 border border-[#17181c]/18 rounded-[4px] text-[14px] text-[#17181c] bg-white focus:border-[#17181c] outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#17181c]/60 mb-1.5"
              >
                Topic
              </label>
              <select
                id="contact-topic"
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-[#17181c]/18 rounded-[4px] text-[14px] text-[#17181c] bg-white focus:border-[#17181c] outline-none"
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Prayer Request">Prayer Request</option>
                <option value="Program Suggestion">Program Suggestion</option>
                <option value="Artist Submission">Upcoming Gospel Artist Submission</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#17181c]/60 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Write your message..."
                className="w-full px-3.5 py-2.5 border border-[#17181c]/18 rounded-[4px] text-[14px] text-[#17181c] bg-white focus:border-[#17181c] outline-none resize-y"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-[#17181c] text-white font-mono text-[10px] uppercase tracking-[0.09em] rounded-[4px] hover:bg-[#17181c]/85 cursor-pointer"
            >
              Send Message
            </button>
          </form>
        )}

        <div className="mt-10 pt-8 border-t border-[#17181c]/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px]">
          <span className="text-[#17181c]/55">radio@thetopachievers.org</span>
          <a
            href={BRAND.supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#17181c] underline underline-offset-4 hover:opacity-70"
          >
            thetopachievers.org ↗
          </a>
        </div>
      </div>
    </div>
  );
};
