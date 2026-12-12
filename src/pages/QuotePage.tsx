import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Upload, X, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { useSiteData } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';

const COUNTRIES = [
  'India',
  'United Kingdom',
  'United States',
  'United Arab Emirates',
  'Saudi Arabia',
  'Qatar',
  'Australia',
  'Other International',
];

const PROJECT_TYPES = [
  'Commercial Building',
  'Healthcare / Hospital',
  'Residential / High-Rise',
  'Industrial / Plant Facility',
  'Infrastructure / Transit',
  'Hospitality / Retail',
  'Other',
];

const LOD_OPTIONS = ['LOD 200', 'LOD 300', 'LOD 350', 'LOD 400', 'LOD 500', 'To Be Confirmed'];

const ALLOWED_EXTENSIONS = ['.pdf', '.dwg', '.rvt', '.ifc', '.docx', '.zip'];

export const QuotePage: React.FC = () => {
  const { siteData } = useSiteData();
  const [searchParams] = useSearchParams();
  const services = siteData?.services ?? [];

  const [clientName, setClientName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [country, setCountry] = useState('India');
  const [projectType, setProjectType] = useState('Commercial Building');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [buildingSize, setBuildingSize] = useState('');
  const [requiredLod, setRequiredLod] = useState('LOD 350');
  const [softwareRequirements, setSoftwareRequirements] = useState('Autodesk Revit / Navisworks Manage');
  const [expectedTimeline, setExpectedTimeline] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [additionalComments, setAdditionalComments] = useState('');
  const [files, setFiles] = useState<File[]>([]);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    referenceNumber: string;
    emailForwarded: boolean;
    fileCount: number;
  } | null>(null);

  useEffect(() => {
    const svc = searchParams.get('service');
    const pt = searchParams.get('projectType');
    if (svc) {
      setSelectedServices((prev) => (prev.includes(svc) ? prev : [...prev, svc]));
    }
    if (pt) {
      setProjectType(pt);
    }
  }, [searchParams]);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const chosen = Array.from(e.target.files || []);
    if (files.length + chosen.length > 5) {
      setErrorMsg('You can attach up to 5 files per enquiry.');
      return;
    }
    for (const file of chosen) {
      const lower = file.name.toLowerCase();
      const validExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
      if (!validExt) {
        setErrorMsg(`Unsupported format (${file.name}). Allowed: PDF, DWG, RVT, IFC, DOCX, ZIP.`);
        return;
      }
      if (file.size > 25 * 1024 * 1024) {
        setErrorMsg(`File ${file.name} exceeds the 25 MB limit.`);
        return;
      }
    }
    setFiles((prev) => [...prev, ...chosen]);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (
      !clientName.trim() ||
      !businessEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail.trim()) ||
      !phoneNumber.trim() ||
      !country.trim() ||
      !projectType.trim() ||
      selectedServices.length === 0 ||
      !description.trim()
    ) {
      setErrorMsg(
        'Please fill in all required fields (including valid business email and at least one BIM service).'
      );
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('clientName', clientName.trim());
      formData.append('companyName', companyName.trim());
      formData.append('businessEmail', businessEmail.trim());
      formData.append('phoneNumber', phoneNumber.trim());
      formData.append('country', country.trim());
      formData.append('projectType', projectType.trim());
      formData.append('requiredServices', JSON.stringify(selectedServices));
      formData.append('description', description.trim());
      formData.append('buildingSize', buildingSize.trim());
      formData.append('requiredLod', requiredLod.trim());
      formData.append('softwareRequirements', softwareRequirements.trim());
      formData.append('expectedTimeline', expectedTimeline.trim());
      formData.append('budgetRange', budgetRange.trim());
      formData.append('additionalComments', additionalComments.trim());
      for (const file of files) {
        formData.append('files', file);
      }

      const res = await fetch('/api/quotes', {
        method: 'POST',
        body: formData,
      });

      const json = (await res.json()) as {
        ok?: boolean;
        referenceNumber?: string;
        emailForwarded?: boolean;
        fileCount?: number;
        error?: string;
      };

      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Failed to submit quote enquiry.');
      }

      setSubmittedResult({
        referenceNumber: json.referenceNumber || 'MH-Q',
        emailForwarded: Boolean(json.emailForwarded),
        fileCount: json.fileCount || 0,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit quote request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Request a Quote — MH BIM Technology | BIM & MEP Project Enquiry"
        description="Submit your HVAC, Mechanical, Plumbing BIM modelling, or MEP coordination scope and drawings securely for a custom quotation."
      />

      <section className="bg-engineering-grid border-b border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C9A34A]">
            REQUEST A QUOTE
          </p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl [text-wrap:balance]">
            Project Scope &amp; BIM Quotation Enquiry.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A6A6A6]">
            Select multiple BIM services, specify your LOD and software standards, and attach
            reference drawings privately. All files are validated on our server and kept strictly
            confidential.
          </p>
        </div>
      </section>

      <section className="bg-[#101114] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-[#16181D] p-6 sm:p-10">
            {submittedResult ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/35 bg-emerald-500/10 text-emerald-400">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-sm font-semibold text-[#C9A34A]">
                  Enquiry Reference: {submittedResult.referenceNumber}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
                  Quote Enquiry Submitted Securely
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#A6A6A6]">
                  Your project details ({selectedServices.join(', ')}) and{' '}
                  {submittedResult.fileCount} private file
                  {submittedResult.fileCount === 1 ? '' : 's'} have been stored on the MH BIM
                  Technology backend and are viewable in the authenticated Admin Console.
                  {!submittedResult.emailForwarded &&
                    ' Note: external email webhook notification is not currently configured.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedResult(null);
                    setClientName('');
                    setCompanyName('');
                    setBusinessEmail('');
                    setPhoneNumber('');
                    setDescription('');
                    setBuildingSize('');
                    setExpectedTimeline('');
                    setBudgetRange('');
                    setAdditionalComments('');
                    setFiles([]);
                    setSelectedServices([]);
                  }}
                  className="mt-7 inline-flex min-h-[44px] items-center rounded-md bg-[#C9A34A] px-6 py-2.5 font-heading text-xs font-semibold text-[#101114] hover:bg-[#d6b35f] cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-md border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-300"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Client Information */}
                <div>
                  <h2 className="font-heading text-base font-bold text-white">
                    1. Client &amp; Contact Information
                  </h2>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="q-name" className="block text-xs font-medium text-[#F5F5F2]">
                        Client Name <span className="text-[#C9A34A]">*</span>
                      </label>
                      <input
                        id="q-name"
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="q-company" className="block text-xs font-medium text-[#F5F5F2]">
                        Company Name
                      </label>
                      <input
                        id="q-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="q-email" className="block text-xs font-medium text-[#F5F5F2]">
                        Business Email <span className="text-[#C9A34A]">*</span>
                      </label>
                      <input
                        id="q-email"
                        type="email"
                        value={businessEmail}
                        onChange={(e) => setBusinessEmail(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="q-phone" className="block text-xs font-medium text-[#F5F5F2]">
                        Phone Number <span className="text-[#C9A34A]">*</span>
                      </label>
                      <input
                        id="q-phone"
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="q-country" className="block text-xs font-medium text-[#F5F5F2]">
                        Country <span className="text-[#C9A34A]">*</span>
                      </label>
                      <select
                        id="q-country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="q-ptype" className="block text-xs font-medium text-[#F5F5F2]">
                        Project Type <span className="text-[#C9A34A]">*</span>
                      </label>
                      <select
                        id="q-ptype"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      >
                        {PROJECT_TYPES.map((pt) => (
                          <option key={pt} value={pt}>
                            {pt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Multi-select Required Services */}
                <div className="border-t border-white/[0.08] pt-6">
                  <h2 className="font-heading text-base font-bold text-white">
                    2. Required BIM Services <span className="text-[#C9A34A]">*</span>
                  </h2>
                  <p className="mt-1 text-xs text-[#A6A6A6]">Select all services applicable to your scope.</p>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map((srv) => {
                      const checked = selectedServices.includes(srv.title);
                      return (
                        <label
                          key={srv.id}
                          className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                            checked
                              ? 'border-[#C9A34A] bg-[#C9A34A]/15 text-white'
                              : 'border-white/10 bg-[#101114] text-[#A6A6A6] hover:border-white/25'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleService(srv.title)}
                            className="h-4 w-4 accent-[#C9A34A]"
                          />
                          <span>{srv.title}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Technical Specs */}
                <div className="border-t border-white/[0.08] pt-6">
                  <h2 className="font-heading text-base font-bold text-white">
                    3. Technical Specifications &amp; Timeline
                  </h2>

                  <div className="mt-4">
                    <label htmlFor="q-desc" className="block text-xs font-medium text-[#F5F5F2]">
                      Project Description <span className="text-[#C9A34A]">*</span>
                    </label>
                    <textarea
                      id="q-desc"
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe systems involved, existing input formats (CAD/PDF/Revit), and coordination expectations..."
                      className="mt-1.5 w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6E727A] focus:border-[#C9A34A] focus:outline-none"
                    />
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <label htmlFor="q-size" className="block text-xs font-medium text-[#F5F5F2]">
                        Project Area / Building Size
                      </label>
                      <input
                        id="q-size"
                        type="text"
                        value={buildingSize}
                        onChange={(e) => setBuildingSize(e.target.value)}
                        placeholder="e.g. 50,000 sq ft / 6 floors"
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white placeholder:text-[#6E727A] focus:border-[#C9A34A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="q-lod" className="block text-xs font-medium text-[#F5F5F2]">
                        Required LOD
                      </label>
                      <select
                        id="q-lod"
                        value={requiredLod}
                        onChange={(e) => setRequiredLod(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      >
                        {LOD_OPTIONS.map((lod) => (
                          <option key={lod} value={lod}>
                            {lod}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="q-software" className="block text-xs font-medium text-[#F5F5F2]">
                        Software Requirements
                      </label>
                      <input
                        id="q-software"
                        type="text"
                        value={softwareRequirements}
                        onChange={(e) => setSoftwareRequirements(e.target.value)}
                        placeholder="e.g. Revit 2024, AutoCAD, Navisworks"
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white placeholder:text-[#6E727A] focus:border-[#C9A34A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="q-timeline" className="block text-xs font-medium text-[#F5F5F2]">
                        Expected Project Timeline
                      </label>
                      <input
                        id="q-timeline"
                        type="text"
                        value={expectedTimeline}
                        onChange={(e) => setExpectedTimeline(e.target.value)}
                        placeholder="e.g. 3 weeks / Urgent"
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white placeholder:text-[#6E727A] focus:border-[#C9A34A] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="q-budget" className="block text-xs font-medium text-[#F5F5F2]">
                        Budget Range (Optional)
                      </label>
                      <input
                        id="q-budget"
                        type="text"
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        placeholder="Optional currency & range"
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white placeholder:text-[#6E727A] focus:border-[#C9A34A] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Drawing & Document Upload */}
                <div className="border-t border-white/[0.08] pt-6">
                  <h2 className="font-heading text-base font-bold text-white">
                    4. Drawing &amp; Document Upload (Private)
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#A6A6A6]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#C9A34A]" aria-hidden="true" />
                    <span>
                      Allowed formats: PDF, DWG, RVT, IFC, DOCX, ZIP (up to 5 files, max 25 MB each).
                      Files are stored privately and never exposed publicly.
                    </span>
                  </p>

                  <label
                    htmlFor="q-files"
                    className="mt-3 flex min-h-[76px] cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-white/20 bg-[#101114] p-4 text-center transition-colors hover:border-[#C9A34A]"
                  >
                    <Upload className="h-5 w-5 text-[#C9A34A]" aria-hidden="true" />
                    <span className="mt-1.5 text-xs font-medium text-[#F5F5F2]">
                      Click to select drawings or BIM input packages
                    </span>
                  </label>
                  <input
                    id="q-files"
                    type="file"
                    multiple
                    accept=".pdf,.dwg,.rvt,.ifc,.docx,.zip"
                    onChange={handleFileChange}
                    className="sr-only"
                  />

                  {files.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {files.map((file, idx) => (
                        <li
                          key={`${file.name}-${idx}`}
                          className="flex items-center justify-between gap-3 rounded-md border border-white/10 bg-[#101114] px-3.5 py-2 text-xs"
                        >
                          <span className="truncate text-[#F5F5F2]">
                            {file.name} ({(file.size / (1024 * 1024)).toFixed(2)} MB)
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(idx)}
                            className="text-[#A6A6A6] hover:text-rose-400 cursor-pointer"
                            aria-label={`Remove ${file.name}`}
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-4">
                    <label htmlFor="q-comments" className="block text-xs font-medium text-[#F5F5F2]">
                      Additional Comments
                    </label>
                    <textarea
                      id="q-comments"
                      rows={2}
                      value={additionalComments}
                      onChange={(e) => setAdditionalComments(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-white/15 bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="border-t border-white/[0.08] pt-6">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#C9A34A] px-8 py-3 font-heading text-sm font-semibold text-[#101114] transition-colors hover:bg-[#d6b35f] disabled:opacity-60 sm:w-auto cursor-pointer"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                    <span>{submitting ? 'Submitting Quote Request...' : 'Submit Quote Request'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
