import React, { useState, useEffect, useCallback } from 'react';
import {
  Lock,
  LogOut,
  Download,
  Trash2,
  Plus,
  Save,
  CheckCircle2,
  AlertCircle,
  Building2,
  Briefcase,
  FolderKanban,
  Cpu,
  Mail,
  FileSpreadsheet,
  Users,
  ShieldCheck,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteContext';
import type {
  CompanyDetails,
  BimService,
  BimProject,
  ProjectCategory,
  SoftwareCapability,
  CareerOpening,
  QuoteEnquiry,
  ContactSubmission,
  CareerApplication,
} from '../types/site';

interface AuthStatusResponse {
  configuredViaEnv: boolean;
  hasClaimedPassword: boolean;
  authenticated: boolean;
}

interface AdminDashboardData {
  company: CompanyDetails;
  services: BimService[];
  projects: BimProject[];
  software: SoftwareCapability[];
  careers: CareerOpening[];
  quotes: QuoteEnquiry[];
  contacts: ContactSubmission[];
  applications: CareerApplication[];
  emailNotificationConfigured: boolean;
}

type AdminTab =
  | 'quotes'
  | 'applications'
  | 'contacts'
  | 'company'
  | 'services'
  | 'projects'
  | 'software_careers';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'HVAC',
  'Mechanical',
  'Plumbing',
  'MEP Coordination',
  'BIM Modelling',
  'Shop Drawings',
];

