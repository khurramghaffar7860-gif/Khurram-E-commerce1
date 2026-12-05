import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Database,
  Download,
  FolderKanban,
  LayoutDashboard,
  Loader2,
  LogOut,
  MessageSquare,
  Plus,
  Settings,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead.tsx';
import { SiteImage } from '../components/SiteImage.tsx';
import { toCallLink, toWhatsAppLink, useSite } from '../context/SiteContext.tsx';
import { PROJECT_CATEGORIES, SERVICE_CATEGORIES } from '../data/catalog.ts';
import type {
  ContactInquiry,
  InquiryStatus,
  ProjectItem,
  RegistrationStatus,
  SiteSettings,
  StudentRegistration,
  TestimonialItem,
  TrainingProgram,
} from '../types/site.ts';

type TabKey = 'overview' | 'students' | 'inquiries' | 'projects' | 'content' | 'settings';

interface DashboardPayload {
  stats: {
    totalInquiries: number;
    totalRegistrations: number;
    newRegistrations: number;
    confirmedStudents: number;
    enrolledStudents: number;
    totalProjects: number;
    courseCounts: Record<string, number>;
  };
  registrations: StudentRegistration[];
  inquiries: ContactInquiry[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  trainingPrograms: TrainingProgram[];
  serviceOverrides: Record<string, string>;
  settings: SiteSettings;
  supabaseStatus?: {
    configured: boolean;
    hasSecretKey: boolean;
    tablesReady: boolean;
    missingTables?: string[];
    projectUrl: string;
    lastError?: string;
  };
  schemaSql?: string;
}

function csvSafeCell(value: unknown): string {
  const str = String(value ?? '');
  const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function AdminPage() {
  const { adminToken, setAdminToken, refreshContent } = useSite();
  const [authMode, setAuthMode] = useState<'loading' | 'needs_claim' | 'env_configured' | 'claimed'>('loading');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmInput, setConfirmInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [loadingDash, setLoadingDash] = useState(false);
  const [statusNotice, setStatusNotice] = useState('');
  const [copiedSql, setCopiedSql] = useState(false);
  const [showSql, setShowSql] = useState(false);

  // Filters
  const [studentSearch, setStudentSearch] = useState('');
  const [studentCourseFilter, setStudentCourseFilter] = useState('All');
  const [studentCityFilter, setStudentCityFilter] = useState('All');
  const [studentEduFilter, setStudentEduFilter] = useState('All');
  const [studentDateFilter, setStudentDateFilter] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<StudentRegistration | null>(null);

  const [inqSearch, setInqSearch] = useState('');
  const [inqServiceFilter, setInqServiceFilter] = useState('All');
  const [selectedInquiry, setSelectedInquiry] = useState<ContactInquiry | null>(null);

  // Project Form State
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projTitle, setProjTitle] = useState('');
  const [projCategory, setProjCategory] = useState(PROJECT_CATEGORIES[1]);
  const [projPlatform, setProjPlatform] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projDetails, setProjDetails] = useState('');
  const [projImageUrl, setProjImageUrl] = useState('/src/assets/images/project_amazon_brand_1796460799154.jpg');
  const [projIsSample, setProjIsSample] = useState(true);
  const [uploadingImg, setUploadingImg] = useState(false);

  // Testimonial Form State
  const [testName, setTestName] = useState('');
  const [testRole, setTestRole] = useState('');
  const [testLocation, setTestLocation] = useState('');
  const [testType, setTestType] = useState<'student' | 'client'>('student');
  const [testProgram, setTestProgram] = useState('');
  const [testQuote, setTestQuote] = useState('');
  const [testImage, setTestImage] = useState('');

  // Training Form State
  const [trTitle, setTrTitle] = useState('');
  const [trCategory, setTrCategory] = useState('Amazon');
  const [trLevel, setTrLevel] = useState('Beginner to Intermediate');
  const [trDuration, setTrDuration] = useState('6 Weeks');
  const [trDesc, setTrDesc] = useState('');
  const [trSkills, setTrSkills] = useState('');

