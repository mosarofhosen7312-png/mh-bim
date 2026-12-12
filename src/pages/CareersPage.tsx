import React, { useState } from 'react';
import { Briefcase, Upload, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';

export const CareersPage: React.FC = () => {
  const { siteData } = useSiteData();
  const careers = siteData?.careers ?? [];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [position, setPosition] = useState('BIM Modeller (General MEP / Revit)');
  const [experience, setExperience] = useState('');
  const [softwareSkills, setSoftwareSkills] = useState('');
  const [portfolioLink, setPortfolioLink] = useState('');
  const [message, setMessage] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<{ referenceNumber: string; emailForwarded: boolean } | null>(
    null
  );

  const handleSelectTrack = (title: string) => {
    setPosition(title);
    const formEl = document.getElementById('career-application-form');
    formEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (
      !fullName.trim() ||
      !email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !phone.trim() ||
      !position.trim() ||
      !softwareSkills.trim()
    ) {
      setErrorMsg('Please complete all required fields with a valid email address.');
      return;
    }

    if (resumeFile && resumeFile.size > 10 * 1024 * 1024) {
      setErrorMsg('Resume file must be 10 MB or smaller.');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('fullName', fullName.trim());
      formData.append('email', email.trim());
      formData.append('phone', phone.trim());
      formData.append('position', position.trim());
      formData.append('experience', experience.trim());
      formData.append('softwareSkills', softwareSkills.trim());
      formData.append('portfolioLink', portfolioLink.trim());
      formData.append('message', message.trim());
      if (resumeFile) {
        formData.append('resume', resumeFile);
      }

      const res = await fetch('/api/careers', {
        method: 'POST',
        body: formData,
      });
      const json = (await res.json()) as {
        ok?: boolean;
        referenceNumber?: string;
        emailForwarded?: boolean;
        error?: string;
      };

      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Unable to submit application.');
      }

      setResult({
        referenceNumber: json.referenceNumber || 'MH-HR',
        emailForwarded: Boolean(json.emailForwarded),
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Application submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Careers — MH BIM Technology | BIM & MEP Engineering Talent Pool"
        description="Explore BIM Modeller, Mechanical BIM, HVAC BIM, freelance, and internship opportunities at MH BIM Technology (Remote-first, India)."
      />

      {/* Hero */}
      <section className="bg-engineering-grid border-b border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C9A34A]">
            CAREERS AT MH BIM TECHNOLOGY
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl [text-wrap:balance]">
            Grow With a Remote-First Digital Engineering Team.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A6A6A6]">
            We maintain an active talent pool for BIM modellers, MEP specialists, freelance
            contributors, and engineering interns across India. Note: roles below represent open
            application tracks rather than fixed headcount quotas.
          </p>
        </div>
      </section>

      {/* Opportunity Tracks & Application Form */}
      <section className="bg-[#101114] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Tracks List */}
            <div className="space-y-4 lg:col-span-6">
              <h2 className="font-heading text-2xl font-bold text-white">
                Talent Tracks &amp; Opportunities
              </h2>
              <p className="text-sm text-[#A6A6A6]">
                Select any track below to pre-fill your application.
              </p>

              <div className="space-y-4 pt-2">
                {careers.map((role) => (
                  <article
                    key={role.id}
                    className="rounded-xl border border-white/[0.09] bg-[#16181D] p-5 transition-colors hover:border-[#C9A34A]/45"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#C9A34A]">
                        {role.type} · {role.location}
                      </span>
                      <span className="text-xs text-[#A6A6A6]">{role.status}</span>
                    </div>

                    <h3 className="mt-2 font-heading text-lg font-bold text-white">{role.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A6A6A6]">{role.summary}</p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5">
                      <p className="text-xs text-[#F5F5F2]">{role.skills.join(' · ')}</p>
                      <button
                        type="button"
                        onClick={() => handleSelectTrack(role.title)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#C9A34A]/40 bg-[#C9A34A]/10 px-3.5 py-1.5 font-heading text-xs font-semibold text-[#C9A34A] hover:bg-[#C9A34A] hover:text-[#101114] cursor-pointer"
                      >
                        <span>Apply</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Application Form */}
            <div id="career-application-form" className="scroll-mt-24 lg:col-span-6">
              <div className="rounded-xl border border-white/10 bg-[#16181D] p-6 sm:p-8">
                {result ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/35 bg-emerald-500/10 text-emerald-400">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-4 font-mono text-xs font-semibold text-[#C9A34A]">
                      Application Reference: {result.referenceNumber}
                    </p>
                    <h3 className="mt-2 font-heading text-2xl font-bold text-white">
                      Application Received
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#A6A6A6]">
                      Your profile and resume have been stored securely in our private hiring
                      database for review in the Admin Console.
                      {!result.emailForwarded &&
                        ' (External email forwarding webhook is not currently configured.)'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setResult(null);
                        setFullName('');
                        setEmail('');
                        setPhone('');
                        setExperience('');
                        setSoftwareSkills('');
                        setPortfolioLink('');
                        setMessage('');
                        setResumeFile(null);
                      }}
                      className="mt-6 inline-flex min-h-[44px] items-center rounded-md border border-white/15 px-5 py-2 font-heading text-xs font-semibold text-white hover:border-[#C9A34A] cursor-pointer"
                    >
                      Submit Another Application
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2.5 border-b border-white/[0.08] pb-4">
                      <Briefcase className="h-5 w-5 text-[#C9A34A]" aria-hidden="true" />
                      <h2 className="font-heading text-xl font-bold text-white">
                        Submit Your Application
                      </h2>
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="mt-4 rounded-md border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-300"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="car-name" className="block text-xs font-medium text-[#F5F5F2]">
                            Full Name <span className="text-[#C9A34A]">*</span>
                          </label>
                          <input
                            id="car-name"
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="car-email" className="block text-xs font-medium text-[#F5F5F2]">
                            Email <span className="text-[#C9A34A]">*</span>
                          </label>
                          <input
                            id="car-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="car-phone" className="block text-xs font-medium text-[#F5F5F2]">
                            Phone <span className="text-[#C9A34A]">*</span>
                          </label>
                          <input
                            id="car-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="car-pos" className="block text-xs font-medium text-[#F5F5F2]">
                            Position Applied For <span className="text-[#C9A34A]">*</span>
                          </label>
                          <select
                            id="car-pos"
                            value={position}
                            onChange={(e) => setPosition(e.target.value)}
                            className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                          >
                            {careers.map((c) => (
                              <option key={c.id} value={c.title}>
                                {c.title}
                              </option>
                            ))}
                            <option value="Other BIM Engineering Role">Other BIM Engineering Role</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="car-exp" className="block text-xs font-medium text-[#F5F5F2]">
                            Years of Experience
                          </label>
                          <input
                            id="car-exp"
                            type="text"
                            value={experience}
                            onChange={(e) => setExperience(e.target.value)}
                            placeholder="e.g. 2 years / Fresher"
                            className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white placeholder:text-[#6E727A] focus:border-[#C9A34A] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="car-portfolio" className="block text-xs font-medium text-[#F5F5F2]">
                            Portfolio / LinkedIn Link
                          </label>
                          <input
                            id="car-portfolio"
                            type="url"
                            value={portfolioLink}
                            onChange={(e) => setPortfolioLink(e.target.value)}
                            placeholder="https://..."
                            className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white placeholder:text-[#6E727A] focus:border-[#C9A34A] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="car-skills" className="block text-xs font-medium text-[#F5F5F2]">
                          Software Skills <span className="text-[#C9A34A]">*</span>
                        </label>
                        <input
                          id="car-skills"
                          type="text"
                          value={softwareSkills}
                          onChange={(e) => setSoftwareSkills(e.target.value)}
                          placeholder="e.g. Autodesk Revit MEP, AutoCAD, Navisworks Manage"
                          className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white placeholder:text-[#6E727A] focus:border-[#C9A34A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="car-resume" className="block text-xs font-medium text-[#F5F5F2]">
                          Resume Upload (PDF, DOC, DOCX — max 10 MB, stored privately)
                        </label>
                        <label
                          htmlFor="car-resume"
                          className="mt-1.5 flex min-h-[54px] cursor-pointer items-center justify-between rounded-md border border-dashed border-white/20 bg-[#101114] px-4 py-2.5 text-xs text-[#A6A6A6] hover:border-[#C9A34A]"
                        >
                          <span className="truncate">
                            {resumeFile ? resumeFile.name : 'Choose resume file...'}
                          </span>
                          <Upload className="h-4 w-4 shrink-0 text-[#C9A34A]" aria-hidden="true" />
                        </label>
                        <input
                          id="car-resume"
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                          className="sr-only"
                        />
                      </div>

                      <div>
                        <label htmlFor="car-msg" className="block text-xs font-medium text-[#F5F5F2]">
                          Cover Note / Availability
                        </label>
                        <textarea
                          id="car-msg"
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share MEP disciplines handled, notice period, or preferred engagement type..."
                          className="mt-1.5 w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6E727A] focus:border-[#C9A34A] focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#C9A34A] px-6 py-3 font-heading text-sm font-semibold text-[#101114] transition-colors hover:bg-[#d6b35f] disabled:opacity-60 cursor-pointer"
                      >
                        {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                        <span>{submitting ? 'Submitting Application...' : 'Submit Application'}</span>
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