function splitLines(val: string): string[] {
  return val
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

function splitComma(val: string): string[] {
  return val
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const AdminPage: React.FC = () => {
  const { refreshSite } = useSiteData();

  // Bearer token kept strictly in React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<AuthStatusResponse | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  // Login / First-run setup form state
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submittingAuth, setSubmittingAuth] = useState(false);

  // Dashboard data & active tab
  const [dashboard, setDashboard] = useState<AdminDashboardData | null>(null);
  const [loadingDashboard, setLoadingDashboard] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('quotes');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [savingSection, setSavingSection] = useState<string | null>(null);

  // Editable copies
  const [companyDraft, setCompanyDraft] = useState<CompanyDetails | null>(null);
  const [servicesDraft, setServicesDraft] = useState<BimService[]>([]);
  const [projectsDraft, setProjectsDraft] = useState<BimProject[]>([]);
  const [softwareDraft, setSoftwareDraft] = useState<SoftwareCapability[]>([]);
  const [careersDraft, setCareersDraft] = useState<CareerOpening[]>([]);

  const loadAuthStatus = useCallback(async () => {
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/auth-status');
      if (!res.ok) throw new Error('Unable to check admin status.');
      const data = (await res.json()) as AuthStatusResponse;
      setAuthStatus(data);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to check authentication status.');
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAuthStatus();
  }, [loadAuthStatus]);

  const loadDashboard = useCallback(async (authToken: string) => {
    setLoadingDashboard(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        setToken(null);
        setDashboard(null);
        setAuthError('Session expired. Please sign in again.');
        return;
      }
      if (!res.ok) throw new Error('Failed to load admin dashboard.');
      const data = (await res.json()) as AdminDashboardData;
      setDashboard(data);
      setCompanyDraft(data.company);
      setServicesDraft(data.services);
      setProjectsDraft(data.projects);
      setSoftwareDraft(data.software);
      setCareersDraft(data.careers);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to load dashboard.',
      });
    } finally {
      setLoadingDashboard(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      void loadDashboard(token);
    }
  }, [token, loadDashboard]);

  const handleFirstRunSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (password.length < 8) {
      setAuthError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }

    setSubmittingAuth(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const json = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !json.token) {
        throw new Error(json.error || 'Could not claim admin password.');
      }
      setPassword('');
      setConfirmPassword('');
      setToken(json.token);
      await loadAuthStatus();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Failed to configure password.');
    } finally {
      setSubmittingAuth(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSubmittingAuth(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const json = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !json.token) {
        throw new Error(json.error || 'Invalid credentials.');
      }
      setPassword('');
      setToken(json.token);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setSubmittingAuth(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    setDashboard(null);
    setFeedback(null);
  };

  const handleDownloadPrivateFile = async (storedName: string, originalName: string) => {
    if (!token) return;
    try {
      const url = `/api/admin/files/${encodeURIComponent(storedName)}?name=${encodeURIComponent(originalName)}`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        throw new Error('Unable to download file.');
      }
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = originalName || storedName;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(objectUrl);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'File download failed.',
      });
    }
  };

  const updateQuoteStatus = async (id: string, status: QuoteEnquiry['status']) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/quotes/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Failed to update quote status.');
      setDashboard((prev) =>
        prev
          ? {
              ...prev,
              quotes: prev.quotes.map((q) => (q.id === id ? { ...q, status } : q)),
            }
          : prev
      );
      setFeedback({ type: 'success', text: 'Quote status updated.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to update quote status.',
      });
    }
  };

  const deleteQuote = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/quotes/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to delete quote.');
      setDashboard((prev) =>
        prev ? { ...prev, quotes: prev.quotes.filter((q) => q.id !== id) } : prev
      );
      setFeedback({ type: 'success', text: 'Quote enquiry removed.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete quote.',
      });
    }
  };

  const updateApplicationStatus = async (id: string, status: CareerApplication['status']) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/applications/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Failed to update application status.');
      setDashboard((prev) =>
        prev
          ? {
              ...prev,
              applications: prev.applications.map((a) => (a.id === id ? { ...a, status } : a)),
            }
          : prev
      );
      setFeedback({ type: 'success', text: 'Application status updated.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to update status.',
      });
    }
  };

  const saveEndpoint = async (section: string, endpoint: string, payload: unknown) => {
    if (!token) return;
    setSavingSection(section);
    setFeedback(null);
    try {
      const res = await fetch(endpoint, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || `Failed to save ${section}.`);
      await refreshSite();
      setFeedback({ type: 'success', text: `${section} saved and published to the live site.` });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : `Failed to save ${section}.`,
      });
    } finally {
      setSavingSection(null);
    }
  };

  const addService = () => {
    const id = `service-${Date.now()}`;
    setServicesDraft((prev) => [
      ...prev,
      {
        id,
        slug: id,
        title: 'New BIM Service',
        shortDescription: 'Concise engineering summary.',
        overview: 'Detailed scope overview for this BIM service.',
        image: '/src/assets/images/about_digital_engineering_1797067370645.jpg',
        imageAlt: 'BIM engineering deliverable visualization',
        scopeOfWork: ['3D Revit modelling', 'Coordination checks'],
        deliverables: ['Revit (.rvt) model', 'PDF sheets'],
        software: ['Autodesk Revit', 'Navisworks Manage'],
        suitableClients: ['MEP Consultants', 'Contractors'],
      },
    ]);
  };

  const addProject = () => {
    const id = `project-${Date.now()}`;
    setProjectsDraft((prev) => [
      ...prev,
      {
        id,
        title: 'New BIM Coordination Project',
        category: 'MEP Coordination',
        isDemonstration: true,
        shortDescription: 'Project overview and coordination discipline summary.',
        scope: 'LOD 350 MEP Modelling & Clash Detection',
        softwareUsed: ['Autodesk Revit', 'Navisworks Manage'],
        deliverables: ['Revit Model', 'Clash Report'],
        gallery: [
          {
            url: '/src/assets/images/bim_mep_coordination_1797062209193.jpg',
            alt: 'MEP BIM coordination view',
          },
        ],
      },
    ]);
  };

  const addCareerOpening = () => {
    setCareersDraft((prev) => [
      ...prev,
      {
        id: `role-${Date.now()}`,
        title: 'New BIM Role',
        type: 'Full-Time',
        location: 'Remote (India)',
        status: 'Talent Pool — Accepting Applications',
        summary: 'Describe engineering discipline, tools, and responsibilities.',
        skills: ['Autodesk Revit', 'AutoCAD'],
      },
    ]);
  };

  // Unauthenticated / Setup view
  if (!token) {
    const needsFirstRunSetup =
      authStatus && !authStatus.configuredViaEnv && !authStatus.hasClaimedPassword;

    return (
      <>
        <SeoHead
          title="Owner Admin Console — MH BIM Technology"
          description="Protected management console for MH BIM Technology content, projects, and client enquiries."
        />

        <section className="bg-engineering-grid min-h-[75vh] py-16 sm:py-24">
          <div className="mx-auto max-w-md px-4 sm:px-6">
            <div className="rounded-xl border border-white/10 bg-[#16181D] p-7 shadow-2xl">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#C9A34A]/35 bg-[#C9A34A]/10 text-[#C9A34A]">
                {needsFirstRunSetup ? (
                  <ShieldCheck className="h-5 w-5" />
                ) : (
                  <Lock className="h-5 w-5" />
                )}
              </div>

              <h1 className="mt-5 font-heading text-2xl font-bold text-white">
                {needsFirstRunSetup ? 'Claim Owner Admin Password' : 'Owner Admin Console'}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#A6A6A6]">
                {needsFirstRunSetup
                  ? 'No admin password is set yet. Create your owner password below to lock this console before sharing or deploying the website.'
                  : 'Sign in to manage company contact placeholders, services, portfolio projects, quote enquiries, and career applications.'}
              </p>

              {authLoading ? (
                <p className="mt-6 text-sm text-[#A6A6A6]">Checking security configuration...</p>
              ) : needsFirstRunSetup ? (
                <form onSubmit={handleFirstRunSetup} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#F5F5F2]">
                      New Admin Password (min 8 characters)
                    </label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-white/12 bg-[#101114] px-3.5 py-2.5 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      placeholder="Enter strong password"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#F5F5F2]">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-white/12 bg-[#101114] px-3.5 py-2.5 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      placeholder="Re-enter password"
                    />
                  </div>
                  {authError && (
                    <div className="flex items-start gap-2 rounded-md border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-200">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={submittingAuth}
                    className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#C9A34A] px-4 py-2.5 font-heading text-xs font-semibold text-[#101114] transition-colors hover:bg-[#d6b35f] disabled:opacity-60 cursor-pointer"
                  >
                    {submittingAuth ? 'Securing Console...' : 'Set Admin Password & Enter'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#F5F5F2]">
                      Admin Password
                    </label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-white/12 bg-[#101114] px-3.5 py-2.5 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      placeholder="Enter admin password"
                    />
                  </div>
                  {authError && (
                    <div className="flex items-start gap-2 rounded-md border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-200">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={submittingAuth}
                    className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#C9A34A] px-4 py-2.5 font-heading text-xs font-semibold text-[#101114] transition-colors hover:bg-[#d6b35f] disabled:opacity-60 cursor-pointer"
                  >
                    {submittingAuth ? 'Signing In...' : 'Sign In'}
                  </button>
                  <p className="text-[11px] text-[#7B7F87]">
                    {authStatus?.configuredViaEnv
                      ? 'Authentication is managed via ADMIN_PASSWORD environment variable.'
                      : 'Tip: You can also override this password via ADMIN_PASSWORD in environment secrets.'}
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="Admin CMS & Enquiries — MH BIM Technology"
        description="Owner console for managing MH BIM Technology website content and incoming client enquiries."
      />

      <section className="border-b border-white/[0.08] bg-[#14161A] py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C9A34A]">
              MH BIM TECHNOLOGY — OWNER CONSOLE
            </p>
            <h1 className="mt-1 font-heading text-2xl font-bold text-white">
              Site Content &amp; Enquiry Management
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {dashboard && (
              <span
                className={`rounded-md border px-3 py-1.5 text-xs ${
                  dashboard.emailNotificationConfigured
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    : 'border-amber-500/30 bg-amber-500/10 text-amber-200'
                }`}
              >
                {dashboard.emailNotificationConfigured
                  ? 'Webhook Notifications Active'
                  : 'NOTIFY_WEBHOOK_URL Not Set (Enquiries Stored Locally)'}
              </span>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-white/15 bg-[#1C1F25] px-4 py-2 font-heading text-xs font-semibold text-white hover:border-[#C9A34A] hover:text-[#C9A34A] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#101114] py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {feedback && (
            <div
              className={`mb-6 flex items-center gap-2.5 rounded-lg border p-3.5 text-sm ${
                feedback.type === 'success'
                  ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                  : 'border-red-500/35 bg-red-500/10 text-red-200'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="mb-8 flex flex-wrap gap-2 border-b border-white/[0.08] pb-4">
            {[
              {
                id: 'quotes' as AdminTab,
                label: `Quote Enquiries (${dashboard?.quotes.length ?? 0})`,
                icon: FileSpreadsheet,
              },
              {
                id: 'applications' as AdminTab,
                label: `Career Applications (${dashboard?.applications.length ?? 0})`,
                icon: Users,
              },
              {
                id: 'contacts' as AdminTab,
                label: `Contact Messages (${dashboard?.contacts.length ?? 0})`,
                icon: Mail,
              },
              { id: 'company' as AdminTab, label: 'Company & Contact', icon: Building2 },
              { id: 'services' as AdminTab, label: 'Services', icon: Briefcase },
              { id: 'projects' as AdminTab, label: 'Projects', icon: FolderKanban },
              { id: 'software_careers' as AdminTab, label: 'Software & Careers', icon: Cpu },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-3.5 py-2 font-heading text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#C9A34A] text-[#101114]'
                      : 'border border-white/10 bg-[#16181D] text-[#A6A6A6] hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {loadingDashboard || !dashboard ? (
            <div className="rounded-xl border border-white/[0.08] bg-[#16181D] p-10 text-center text-sm text-[#A6A6A6]">
              Loading console data...
            </div>
          ) : (
            <>
              {/* TAB 1: QUOTE ENQUIRIES */}
              {activeTab === 'quotes' && (
                <div className="space-y-4">
                  {dashboard.quotes.length === 0 ? (
                    <div className="rounded-xl border border-white/[0.08] bg-[#16181D] p-10 text-center text-sm text-[#A6A6A6]">
                      No quote requests have been submitted yet.
                    </div>
                  ) : (
                    dashboard.quotes.map((q) => (
                      <article
                        key={q.id}
                        className="rounded-xl border border-white/[0.09] bg-[#16181D] p-6"
                      >
                        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-4 sm:flex-row sm:items-center">
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="font-heading text-sm font-bold text-[#C9A34A]">
                                {q.referenceNumber}
                              </span>
                              <span className="text-xs text-[#A6A6A6]">
                                {new Date(q.createdAt).toLocaleString()}
                              </span>
                            </div>
                            <h2 className="mt-1 font-heading text-lg font-bold text-white">
                              {q.clientName}
                              {q.companyName ? ` — ${q.companyName}` : ''}
                            </h2>
                            <p className="text-xs text-[#A6A6A6]">
                              {q.businessEmail} · {q.phoneNumber || 'No phone'} · {q.country}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              value={q.status}
                              onChange={(e) =>
                                void updateQuoteStatus(
                                  q.id,
                                  e.target.value as QuoteEnquiry['status']
                                )
                              }
                              aria-label={`Status for ${q.referenceNumber}`}
                              className="rounded-md border border-white/15 bg-[#101114] px-3 py-2 text-xs text-white focus:border-[#C9A34A] focus:outline-none"
                            >
                              <option value="New">New</option>
                              <option value="In Review">In Review</option>
                              <option value="Quoted">Quoted</option>
                              <option value="Archived">Archived</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => void deleteQuote(q.id)}
                              title="Delete enquiry"
                              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-red-500/30 bg-red-500/10 text-red-300 hover:bg-red-500/20 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-1 gap-3 text-xs text-[#A6A6A6] sm:grid-cols-2 lg:grid-cols-4">
                          <p>
                            <span className="text-[#F5F5F2] font-semibold">Project Type:</span>{' '}
                            {q.projectType}
                          </p>
                          <p>
                            <span className="text-[#F5F5F2] font-semibold">LOD:</span>{' '}
                            {q.requiredLod}
                          </p>
                          <p>
                            <span className="text-[#F5F5F2] font-semibold">Software:</span>{' '}
                            {q.softwareRequirements || 'Not specified'}
                          </p>
                          <p>
                            <span className="text-[#F5F5F2] font-semibold">Timeline / Area:</span>{' '}
                            {q.expectedTimeline || 'Flexible'}
                            {q.buildingSize ? ` (${q.buildingSize})` : ''}
                          </p>
                        </div>

                        <p className="mt-3 text-xs text-[#F5F5F2]">
                          <span className="font-semibold">Services:</span>{' '}
                          {q.requiredServices.join(' · ')}
                        </p>
                        <p className="mt-2 whitespace-pre-wrap rounded-md bg-[#101114] p-3 text-xs leading-relaxed text-[#D0D0CC]">
                          {q.description}
                        </p>
                        {q.additionalComments && (
                          <p className="mt-2 text-xs text-[#A6A6A6]">
                            <span className="font-semibold text-[#F5F5F2]">Notes:</span>{' '}
                            {q.additionalComments}
                          </p>
                        )}

                        {q.files.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.06] pt-3">
                            {q.files.map((f) => (
                              <button
                                key={f.storedName}
                                type="button"
                                onClick={() =>
                                  void handleDownloadPrivateFile(f.storedName, f.originalName)
                                }
                                className="inline-flex items-center gap-1.5 rounded-md border border-[#C9A34A]/35 bg-[#C9A34A]/10 px-3 py-1.5 text-xs font-medium text-[#C9A34A] hover:bg-[#C9A34A]/20 cursor-pointer"
                              >
                                <Download className="h-3.5 w-3.5" />
                                <span>
                                  {f.originalName} ({formatBytes(f.sizeBytes)})
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </article>
                    ))
                  )}
                </div>
              )}

              {/* TAB 2: CAREER APPLICATIONS */}
              {activeTab === 'applications' && (
                <div className="space-y-4">
                  {dashboard.applications.length === 0 ? (
                    <div className="rounded-xl border border-white/[0.08] bg-[#16181D] p-10 text-center text-sm text-[#A6A6A6]">
                      No career applications submitted yet.
                    </div>
                  ) : (
                    dashboard.applications.map((appItem) => (
                      <article
                        key={appItem.id}
                        className="rounded-xl border border-white/[0.09] bg-[#16181D] p-6"
                      >
                        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-4 sm:flex-row sm:items-center">
                          <div>
                            <span className="font-heading text-xs font-bold text-[#C9A34A]">
                              {appItem.referenceNumber} · {appItem.position}
                            </span>
                            <h2 className="mt-1 font-heading text-lg font-bold text-white">
                              {appItem.fullName}
                            </h2>
                            <p className="text-xs text-[#A6A6A6]">
                              {appItem.email} · {appItem.phone} · Experience:{' '}
                              {appItem.experience || 'N/A'}
                            </p>
                          </div>

                          <div className="flex items-center gap-3">
                            <select
                              value={appItem.status}
                              onChange={(e) =>
                                void updateApplicationStatus(
                                  appItem.id,
                                  e.target.value as CareerApplication['status']
                                )
                              }
                              aria-label={`Status for ${appItem.fullName}`}
                              className="rounded-md border border-white/15 bg-[#101114] px-3 py-2 text-xs text-white focus:border-[#C9A34A] focus:outline-none"
                            >
                              <option value="Received">Received</option>
                              <option value="Shortlisted">Shortlisted</option>
                              <option value="Reviewed">Reviewed</option>
                            </select>

                            {appItem.resumeFile && (
                              <button
                                type="button"
                                onClick={() =>
                                  void handleDownloadPrivateFile(
                                    appItem.resumeFile!.storedName,
                                    appItem.resumeFile!.originalName
                                  )
                                }
                                className="inline-flex items-center gap-1.5 rounded-md border border-[#C9A34A]/40 bg-[#C9A34A]/10 px-3 py-2 text-xs font-medium text-[#C9A34A] hover:bg-[#C9A34A]/20 cursor-pointer"
                              >
                                <Download className="h-3.5 w-3.5" />
                                <span>Resume</span>
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="mt-3 space-y-2 text-xs text-[#A6A6A6]">
                          <p>
                            <span className="font-semibold text-[#F5F5F2]">Software Skills:</span>{' '}
                            {appItem.softwareSkills}
                          </p>
                          {appItem.portfolioLink && (
                            <p>
                              <span className="font-semibold text-[#F5F5F2]">Portfolio:</span>{' '}
                              {appItem.portfolioLink}
                            </p>
                          )}
                          {appItem.message && (
                            <p className="rounded-md bg-[#101114] p-3 text-[#D0D0CC]">
                              {appItem.message}
                            </p>
                          )}
                        </div>
                      </article>
                    ))
                  )}
                </div>
              )}

              {/* TAB 3: CONTACT MESSAGES */}
              {activeTab === 'contacts' && (
                <div className="space-y-4">
                  {dashboard.contacts.length === 0 ? (
                    <div className="rounded-xl border border-white/[0.08] bg-[#16181D] p-10 text-center text-sm text-[#A6A6A6]">
                      No contact messages received yet.
                    </div>
                  ) : (
                    dashboard.contacts.map((c) => (
                      <article
                        key={c.id}
                        className="rounded-xl border border-white/[0.09] bg-[#16181D] p-6"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-heading text-xs font-bold text-[#C9A34A]">
                            {c.referenceNumber} · {c.subject}
                          </span>
                          <span className="text-xs text-[#A6A6A6]">
                            {new Date(c.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h2 className="mt-1 font-heading text-base font-bold text-white">
                          {c.name} {c.company ? `(${c.company})` : ''}
                        </h2>
                        <p className="text-xs text-[#A6A6A6]">
                          {c.email} {c.phone ? `· ${c.phone}` : ''}
                        </p>
                        <p className="mt-3 whitespace-pre-wrap rounded-md bg-[#101114] p-3 text-xs leading-relaxed text-[#D0D0CC]">
                          {c.message}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              )}

              {/* TAB 4: COMPANY & CONTACT PLACEHOLDERS */}
              {activeTab === 'company' && companyDraft && (
                <div className="rounded-xl border border-white/[0.09] bg-[#16181D] p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                    <div>
                      <h2 className="font-heading text-xl font-bold text-white">
                        Company Identity &amp; Contact Placeholders
                      </h2>
                      <p className="mt-1 text-xs text-[#A6A6A6]">
                        Replace placeholders with your official email, phone, WhatsApp, and imagery.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={savingSection === 'Company details'}
                      onClick={() =>
                        void saveEndpoint('Company details', '/api/admin/company', companyDraft)
                      }
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#C9A34A] px-5 py-2 font-heading text-xs font-semibold text-[#101114] hover:bg-[#d6b35f] cursor-pointer"
                    >
                      <Save className="h-4 w-4" />
                      <span>
                        {savingSection === 'Company details' ? 'Saving...' : 'Save Company Settings'}
                      </span>
                    </button>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {[
                      { label: 'Company Name', key: 'name' as const },
                      { label: 'Tagline', key: 'tagline' as const },
                      { label: 'Brand Statement', key: 'brandStatement' as const },
                      { label: 'Business Location', key: 'location' as const },
                      { label: 'Business Email', key: 'email' as const },
                      { label: 'Phone Number', key: 'phone' as const },
                      { label: 'WhatsApp Number', key: 'whatsapp' as const },
                      { label: 'Business Hours', key: 'businessHours' as const },
                      { label: 'Hero Headline', key: 'heroHeadline' as const },
                      { label: 'Hero Image Path / URL', key: 'heroImage' as const },
                      { label: 'Intro Heading', key: 'introHeading' as const },
                      { label: 'Intro Image Path / URL', key: 'introImage' as const },
                      { label: 'Leadership Name', key: 'leadershipName' as const },
                      { label: 'Leadership Role', key: 'leadershipRole' as const },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="block text-xs font-medium text-[#F5F5F2]">
                          {field.label}
                        </label>
                        <input
                          type="text"
                          value={companyDraft[field.key]}
                          onChange={(e) =>
                            setCompanyDraft((prev) =>
                              prev ? { ...prev, [field.key]: e.target.value } : prev
                            )
                          }
                          className="mt-1.5 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                        />
                      </div>
                    ))}

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-[#F5F5F2]">
                        Hero Subheadline
                      </label>
                      <textarea
                        rows={2}
                        value={companyDraft.heroSubheadline}
                        onChange={(e) =>
                          setCompanyDraft((prev) =>
                            prev ? { ...prev, heroSubheadline: e.target.value } : prev
                          )
                        }
                        className="mt-1.5 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-[#F5F5F2]">
                        Company Introduction Paragraph
                      </label>
                      <textarea
                        rows={3}
                        value={companyDraft.introDescription}
                        onChange={(e) =>
                          setCompanyDraft((prev) =>
                            prev ? { ...prev, introDescription: e.target.value } : prev
                          )
                        }
                        className="mt-1.5 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-[#F5F5F2]">
                        Leadership Bio
                      </label>
                      <textarea
                        rows={2}
                        value={companyDraft.leadershipBio}
                        onChange={(e) =>
                          setCompanyDraft((prev) =>
                            prev ? { ...prev, leadershipBio: e.target.value } : prev
                          )
                        }
                        className="mt-1.5 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#F5F5F2]">
                        LinkedIn URL
                      </label>
                      <input
                        type="url"
                        value={companyDraft.socialLinks.linkedin}
                        onChange={(e) =>
                          setCompanyDraft((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  socialLinks: { ...prev.socialLinks, linkedin: e.target.value },
                                }
                              : prev
                          )
                        }
                        placeholder="https://linkedin.com/company/..."
                        className="mt-1.5 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#F5F5F2]">
                        YouTube URL
                      </label>
                      <input
                        type="url"
                        value={companyDraft.socialLinks.youtube}
                        onChange={(e) =>
                          setCompanyDraft((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  socialLinks: { ...prev.socialLinks, youtube: e.target.value },
                                }
                              : prev
                          )
                        }
                        placeholder="https://youtube.com/@..."
                        className="mt-1.5 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white focus:border-[#C9A34A] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: SERVICES MANAGER */}
              {activeTab === 'services' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.09] bg-[#16181D] p-5">
                    <div>
                      <h2 className="font-heading text-lg font-bold text-white">
                        BIM Services Manager ({servicesDraft.length})
                      </h2>
                      <p className="text-xs text-[#A6A6A6]">
                        Edit titles, scopes, deliverables, software, and images for each service.
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={addService}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 bg-[#101114] px-4 py-2 font-heading text-xs font-semibold text-white hover:border-[#C9A34A] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5 text-[#C9A34A]" />
                        <span>Add Service</span>
                      </button>
                      <button
                        type="button"
                        disabled={savingSection === 'Services'}
                        onClick={() =>
                          void saveEndpoint('Services', '/api/admin/services', servicesDraft)
                        }
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#C9A34A] px-5 py-2 font-heading text-xs font-semibold text-[#101114] hover:bg-[#d6b35f] cursor-pointer"
                      >
                        <Save className="h-3.5 w-3.5" />
                        <span>Save All Services</span>
                      </button>
                    </div>
                  </div>

                  {servicesDraft.map((srv, idx) => (
                    <div
                      key={srv.id}
                      className="rounded-xl border border-white/[0.09] bg-[#16181D] p-6"
                    >
                      <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                        <span className="font-heading text-sm font-bold text-[#C9A34A]">
                          #{idx + 1} · {srv.title}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setServicesDraft((prev) => prev.filter((item) => item.id !== srv.id))
                          }
                          className="inline-flex items-center gap-1 text-xs text-red-300 hover:underline cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-medium text-[#F5F5F2]">Title</label>
                          <input
                            type="text"
                            value={srv.title}
                            onChange={(e) =>
                              setServicesDraft((prev) =>
                                prev.map((s) =>
                                  s.id === srv.id ? { ...s, title: e.target.value } : s
                                )
                              )
                            }
                            className="mt-1 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#F5F5F2]">
                            Image Path / URL
                          </label>
                          <input
                            type="text"
                            value={srv.image}
                            onChange={(e) =>
                              setServicesDraft((prev) =>
                                prev.map((s) =>
                                  s.id === srv.id ? { ...s, image: e.target.value } : s
                                )
                              )
                            }
                            className="mt-1 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-medium text-[#F5F5F2]">
                            Short Description
                          </label>
                          <input
                            type="text"
                            value={srv.shortDescription}
                            onChange={(e) =>
                              setServicesDraft((prev) =>
                                prev.map((s) =>
                                  s.id === srv.id ? { ...s, shortDescription: e.target.value } : s
                                )
                              )
                            }
                            className="mt-1 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#F5F5F2]">
                            Scope of Work (one per line)
                          </label>
                          <textarea
                            rows={3}
                            value={srv.scopeOfWork.join('\n')}
                            onChange={(e) =>
                              setServicesDraft((prev) =>
                                prev.map((s) =>
                                  s.id === srv.id
                                    ? { ...s, scopeOfWork: splitLines(e.target.value) }
                                    : s
                                )
                              )
                            }
                            className="mt-1 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#F5F5F2]">
                            Deliverables (one per line)
                          </label>
                          <textarea
                            rows={3}
                            value={srv.deliverables.join('\n')}
                            onChange={(e) =>
                              setServicesDraft((prev) =>
                                prev.map((s) =>
                                  s.id === srv.id
                                    ? { ...s, deliverables: splitLines(e.target.value) }
                                    : s
                                )
                              )
                            }
                            className="mt-1 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-xs text-white"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 6: PROJECTS MANAGER */}
              {activeTab === 'projects' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.09] bg-[#16181D] p-5">
                    <div>
                      <h2 className="font-heading text-lg font-bold text-white">
                        Projects &amp; Portfolio Manager ({projectsDraft.length})
                      </h2>
                      <p className="text-xs text-[#A6A6A6]">
                        Add real completed projects or customize demonstration gallery items.
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={addProject}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 bg-[#101114] px-4 py-2 font-heading text-xs font-semibold text-white hover:border-[#C9A34A] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5 text-[#C9A34A]" />
                        <span>Add Project</span>
                      </button>
                      <button
                        type="button"
                        disabled={savingSection === 'Projects'}
                        onClick={() =>
                          void saveEndpoint('Projects', '/api/admin/projects', projectsDraft)
                        }
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#C9A34A] px-5 py-2 font-heading text-xs font-semibold text-[#101114] hover:bg-[#d6b35f] cursor-pointer"
                      >
                        <Save className="h-3.5 w-3.5" />
                        <span>Save All Projects</span>
                      </button>
                    </div>
                  </div>

                  {projectsDraft.map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-xl border border-white/[0.09] bg-[#16181D] p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-3">
                        <label className="inline-flex items-center gap-2 text-xs text-[#F5F5F2]">
                          <input
                            type="checkbox"
                            checked={proj.isDemonstration}
                            onChange={(e) =>
                              setProjectsDraft((prev) =>
                                prev.map((p) =>
                                  p.id === proj.id ? { ...p, isDemonstration: e.target.checked } : p
                                )
                              )
                            }
                            className="h-4 w-4 accent-[#C9A34A]"
                          />
                          <span>Mark as Demonstration Project</span>
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setProjectsDraft((prev) => prev.filter((item) => item.id !== proj.id))
                          }
                          className="inline-flex items-center gap-1 text-xs text-red-300 hover:underline cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete Project</span>
                        </button>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-medium text-[#F5F5F2]">Title</label>
                          <input
                            type="text"
                            value={proj.title}
                            onChange={(e) =>
                              setProjectsDraft((prev) =>
                                prev.map((p) =>
                                  p.id === proj.id ? { ...p, title: e.target.value } : p
                                )
                              )
                            }
                            className="mt-1 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#F5F5F2]">
                            Category
                          </label>
                          <select
                            value={proj.category}
                            onChange={(e) =>
                              setProjectsDraft((prev) =>
                                prev.map((p) =>
                                  p.id === proj.id
                                    ? { ...p, category: e.target.value as ProjectCategory }
                                    : p
                                )
                              )
                            }
                            className="mt-1 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white"
                          >
                            {PROJECT_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#F5F5F2]">
                            Scope Summary
                          </label>
                          <input
                            type="text"
                            value={proj.scope}
                            onChange={(e) =>
                              setProjectsDraft((prev) =>
                                prev.map((p) =>
                                  p.id === proj.id ? { ...p, scope: e.target.value } : p
                                )
                              )
                            }
                            className="mt-1 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#F5F5F2]">
                            Primary Image URL
                          </label>
                          <input
                            type="text"
                            value={proj.gallery[0]?.url || ''}
                            onChange={(e) =>
                              setProjectsDraft((prev) =>
                                prev.map((p) =>
                                  p.id === proj.id
                                    ? {
                                        ...p,
                                        gallery: [
                                          {
                                            url: e.target.value,
                                            alt: p.gallery[0]?.alt || p.title,
                                          },
                                          ...p.gallery.slice(1),
                                        ],
                                      }
                                    : p
                                )
                              )
                            }
                            className="mt-1 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#F5F5F2]">
                            Software Used (comma-separated)
                          </label>
                          <input
                            type="text"
                            value={proj.softwareUsed.join(', ')}
                            onChange={(e) =>
                              setProjectsDraft((prev) =>
                                prev.map((p) =>
                                  p.id === proj.id
                                    ? { ...p, softwareUsed: splitComma(e.target.value) }
                                    : p
                                )
                              )
                            }
                            className="mt-1 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#F5F5F2]">
                            Deliverables (comma-separated)
                          </label>
                          <input
                            type="text"
                            value={proj.deliverables.join(', ')}
                            onChange={(e) =>
                              setProjectsDraft((prev) =>
                                prev.map((p) =>
                                  p.id === proj.id
                                    ? { ...p, deliverables: splitComma(e.target.value) }
                                    : p
                                )
                              )
                            }
                            className="mt-1 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-medium text-[#F5F5F2]">
                            Description
                          </label>
                          <textarea
                            rows={2}
                            value={proj.shortDescription}
                            onChange={(e) =>
                              setProjectsDraft((prev) =>
                                prev.map((p) =>
                                  p.id === proj.id
                                    ? { ...p, shortDescription: e.target.value }
                                    : p
                                )
                              )
                            }
                            className="mt-1 w-full rounded-md border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 7: SOFTWARE & CAREERS */}
              {activeTab === 'software_careers' && (
                <div className="space-y-8">
                  {/* Software Capabilities */}
                  <div className="rounded-xl border border-white/[0.09] bg-[#16181D] p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                      <div>
                        <h2 className="font-heading text-lg font-bold text-white">
                          Software &amp; Technology Stack ({softwareDraft.length})
                        </h2>
                        <p className="text-xs text-[#A6A6A6]">
                          Editable capability cards displayed on the Homepage and Technology page.
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={savingSection === 'Software stack'}
                        onClick={() =>
                          void saveEndpoint('Software stack', '/api/admin/software', softwareDraft)
                        }
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#C9A34A] px-5 py-2 font-heading text-xs font-semibold text-[#101114] cursor-pointer"
                      >
                        <Save className="h-3.5 w-3.5" />
                        <span>Save Software Cards</span>
                      </button>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {softwareDraft.map((sw) => (
                        <div
                          key={sw.id}
                          className="rounded-lg border border-white/[0.08] bg-[#101114] p-4 space-y-3"
                        >
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[11px] text-[#A6A6A6]">Tool Name</label>
                              <input
                                type="text"
                                value={sw.name}
                                onChange={(e) =>
                                  setSoftwareDraft((prev) =>
                                    prev.map((item) =>
                                      item.id === sw.id ? { ...item, name: e.target.value } : item
                                    )
                                  )
                                }
                                className="mt-1 w-full rounded border border-white/12 bg-[#16181D] px-2.5 py-1.5 text-sm text-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] text-[#A6A6A6]">Role</label>
                              <input
                                type="text"
                                value={sw.role}
                                onChange={(e) =>
                                  setSoftwareDraft((prev) =>
                                    prev.map((item) =>
                                      item.id === sw.id ? { ...item, role: e.target.value } : item
                                    )
                                  )
                                }
                                className="mt-1 w-full rounded border border-white/12 bg-[#16181D] px-2.5 py-1.5 text-sm text-white"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-[11px] text-[#A6A6A6]">Description</label>
                            <textarea
                              rows={2}
                              value={sw.description}
                              onChange={(e) =>
                                setSoftwareDraft((prev) =>
                                  prev.map((item) =>
                                    item.id === sw.id
                                      ? { ...item, description: e.target.value }
                                      : item
                                  )
                                )
                              }
                              className="mt-1 w-full rounded border border-white/12 bg-[#16181D] px-2.5 py-1.5 text-xs text-white"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Career Openings */}
                  <div className="rounded-xl border border-white/[0.09] bg-[#16181D] p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                      <div>
                        <h2 className="font-heading text-lg font-bold text-white">
                          Career Opportunities ({careersDraft.length})
                        </h2>
                        <p className="text-xs text-[#A6A6A6]">
                          Manage talent pool tracks, freelance openings, and internships.
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={addCareerOpening}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 bg-[#101114] px-4 py-2 font-heading text-xs font-semibold text-white hover:border-[#C9A34A] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5 text-[#C9A34A]" />
                          <span>Add Role</span>
                        </button>
                        <button
                          type="button"
                          disabled={savingSection === 'Career listings'}
                          onClick={() =>
                            void saveEndpoint('Career listings', '/api/admin/careers', careersDraft)
                          }
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#C9A34A] px-5 py-2 font-heading text-xs font-semibold text-[#101114] cursor-pointer"
                        >
                          <Save className="h-3.5 w-3.5" />
                          <span>Save Career Roles</span>
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 space-y-4">
                      {careersDraft.map((role) => (
                        <div
                          key={role.id}
                          className="rounded-lg border border-white/[0.08] bg-[#101114] p-4 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-heading text-sm font-bold text-white">
                              {role.title}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setCareersDraft((prev) => prev.filter((r) => r.id !== role.id))
                              }
                              className="text-xs text-red-300 hover:underline cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <input
                              type="text"
                              value={role.title}
                              onChange={(e) =>
                                setCareersDraft((prev) =>
                                  prev.map((r) =>
                                    r.id === role.id ? { ...r, title: e.target.value } : r
                                  )
                                )
                              }
                              className="rounded border border-white/12 bg-[#16181D] px-2.5 py-1.5 text-sm text-white"
                            />
                            <select
                              value={role.type}
                              onChange={(e) =>
                                setCareersDraft((prev) =>
                                  prev.map((r) =>
                                    r.id === role.id
                                      ? {
                                          ...r,
                                          type: e.target.value as CareerOpening['type'],
                                        }
                                      : r
                                  )
                                )
                              }
                              className="rounded border border-white/12 bg-[#16181D] px-2.5 py-1.5 text-sm text-white"
                            >
                              <option value="Full-Time">Full-Time</option>
                              <option value="Freelance / Contract">Freelance / Contract</option>
                              <option value="Internship">Internship</option>
                            </select>
                            <input
                              type="text"
                              value={role.status}
                              onChange={(e) =>
                                setCareersDraft((prev) =>
                                  prev.map((r) =>
                                    r.id === role.id ? { ...r, status: e.target.value } : r
                                  )
                                )
                              }
                              className="rounded border border-white/12 bg-[#16181D] px-2.5 py-1.5 text-sm text-white"
                            />
                          </div>
                          <textarea
                            rows={2}
                            value={role.summary}
                            onChange={(e) =>
                              setCareersDraft((prev) =>
                                prev.map((r) =>
                                  r.id === role.id ? { ...r, summary: e.target.value } : r
                                )
                              )
                            }
                            className="w-full rounded border border-white/12 bg-[#16181D] px-2.5 py-1.5 text-xs text-white"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
};