  // Service Override State
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICE_CATEGORIES[0].items[0].id);
  const [serviceSummaryEdit, setServiceSummaryEdit] = useState('');

  // Settings State
  const [settingsForm, setSettingsForm] = useState<SiteSettings | null>(null);

  const checkAuthStatus = useCallback(async () => {
    try {
      const headers: Record<string, string> = {};
      if (adminToken) headers.Authorization = `Bearer ${adminToken}`;
      const res = await fetch('/api/admin/auth-status', { headers });
      const data = (await res.json()) as {
        mode: 'needs_claim' | 'env_configured' | 'claimed';
        authenticated: boolean;
      };
      setAuthMode(data.mode);
      if (!data.authenticated && adminToken) {
        setAdminToken(null);
      }
    } catch {
      setAuthMode('claimed');
    }
  }, [adminToken, setAdminToken]);

  const loadDashboard = useCallback(async () => {
    if (!adminToken) return;
    setLoadingDash(true);
    try {
      const res = await fetch('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.status === 401) {
        setAdminToken(null);
        return;
      }
      const data = (await res.json()) as DashboardPayload;
      setDashboard(data);
      setSettingsForm(data.settings);
    } finally {
      setLoadingDash(false);
    }
  }, [adminToken, setAdminToken]);

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  useEffect(() => {
    if (adminToken) {
      loadDashboard();
    }
  }, [adminToken, loadDashboard]);

  const handleBootstrap = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passwordInput.length < 8) {
      setAuthError('Password must be at least 8 characters.');
      return;
    }
    if (passwordInput !== confirmInput) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/bootstrap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not initialize admin credentials.');
        return;
      }
      setAdminToken(data.token);
      setPasswordInput('');
      setConfirmInput('');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Invalid credentials.');
        return;
      }
      setAdminToken(data.token);
      setPasswordInput('');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAdminToken(null);
    setDashboard(null);
  };

  const handleImageFileUpload = async (
    file: File,
    onDone: (url: string) => void
  ) => {
    if (!adminToken) return;
    setUploadingImg(true);
    setStatusNotice('');
    try {
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          filename: file.name,
          mimeType: file.type,
          base64Data,
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setStatusNotice(data.error || 'Image upload failed.');
        return;
      }
      onDone(data.url);
      setStatusNotice('Image uploaded securely.');
    } catch {
      setStatusNotice('Could not read or upload image.');
    } finally {
      setUploadingImg(false);
    }
  };

  const updateRegistrationStatus = async (id: string, status: RegistrationStatus) => {
    if (!adminToken) return;
    await fetch(`/api/admin/registrations/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ status }),
    });
    await loadDashboard();
  };

  const deleteRegistration = async (id: string) => {
    if (!adminToken) return;
    await fetch(`/api/admin/registrations/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    setSelectedStudent(null);
    await loadDashboard();
  };

  const updateInquiryStatus = async (id: string, status: InquiryStatus) => {
    if (!adminToken) return;
    await fetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ status }),
    });
    await loadDashboard();
  };

  const deleteInquiry = async (id: string) => {
    if (!adminToken) return;
    await fetch(`/api/admin/inquiries/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    setSelectedInquiry(null);
    await loadDashboard();
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    const endpoint = editingProjectId
      ? `/api/admin/projects/${editingProjectId}`
      : '/api/admin/projects';
    const method = editingProjectId ? 'PUT' : 'POST';

    const res = await fetch(endpoint, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        title: projTitle,
        category: projCategory,
        platform: projPlatform,
        description: projDesc,
        details: projDetails || projDesc,
        imageUrl: projImageUrl,
        isSample: projIsSample,
        scope: ['Market Research', 'Storefront & Brand Setup', 'Launch Execution'],
      }),
    });

    if (res.ok) {
      setEditingProjectId(null);
      setProjTitle('');
      setProjPlatform('');
      setProjDesc('');
      setProjDetails('');
      setStatusNotice('Project saved successfully.');
      await loadDashboard();
      await refreshContent();
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!adminToken) return;
    await fetch(`/api/admin/projects/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    await loadDashboard();
    await refreshContent();
  };

  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    const res = await fetch('/api/admin/testimonials', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        name: testName,
        role: testRole,
        location: testLocation,
        type: testType,
        programOrService: testProgram,
        quote: testQuote,
        imageUrl: testImage,
        isPlaceholder: false,
      }),
    });
    if (res.ok) {
      setTestName('');
      setTestRole('');
      setTestLocation('');
      setTestProgram('');
      setTestQuote('');
      setTestImage('');
      setStatusNotice('Testimonial published.');
      await loadDashboard();
      await refreshContent();
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!adminToken) return;
    await fetch(`/api/admin/testimonials/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    await loadDashboard();
    await refreshContent();
  };

  const handleAddTraining = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    const res = await fetch('/api/admin/training-programs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        title: trTitle,
        category: trCategory,
        level: trLevel,
        duration: trDuration,
        description: trDesc,
        skills: trSkills.split(',').map((s) => s.trim()).filter(Boolean),
      }),
    });
    if (res.ok) {
      setTrTitle('');
      setTrDesc('');
      setTrSkills('');
      setStatusNotice('Training program added.');
      await loadDashboard();
      await refreshContent();
    }
  };

  const handleDeleteTraining = async (id: string) => {
    if (!adminToken) return;
    await fetch(`/api/admin/training-programs/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    await loadDashboard();
    await refreshContent();
  };

  const handleSaveServiceOverride = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken || !serviceSummaryEdit.trim()) return;
    await fetch(`/api/admin/services/${selectedServiceId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ summary: serviceSummaryEdit.trim() }),
    });
    setStatusNotice('Service description updated.');
    await loadDashboard();
    await refreshContent();
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken || !settingsForm) return;
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify(settingsForm),
    });
    if (res.ok) {
      setStatusNotice('Site settings updated.');
      await loadDashboard();
      await refreshContent();
    }
  };

  const filteredStudents = useMemo(() => {
    if (!dashboard) return [];
    return dashboard.registrations.filter((r) => {
      const q = studentSearch.toLowerCase();
      const matchSearch =
        !q ||
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.registrationNumber.toLowerCase().includes(q) ||
        r.phoneNumber.includes(q);
      const matchCourse =
        studentCourseFilter === 'All' || r.interestedCourses.includes(studentCourseFilter);
      const matchCity =
        studentCityFilter === 'All' || r.city.toLowerCase() === studentCityFilter.toLowerCase();
      const matchEdu =
        studentEduFilter === 'All' || r.highestEducation === studentEduFilter;
      const matchDate = !studentDateFilter || r.createdAt.startsWith(studentDateFilter);
      return matchSearch && matchCourse && matchCity && matchEdu && matchDate;
    });
  }, [
    dashboard,
    studentSearch,
    studentCourseFilter,
    studentCityFilter,
    studentEduFilter,
    studentDateFilter,
  ]);

  const filteredInquiries = useMemo(() => {
    if (!dashboard) return [];
    return dashboard.inquiries.filter((i) => {
      const q = inqSearch.toLowerCase();
      const matchSearch =
        !q ||
        i.fullName.toLowerCase().includes(q) ||
        i.email.toLowerCase().includes(q) ||
        i.inquiryNumber.toLowerCase().includes(q);
      const matchSvc = inqServiceFilter === 'All' || i.requiredService === inqServiceFilter;
      return matchSearch && matchSvc;
    });
  }, [dashboard, inqSearch, inqServiceFilter]);

  const exportStudentsCsv = () => {
    const headers = [
      'Registration ID',
      'Full Name',
      'Father Name',
      'Email',
      'Phone',
      'WhatsApp',
      'City',
      'Country',
      'Education',
      'Occupation',
      'Courses',
      'Mode',
      'Schedule',
      'Status',
      'Registered At',
    ];
    const rows = filteredStudents.map((r) =>
      [
        r.registrationNumber,
        r.fullName,
        r.fatherName,
        r.email,
        r.phoneNumber,
        r.whatsappNumber,
        r.city,
        r.country,
        r.highestEducation,
        r.currentOccupation,
        r.interestedCourses.join('; '),
        r.preferredMode,
        r.preferredSchedule,
        r.status,
        r.createdAt,
      ]
        .map(csvSafeCell)
        .join(',')
    );
    const csv = '\uFEFF' + [headers.map(csvSafeCell).join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `student-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!adminToken) {
    return (
      <div className="bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 min-h-[75vh] flex items-center justify-center">
        <SeoHead
          title="Administrator Sign In | Khurram Mirza E-Commerce & Digital Solutions"
          description="Protected administrator portal."
        />
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-navy-950 text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-navy-950">
                {authMode === 'needs_claim' ? 'First-Run Admin Setup' : 'Administrator Portal'}
              </h1>
              <p className="text-xs text-slate-500">
                {authMode === 'needs_claim'
                  ? 'Set your server-hashed admin password to lock and activate the dashboard.'
                  : 'Sign in with your administrator passcode.'}
              </p>
            </div>
          </div>

          {authError && (
            <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
              {authError}
            </div>
          )}

          {authMode === 'loading' ? (
            <div className="py-6 flex justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-blue-700" />
            </div>
          ) : authMode === 'needs_claim' ? (
            <form onSubmit={handleBootstrap} className="space-y-4">
              <div>
                <label htmlFor="boot-pass" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Create Admin Password (min 8 characters)
                </label>
                <input
                  id="boot-pass"
                  type="password"
                  required
                  minLength={8}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>
              <div>
                <label htmlFor="boot-confirm" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Confirm Admin Password
                </label>
                <input
                  id="boot-confirm"
                  type="password"
                  required
                  minLength={8}
                  value={confirmInput}
                  onChange={(e) => setConfirmInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>
              <button
                type="submit"
                disabled={authBusy}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-navy-950 hover:bg-navy-800 rounded-lg transition-colors"
              >
                {authBusy ? 'Claiming Admin Access...' : 'Claim & Enter Dashboard'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="admin-pass" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Administrator Passcode
                </label>
                <input
                  id="admin-pass"
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>
              <button
                type="submit"
                disabled={authBusy}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
              >
                {authBusy ? 'Verifying...' : 'Sign In'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  const allServicesFlat = SERVICE_CATEGORIES.flatMap((c) => c.items);
  const uniqueCities = Array.from(new Set((dashboard?.registrations || []).map((r) => r.city).filter(Boolean)));
  const uniqueCourses = Array.from(
    new Set((dashboard?.registrations || []).flatMap((r) => r.interestedCourses))
  );
  const uniqueInqServices = Array.from(
    new Set((dashboard?.inquiries || []).map((i) => i.requiredService).filter(Boolean))
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      <SeoHead
        title="Admin Dashboard | Khurram Mirza E-Commerce & Digital Solutions"
        description="Manage student registrations, client inquiries, projects, testimonials, and settings."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 shrink-0 bg-white border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="px-3 py-2 border-b border-slate-100 mb-2">
              <p className="font-display text-sm font-bold text-navy-950">Admin Workspace</p>
              <p className="text-xs text-slate-500">Authenticated Session</p>
            </div>
            {[
              { key: 'overview', label: 'Overview', icon: LayoutDashboard },
              { key: 'students', label: 'Student Registrations', icon: Users },
              { key: 'inquiries', label: 'Client Inquiries', icon: MessageSquare },
              { key: 'projects', label: 'Projects Portfolio', icon: FolderKanban },
              { key: 'content', label: 'Courses & Stories', icon: BookOpen },
              { key: 'settings', label: 'Site Settings', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key as TabKey)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === item.key
                      ? 'bg-navy-950 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-700 hover:bg-red-50 transition-colors mt-4"
            >
              <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </aside>

          {/* Main Viewport */}
          <main className="flex-1 min-w-0 w-full space-y-6">
            {statusNotice && (
              <div className="bg-blue-50 border border-blue-200 text-blue-900 px-4 py-3 rounded-lg text-xs font-medium flex items-center justify-between">
                <span>{statusNotice}</span>
                <button type="button" onClick={() => setStatusNotice('')} aria-label="Dismiss">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {loadingDash && !dashboard ? (
              <div className="bg-white border border-slate-200 rounded-xl p-12 flex justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-blue-700" />
              </div>
            ) : (
              dashboard && (
                <>
                  {/* OVERVIEW */}
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {[
                          { label: 'Total Website Inquiries', val: dashboard.stats.totalInquiries },
                          { label: 'Total Student Registrations', val: dashboard.stats.totalRegistrations },
                          { label: 'New Registrations', val: dashboard.stats.newRegistrations },
                          { label: 'Confirmed Students', val: dashboard.stats.confirmedStudents },
                          { label: 'Enrolled Students', val: dashboard.stats.enrolledStudents },
                          { label: 'Total Projects', val: dashboard.stats.totalProjects },
                        ].map((kpi) => (
                          <div
                            key={kpi.label}
                            className="bg-white border border-slate-200 rounded-xl p-5"
                          >
                            <p className="text-xs text-slate-500">{kpi.label}</p>
                            <p className="font-display text-2xl font-bold text-navy-950 tabular-nums mt-1">
                              {kpi.val}
                            </p>
                          </div>
                        ))}
                      </div>

                      {dashboard.supabaseStatus && (
                        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-start gap-2.5">
                              <Database className="w-5 h-5 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                              <div>
                                <h2 className="font-display text-base font-bold text-navy-950">
                                  Supabase Database Setup & Status
                                </h2>
                                <p className="text-xs text-slate-600 mt-0.5">
                                  {dashboard.supabaseStatus.tablesReady
                                    ? 'Connected: Student registrations, contact inquiries, and newsletter signups are saving to Supabase.'
                                    : dashboard.supabaseStatus.configured
                                      ? 'Environment keys detected — run the SQL schema in Supabase SQL Editor to create the required form tables.'
                                      : 'Add SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, and SUPABASE_SECRET_KEY in AI Studio Secrets, then run the SQL schema below.'}
                                </p>
                              </div>
                            </div>
                            {dashboard.schemaSql && !dashboard.supabaseStatus.tablesReady && (
                              <div className="flex flex-wrap items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => setShowSql((prev) => !prev)}
                                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-navy-950 bg-slate-100 hover:bg-slate-200 rounded-lg"
                                >
                                  {showSql ? (
                                    <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                                  ) : (
                                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                                  )}
                                  <span>{showSql ? 'Hide SQL' : 'View SQL'}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    navigator.clipboard.writeText(dashboard.schemaSql || '');
                                    setCopiedSql(true);
                                    setTimeout(() => setCopiedSql(false), 2500);
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                                >
                                  {copiedSql ? (
                                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                  )}
                                  <span>{copiedSql ? 'Copied SQL Schema' : 'Copy Supabase SQL Schema'}</span>
                                </button>
                              </div>
                            )}
                          </div>

                          {!dashboard.supabaseStatus.tablesReady && (
                            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-xs text-slate-700">
                              <p className="font-semibold text-navy-950">
                                Required setup (publishable keys cannot create SQL tables remotely):
                              </p>
                              <ul className="list-disc pl-4 space-y-1">
                                <li>
                                  In AI Studio Secrets, set <code className="font-mono text-navy-950">SUPABASE_URL</code>,{' '}
                                  <code className="font-mono text-navy-950">SUPABASE_PUBLISHABLE_KEY</code>, and{' '}
                                  <code className="font-mono text-navy-950">SUPABASE_SECRET_KEY</code> (optional for admin reads/updates).
                                </li>
                                <li>
                                  Open your Supabase Dashboard SQL Editor, paste the SQL schema, and click Run.
                                </li>
                              </ul>
                              {dashboard.supabaseStatus.missingTables &&
                                dashboard.supabaseStatus.missingTables.length > 0 && (
                                  <p className="text-amber-800 font-medium">
                                    Missing tables: {dashboard.supabaseStatus.missingTables.join(', ')}
                                  </p>
                                )}
                              {dashboard.supabaseStatus.lastError && (
                                <p className="text-slate-500 font-mono break-all">
                                  Detail: {dashboard.supabaseStatus.lastError}
                                </p>
                              )}
                            </div>
                          )}

                          {showSql && dashboard.schemaSql && (
                            <pre className="bg-navy-950 text-slate-100 text-[11px] leading-relaxed font-mono p-4 rounded-lg overflow-x-auto max-h-80 overflow-y-auto border border-navy-800">
                              {dashboard.schemaSql}
                            </pre>
                          )}
                        </div>
                      )}

                      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                        <h2 className="font-display text-lg font-bold text-navy-950">
                          Course-Wise Registration Statistics
                        </h2>
                        {Object.keys(dashboard.stats.courseCounts).length === 0 ? (
                          <p className="text-sm text-slate-500">
                            No student registrations submitted yet. Registrations from /register will
                            appear here automatically.
                          </p>
                        ) : (
                          <div className="space-y-3">
                            {Object.entries(dashboard.stats.courseCounts)
                              .sort((a, b) => b[1] - a[1])
                              .map(([course, count]) => (
                                <div key={course} className="flex items-center justify-between text-sm">
                                  <span className="text-slate-700 font-medium">{course}</span>
                                  <span className="font-mono font-bold text-blue-700 tabular-nums">
                                    {count}
                                  </span>
                                </div>
                              ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* STUDENTS */}
                  {activeTab === 'students' && (
                    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <h2 className="font-display text-xl font-bold text-navy-950">
                          Student Registrations ({filteredStudents.length})
                        </h2>
                        <button
                          type="button"
                          onClick={exportStudentsCsv}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-navy-950 hover:bg-navy-800 rounded-lg transition-colors"
                        >
                          <Download className="w-4 h-4" aria-hidden="true" />
                          <span>Export CSV (Excel)</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                        <input
                          type="search"
                          placeholder="Search name, email, ID..."
                          value={studentSearch}
                          onChange={(e) => setStudentSearch(e.target.value)}
                          className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                        <select
                          value={studentCourseFilter}
                          onChange={(e) => setStudentCourseFilter(e.target.value)}
                          className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                        >
                          <option value="All">All Courses</option>
                          {uniqueCourses.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                        <select
                          value={studentCityFilter}
                          onChange={(e) => setStudentCityFilter(e.target.value)}
                          className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                        >
                          <option value="All">All Cities</option>
                          {uniqueCities.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                        <select
                          value={studentEduFilter}
                          onChange={(e) => setStudentEduFilter(e.target.value)}
                          className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                        >
                          <option value="All">All Education</option>
                          {['Matric', 'Intermediate', "Bachelor's", "Master's", 'MPhil', 'PhD', 'Other'].map((ed) => (
                            <option key={ed} value={ed}>{ed}</option>
                          ))}
                        </select>
                        <input
                          type="date"
                          value={studentDateFilter}
                          onChange={(e) => setStudentDateFilter(e.target.value)}
                          className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                      </div>

                      {filteredStudents.length === 0 ? (
                        <p className="text-sm text-slate-500 py-8 text-center">
                          No matching student registrations found.
                        </p>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs border-collapse">
                            <thead>
                              <tr className="border-b border-slate-200 text-slate-500">
                                <th className="py-2.5 pr-4 font-semibold">Reg ID</th>
                                <th className="py-2.5 pr-4 font-semibold">Student</th>
                                <th className="py-2.5 pr-4 font-semibold">Course(s)</th>
                                <th className="py-2.5 pr-4 font-semibold">City</th>
                                <th className="py-2.5 pr-4 font-semibold">Status</th>
                                <th className="py-2.5 font-semibold text-right">Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {filteredStudents.map((reg) => (
                                <tr key={reg.id} className="hover:bg-slate-50">
                                  <td className="py-3 pr-4 font-mono text-blue-700 tabular-nums whitespace-nowrap">
                                    {reg.registrationNumber}
                                  </td>
                                  <td className="py-3 pr-4">
                                    <p className="font-semibold text-navy-950">{reg.fullName}</p>
                                    <p className="text-slate-500">{reg.email}</p>
                                  </td>
                                  <td className="py-3 pr-4 max-w-[200px] truncate">
                                    {reg.interestedCourses.join(', ')}
                                  </td>
                                  <td className="py-3 pr-4 whitespace-nowrap">{reg.city}</td>
                                  <td className="py-3 pr-4">
                                    <select
                                      value={reg.status}
                                      onChange={(e) =>
                                        updateRegistrationStatus(
                                          reg.id,
                                          e.target.value as RegistrationStatus
                                        )
                                      }
                                      className="px-2 py-1 text-xs border border-slate-300 rounded bg-white"
                                    >
                                      {['New', 'Contacted', 'Confirmed', 'Enrolled', 'Rejected'].map((st) => (
                                        <option key={st} value={st}>{st}</option>
                                      ))}
                                    </select>
                                  </td>
                                  <td className="py-3 text-right whitespace-nowrap space-x-2.5">
                                    {reg.whatsappNumber && (
                                      <a
                                        href={toWhatsAppLink(
                                          reg.whatsappNumber,
                                          `Hello ${reg.fullName}, regarding your training registration (${reg.registrationNumber}) for ${reg.interestedCourses.join(', ')}.`
                                        )}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-emerald-700 font-semibold hover:underline"
                                      >
                                        WhatsApp
                                      </a>
                                    )}
                                    {(reg.phoneNumber || reg.whatsappNumber) && (
                                      <a
                                        href={toCallLink(reg.phoneNumber || reg.whatsappNumber)}
                                        className="text-navy-900 font-semibold hover:underline"
                                      >
                                        Call
                                      </a>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => setSelectedStudent(reg)}
                                      className="text-blue-700 font-semibold hover:underline"
                                    >
                                      View
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => deleteRegistration(reg.id)}
                                      className="text-red-600 hover:text-red-700"
                                      aria-label={`Delete ${reg.fullName}`}
                                    >
                                      <Trash2 className="w-3.5 h-3.5 inline" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}

                  {/* INQUIRIES */}
                  {activeTab === 'inquiries' && (
                    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <h2 className="font-display text-xl font-bold text-navy-950">
                          Client Inquiries ({filteredInquiries.length})
                        </h2>
                        <div className="flex flex-wrap gap-3">
                          <input
                            type="search"
                            placeholder="Search client name..."
                            value={inqSearch}
                            onChange={(e) => setInqSearch(e.target.value)}
                            className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
                          />
                          <select
                            value={inqServiceFilter}
                            onChange={(e) => setInqServiceFilter(e.target.value)}
                            className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                          >
                            <option value="All">All Services</option>
                            {uniqueInqServices.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {filteredInquiries.length === 0 ? (
                        <p className="text-sm text-slate-500 py-8 text-center">
                          No client inquiries submitted yet.
                        </p>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs border-collapse">
                            <thead>
                              <tr className="border-b border-slate-200 text-slate-500">
                                <th className="py-2.5 pr-4 font-semibold">Ref</th>
                                <th className="py-2.5 pr-4 font-semibold">Client</th>
                                <th className="py-2.5 pr-4 font-semibold">Service</th>
                                <th className="py-2.5 pr-4 font-semibold">Country</th>
                                <th className="py-2.5 pr-4 font-semibold">Status</th>
                                <th className="py-2.5 font-semibold text-right">Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {filteredInquiries.map((inq) => {
                                const waDigits = inq.whatsappNumber.replace(/\D/g, '');
                                return (
                                  <tr key={inq.id} className="hover:bg-slate-50">
                                    <td className="py-3 pr-4 font-mono text-blue-700 tabular-nums whitespace-nowrap">
                                      {inq.inquiryNumber}
                                    </td>
                                    <td className="py-3 pr-4">
                                      <p className="font-semibold text-navy-950">{inq.fullName}</p>
                                      <p className="text-slate-500">{inq.email}</p>
                                    </td>
                                    <td className="py-3 pr-4">{inq.requiredService}</td>
                                    <td className="py-3 pr-4">{inq.country}</td>
                                    <td className="py-3 pr-4">
                                      <select
                                        value={inq.status}
                                        onChange={(e) =>
                                          updateInquiryStatus(inq.id, e.target.value as InquiryStatus)
                                        }
                                        className="px-2 py-1 text-xs border border-slate-300 rounded bg-white"
                                      >
                                        {['New', 'In Review', 'Proposal Sent', 'Closed'].map((st) => (
                                          <option key={st} value={st}>{st}</option>
                                        ))}
                                      </select>
                                    </td>
                                    <td className="py-3 text-right whitespace-nowrap space-x-3">
                                      {waDigits && (
                                        <>
                                          <a
                                            href={toWhatsAppLink(
                                              inq.whatsappNumber,
                                              `Hello ${inq.fullName}, regarding your inquiry (${inq.inquiryNumber}) for ${inq.requiredService}...`
                                            )}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-emerald-700 font-semibold hover:underline"
                                          >
                                            WhatsApp
                                          </a>
                                          <a
                                            href={toCallLink(inq.whatsappNumber)}
                                            className="text-navy-900 font-semibold hover:underline"
                                          >
                                            Call
                                          </a>
                                        </>
                                      )}
                                      <button
                                        type="button"
                                        onClick={() => setSelectedInquiry(inq)}
                                        className="text-blue-700 font-semibold hover:underline"
                                      >
                                        Details
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => deleteInquiry(inq.id)}
                                        className="text-red-600"
                                        aria-label={`Delete ${inq.fullName}`}
                                      >
                                        <Trash2 className="w-3.5 h-3.5 inline" />
                                      </button>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}

                  {/* PROJECTS MANAGER */}
                  {activeTab === 'projects' && (
                    <div className="space-y-6">
                      <form
                        onSubmit={handleSaveProject}
                        className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
                      >
                        <h2 className="font-display text-lg font-bold text-navy-950">
                          {editingProjectId ? 'Edit Project' : 'Add New Project'}
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <input
                            type="text"
                            required
                            placeholder="Project Title"
                            value={projTitle}
                            onChange={(e) => setProjTitle(e.target.value)}
                            className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                          <select
                            value={projCategory}
                            onChange={(e) => setProjCategory(e.target.value)}
                            className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                          >
                            {PROJECT_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                          <input
                            type="text"
                            required
                            placeholder="Platform (e.g., Amazon UK, Shopify)"
                            value={projPlatform}
                            onChange={(e) => setProjPlatform(e.target.value)}
                            className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                          <div className="flex items-center gap-2">
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleImageFileUpload(file, setProjImageUrl);
                              }}
                              className="text-xs text-slate-600"
                            />
                            {uploadingImg && <Loader2 className="w-4 h-4 animate-spin text-blue-700" />}
                          </div>
                          <textarea
                            required
                            rows={2}
                            placeholder="Short description"
                            value={projDesc}
                            onChange={(e) => setProjDesc(e.target.value)}
                            className="sm:col-span-2 px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                          <textarea
                            rows={2}
                            placeholder="Detailed project notes"
                            value={projDetails}
                            onChange={(e) => setProjDetails(e.target.value)}
                            className="sm:col-span-2 px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                        <label className="flex items-center gap-2 text-xs text-slate-700">
                          <input
                            type="checkbox"
                            checked={projIsSample}
                            onChange={(e) => setProjIsSample(e.target.checked)}
                          />
                          <span>Mark as Sample Showcase</span>
                        </label>
                        <div className="flex items-center gap-3">
                          <button
                            type="submit"
                            className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                          >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                            <span>{editingProjectId ? 'Update Project' : 'Add Project'}</span>
                          </button>
                          {editingProjectId && (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProjectId(null);
                                setProjTitle('');
                                setProjPlatform('');
                                setProjDesc('');
                                setProjDetails('');
                              }}
                              className="px-4 py-2 text-xs font-medium text-slate-600 border border-slate-300 rounded-lg"
                            >
                              Cancel Edit
                            </button>
                          )}
                        </div>
                      </form>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {dashboard.projects.map((p) => (
                          <div
                            key={p.id}
                            className="bg-white border border-slate-200 rounded-xl p-4 flex gap-4 items-start"
                          >
                            <SiteImage
                              src={p.imageUrl}
                              alt={p.title}
                              className="w-20 h-20 rounded-lg object-cover shrink-0"
                            />
                            <div className="flex-1 min-w-0 space-y-1">
                              <p className="text-xs text-blue-700 font-semibold">
                                {p.category} · {p.platform}
                              </p>
                              <h3 className="font-display text-sm font-bold text-navy-950 truncate">
                                {p.title}
                              </h3>
                              <div className="flex items-center gap-3 pt-1 text-xs">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingProjectId(p.id);
                                    setProjTitle(p.title);
                                    setProjCategory(p.category);
                                    setProjPlatform(p.platform);
                                    setProjDesc(p.description);
                                    setProjDetails(p.details);
                                    setProjImageUrl(p.imageUrl);
                                    setProjIsSample(p.isSample);
                                  }}
                                  className="text-blue-700 font-semibold hover:underline"
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteProject(p.id)}
                                  className="text-red-600 font-semibold hover:underline"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* COURSES, STORIES & SERVICE DESCRIPTIONS */}
                  {activeTab === 'content' && (
                    <div className="space-y-6">
                      {/* Student Stories / Testimonials */}
                      <form
                        onSubmit={handleAddTestimonial}
                        className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
                      >
                        <h2 className="font-display text-lg font-bold text-navy-950">
                          Add Student Success Story or Client Testimonial
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <input
                            type="text"
                            required
                            placeholder="Full Name"
                            value={testName}
                            onChange={(e) => setTestName(e.target.value)}
                            className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                          <input
                            type="text"
                            required
                            placeholder="Role / Designation"
                            value={testRole}
                            onChange={(e) => setTestRole(e.target.value)}
                            className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                          <input
                            type="text"
                            placeholder="City / Country"
                            value={testLocation}
                            onChange={(e) => setTestLocation(e.target.value)}
                            className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                          <select
                            value={testType}
                            onChange={(e) => setTestType(e.target.value as 'student' | 'client')}
                            className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                          >
                            <option value="student">Student Story</option>
                            <option value="client">Client Testimonial</option>
                          </select>
                          <input
                            type="text"
                            placeholder="Course or Service Name"
                            value={testProgram}
                            onChange={(e) => setTestProgram(e.target.value)}
                            className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleImageFileUpload(file, setTestImage);
                            }}
                            className="text-xs text-slate-600 self-center"
                          />
                          <textarea
                            required
                            rows={2}
                            placeholder="Authentic feedback or student story"
                            value={testQuote}
                            onChange={(e) => setTestQuote(e.target.value)}
                            className="sm:col-span-2 px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                        <button
                          type="submit"
                          className="px-5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                        >
                          Publish Story
                        </button>
                        <div className="pt-4 border-t border-slate-100 space-y-2">
                          {dashboard.testimonials.map((t) => (
                            <div
                              key={t.id}
                              className="flex items-center justify-between gap-4 text-xs py-2 border-b border-slate-100"
                            >
                              <div>
                                <span className="font-semibold text-navy-950">{t.name}</span> ·{' '}
                                <span className="text-slate-500">{t.type}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleDeleteTestimonial(t.id)}
                                className="text-red-600 hover:underline"
                              >
                                Remove
                              </button>
                            </div>
                          ))}
                        </div>
                      </form>

                      {/* Add Training Program */}
                      <form
                        onSubmit={handleAddTraining}
                        className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
                      >
                        <h2 className="font-display text-lg font-bold text-navy-950">
                          Manage Training Programs ({dashboard.trainingPrograms.length})
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <input
                            type="text"
                            required
                            placeholder="Course Title"
                            value={trTitle}
                            onChange={(e) => setTrTitle(e.target.value)}
                            className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                          <input
                            type="text"
                            placeholder="Category (e.g., Amazon, Shopify)"
                            value={trCategory}
                            onChange={(e) => setTrCategory(e.target.value)}
                            className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                          <input
                            type="text"
                            placeholder="Level (e.g., Beginner)"
                            value={trLevel}
                            onChange={(e) => setTrLevel(e.target.value)}
                            className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                          <input
                            type="text"
                            placeholder="Duration (e.g., 6 Weeks)"
                            value={trDuration}
                            onChange={(e) => setTrDuration(e.target.value)}
                            className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                          <textarea
                            required
                            rows={2}
                            placeholder="Course description"
                            value={trDesc}
                            onChange={(e) => setTrDesc(e.target.value)}
                            className="sm:col-span-2 px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                          <input
                            type="text"
                            placeholder="Comma-separated skills learned"
                            value={trSkills}
                            onChange={(e) => setTrSkills(e.target.value)}
                            className="sm:col-span-2 px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                        <button
                          type="submit"
                          className="px-5 py-2 text-xs font-semibold text-white bg-navy-950 hover:bg-navy-800 rounded-lg"
                        >
                          Add Training Course
                        </button>
                        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {dashboard.trainingPrograms.map((tr) => (
                            <div
                              key={tr.id}
                              className="flex items-center justify-between text-xs p-2.5 bg-slate-50 rounded-lg"
                            >
                              <span className="font-medium text-navy-950 truncate">{tr.title}</span>
                              <button
                                type="button"
                                onClick={() => handleDeleteTraining(tr.id)}
                                className="text-red-600 ml-2 shrink-0"
                              >
                                Delete
                              </button>
                            </div>
                          ))}
                        </div>
                      </form>

                      {/* Edit Service Descriptions */}
                      <form
                        onSubmit={handleSaveServiceOverride}
                        className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
                      >
                        <h2 className="font-display text-lg font-bold text-navy-950">
                          Edit Service Descriptions
                        </h2>
                        <select
                          value={selectedServiceId}
                          onChange={(e) => {
                            const id = e.target.value;
                            setSelectedServiceId(id);
                            const found = allServicesFlat.find((s) => s.id === id);
                            setServiceSummaryEdit(
                              dashboard.serviceOverrides[id] || found?.summary || ''
                            );
                          }}
                          className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                        >
                          {allServicesFlat.map((svc) => (
                            <option key={svc.id} value={svc.id}>{svc.title}</option>
                          ))}
                        </select>
                        <textarea
                          rows={3}
                          placeholder="Enter updated service summary..."
                          value={serviceSummaryEdit}
                          onChange={(e) => setServiceSummaryEdit(e.target.value)}
                          className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                        />
                        <button
                          type="submit"
                          className="px-5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                        >
                          Save Service Description
                        </button>
                      </form>
                    </div>
                  )}

                  {/* SITE SETTINGS */}
                  {activeTab === 'settings' && settingsForm && (
                    <form
                      onSubmit={handleSaveSettings}
                      className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
                    >
                      <h2 className="font-display text-xl font-bold text-navy-950">
                        Contact, WhatsApp &amp; Social Media Settings
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            WhatsApp &amp; Call Number (e.g. 923075876255 or 00923075876255)
                          </label>
                          <input
                            type="text"
                            value={settingsForm.whatsappNumber}
                            onChange={(e) =>
                              setSettingsForm((p) =>
                                p ? { ...p, whatsappNumber: e.target.value } : p
                              )
                            }
                            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Business Email
                          </label>
                          <input
                            type="email"
                            value={settingsForm.businessEmail}
                            onChange={(e) =>
                              setSettingsForm((p) =>
                                p ? { ...p, businessEmail: e.target.value } : p
                              )
                            }
                            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Office Location / Markets Served Text
                          </label>
                          <input
                            type="text"
                            value={settingsForm.officeLocation}
                            onChange={(e) =>
                              setSettingsForm((p) =>
                                p ? { ...p, officeLocation: e.target.value } : p
                              )
                            }
                            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                        {(['linkedin', 'facebook', 'instagram', 'youtube'] as const).map((net) => (
                          <div key={net}>
                            <label className="block text-xs font-semibold text-slate-700 mb-1 capitalize">
                              {net} URL
                            </label>
                            <input
                              type="url"
                              value={settingsForm.socialLinks[net]}
                              onChange={(e) =>
                                setSettingsForm((p) =>
                                  p
                                    ? {
                                        ...p,
                                        socialLinks: { ...p.socialLinks, [net]: e.target.value },
                                      }
                                    : p
                                )
                              }
                              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                            />
                          </div>
                        ))}
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Google Analytics Measurement ID (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="G-XXXXXXXXXX"
                            value={settingsForm.analyticsId}
                            onChange={(e) =>
                              setSettingsForm((p) =>
                                p ? { ...p, analyticsId: e.target.value } : p
                              )
                            }
                            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Search Console Verification Code (Optional)
                          </label>
                          <input
                            type="text"
                            value={settingsForm.searchConsoleCode}
                            onChange={(e) =>
                              setSettingsForm((p) =>
                                p ? { ...p, searchConsoleCode: e.target.value } : p
                              )
                            }
                            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                      >
                        Save Site Settings
                      </button>
                    </form>
                  )}
                </>
              )
            )}
          </main>
        </div>
      </div>

      {/* Student Details Modal */}
      {selectedStudent && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-xs text-blue-700">{selectedStudent.registrationNumber}</p>
                <h3 className="font-display text-xl font-bold text-navy-950">
                  {selectedStudent.fullName}
                </h3>
              </div>
              <button type="button" onClick={() => setSelectedStudent(null)}>
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div><dt className="text-slate-500">Father Name</dt><dd className="font-medium">{selectedStudent.fatherName}</dd></div>
              <div><dt className="text-slate-500">Email</dt><dd className="font-medium">{selectedStudent.email}</dd></div>
              <div><dt className="text-slate-500">Phone / WhatsApp</dt><dd className="font-medium">{selectedStudent.phoneNumber} / {selectedStudent.whatsappNumber}</dd></div>
              <div><dt className="text-slate-500">City &amp; Country</dt><dd className="font-medium">{selectedStudent.city}, {selectedStudent.country}</dd></div>
              <div className="sm:col-span-2"><dt className="text-slate-500">Address</dt><dd className="font-medium">{selectedStudent.residentialAddress}</dd></div>
              <div><dt className="text-slate-500">Education</dt><dd className="font-medium">{selectedStudent.highestEducation} ({selectedStudent.educationField || 'N/A'})</dd></div>
              <div><dt className="text-slate-500">Institution</dt><dd className="font-medium">{selectedStudent.institutionName || 'N/A'}</dd></div>
              <div><dt className="text-slate-500">Occupation</dt><dd className="font-medium">{selectedStudent.currentOccupation}</dd></div>
              <div><dt className="text-slate-500">Mode &amp; Schedule</dt><dd className="font-medium">{selectedStudent.preferredMode} · {selectedStudent.preferredSchedule}</dd></div>
              <div className="sm:col-span-2"><dt className="text-slate-500">Courses</dt><dd className="font-medium">{selectedStudent.interestedCourses.join(', ')}</dd></div>
              <div className="sm:col-span-2"><dt className="text-slate-500">Objective</dt><dd className="font-medium">{selectedStudent.mainObjective}</dd></div>
              <div className="sm:col-span-2"><dt className="text-slate-500">Why Learn E-Commerce</dt><dd className="text-slate-700 leading-relaxed">{selectedStudent.whyLearnEcommerce}</dd></div>
            </dl>
          </div>
        </div>
      )}

      {/* Inquiry Details Modal */}
      {selectedInquiry && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-xs text-blue-700">{selectedInquiry.inquiryNumber}</p>
                <h3 className="font-display text-xl font-bold text-navy-950">
                  {selectedInquiry.fullName}
                </h3>
              </div>
              <button type="button" onClick={() => setSelectedInquiry(null)}>
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <dl className="space-y-2 text-xs">
              <div><dt className="text-slate-500">Service</dt><dd className="font-semibold text-navy-950">{selectedInquiry.requiredService}</dd></div>
              <div><dt className="text-slate-500">Email &amp; WhatsApp</dt><dd>{selectedInquiry.email} · {selectedInquiry.whatsappNumber}</dd></div>
              <div><dt className="text-slate-500">Country &amp; Company</dt><dd>{selectedInquiry.country} · {selectedInquiry.companyName || 'Individual'}</dd></div>
              <div><dt className="text-slate-500">Budget</dt><dd>{selectedInquiry.estimatedBudget || 'Not specified'}</dd></div>
              <div><dt className="text-slate-500">Project Details</dt><dd className="text-slate-700 leading-relaxed whitespace-pre-wrap">{selectedInquiry.projectDetails}</dd></div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
