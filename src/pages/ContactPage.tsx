import React, { useState } from 'react';
import { Mail, Phone, MessageCircle, Clock, MapPin, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useSiteData } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';

export const ContactPage: React.FC = () => {
  const { siteData } = useSiteData();
  const company = siteData?.company;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<{ referenceNumber: string; emailForwarded: boolean } | null>(
    null
  );

  const isPlaceholder = (val?: string) => !val || val.includes('PLACEHOLDER');
  const whatsappDigits = (company?.whatsapp || '').replace(/\D/g, '');
  const hasRealWhatsApp = whatsappDigits.length >= 8 && !isPlaceholder(company?.whatsapp);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (
      !name.trim() ||
      !email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !message.trim()
    ) {
      setErrorMsg('Please enter your name, a valid email address, and your message.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: companyName.trim(),
          subject: subject.trim() || 'General Engineering Enquiry',
          message: message.trim(),
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        referenceNumber?: string;
        emailForwarded?: boolean;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Failed to send contact message.');
      }
      setResult({
        referenceNumber: json.referenceNumber || 'MH-C',
        emailForwarded: Boolean(json.emailForwarded),
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Us — MH BIM Technology | Remote-First BIM Engineering India"
        description="Contact MH BIM Technology for HVAC, Mechanical, Plumbing BIM modelling, and MEP coordination enquiries."
      />

      <section className="bg-engineering-grid border-b border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C9A34A]">
            CONTACT US
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl [text-wrap:balance]">
            Connect With Our BIM Engineering Desk.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A6A6A6]">
            Remote-first engineering support from India for domestic and international project teams.
          </p>
        </div>
      </section>

      <section className="bg-[#101114] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Channels */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-xl border border-white/[0.09] bg-[#16181D] p-6 space-y-5">
                <div>
                  <h2 className="font-heading text-lg font-bold text-white">
                    {company?.name || 'MH BIM Technology'}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-[#C9A34A]">
                    {company?.tagline || 'NEXT-LEVEL DIGITAL ENGINEERING'}
                  </p>
                </div>

                <div className="space-y-4 border-t border-white/[0.08] pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A34A]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[#A6A6A6]">Location</p>
                      <p className="text-[#F5F5F2]">{company?.location || 'Remote-first, India'}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A34A]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[#A6A6A6]">Business Email</p>
                      {isPlaceholder(company?.email) ? (
                        <p className="text-[#A6A6A6]">
                          {company?.email || '[BUSINESS EMAIL PLACEHOLDER]'}
                        </p>
                      ) : (
                        <a
                          href={`mailto:${company?.email}`}
                          className="text-[#F5F5F2] hover:text-[#C9A34A]"
                        >
                          {company?.email}
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A34A]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[#A6A6A6]">Phone</p>
                      {isPlaceholder(company?.phone) ? (
                        <p className="text-[#A6A6A6]">{company?.phone || '[PHONE PLACEHOLDER]'}</p>
                      ) : (
                        <a
                          href={`tel:${company?.phone}`}
                          className="text-[#F5F5F2] hover:text-[#C9A34A]"
                        >
                          {company?.phone}
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A34A]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-[#A6A6A6]">WhatsApp</p>
                      <p className="text-[#F5F5F2]">
                        {company?.whatsapp || '[WHATSAPP PLACEHOLDER]'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A34A]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[#A6A6A6]">Business Hours</p>
                      <p className="text-[#F5F5F2]">
                        {company?.businessHours ||
                          '[BUSINESS HOURS PLACEHOLDER — Mon–Sat, IST / International Overlap]'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap gap-3 border-t border-white/[0.08] pt-5">
                  {!isPlaceholder(company?.email) && (
                    <a
                      href={`mailto:${company?.email}`}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-white/15 bg-[#272B32]/60 px-4 py-2 font-heading text-xs font-semibold text-white hover:border-[#C9A34A]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#C9A34A]" aria-hidden="true" />
                      <span>Send Email</span>
                    </a>
                  )}
                  {hasRealWhatsApp ? (
                    <a
                      href={`https://wa.me/${whatsappDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-emerald-600 px-4 py-2 font-heading text-xs font-semibold text-white hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Message on WhatsApp</span>
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-white/10 bg-[#101114] px-4 py-2 text-xs text-[#A6A6A6]">
                      <MessageCircle className="h-3.5 w-3.5 text-[#C9A34A]" aria-hidden="true" />
                      <span>Configure WhatsApp &amp; Email in Admin Console</span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-white/10 bg-[#16181D] p-6 sm:p-8">
                {result ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/35 bg-emerald-500/10 text-emerald-400">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-4 font-mono text-xs font-semibold text-[#C9A34A]">
                      Reference: {result.referenceNumber}
                    </p>
                    <h2 className="mt-2 font-heading text-2xl font-bold text-white">
                      Message Received
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#A6A6A6]">
                      Thank you for contacting MH BIM Technology. Your enquiry is saved in our
                      backend Admin Console.
                      {!result.emailForwarded &&
                        ' (External email webhook forwarding is not currently configured.)'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setResult(null);
                        setName('');
                        setEmail('');
                        setPhone('');
                        setCompanyName('');
                        setSubject('');
                        setMessage('');
                      }}
                      className="mt-6 inline-flex min-h-[44px] items-center rounded-md border border-white/15 px-5 py-2 font-heading text-xs font-semibold text-white hover:border-[#C9A34A] cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
                      Send a Direct Message
                    </h2>
                    <p className="mt-1.5 text-sm text-[#A6A6A6]">
                      For detailed project pricing with drawing uploads, please use our Request a
                      Quote page.
                    </p>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="mt-4 rounded-md border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-300"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="c-name" className="block text-xs font-medium text-[#F5F5F2]">
                            Full Name <span className="text-[#C9A34A]">*</span>
                          </label>
                          <input
                            id="c-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="c-email" className="block text-xs font-medium text-[#F5F5F2]">
                            Business Email <span className="text-[#C9A34A]">*</span>
                          </label>
                          <input
                            id="c-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="c-phone" className="block text-xs font-medium text-[#F5F5F2]">
                            Phone / WhatsApp
                          </label>
                          <input
                            id="c-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="c-company" className="block text-xs font-medium text-[#F5F5F2]">
                            Company Name
                          </label>
                          <input
                            id="c-company"
                            type="text"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="c-subject" className="block text-xs font-medium text-[#F5F5F2]">
                          Subject
                        </label>
                        <input
                          id="c-subject"
                          type="text"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="e.g. MEP Coordination Collaboration"
                          className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white placeholder:text-[#6E727A] focus:border-[#C9A34A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="c-msg" className="block text-xs font-medium text-[#F5F5F2]">
                          Message <span className="text-[#C9A34A]">*</span>
                        </label>
                        <textarea
                          id="c-msg"
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="mt-1.5 w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2.5 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#C9A34A] px-6 py-3 font-heading text-sm font-semibold text-[#101114] transition-colors hover:bg-[#d6b35f] disabled:opacity-60 cursor-pointer"
                      >
                        {submitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Send className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
