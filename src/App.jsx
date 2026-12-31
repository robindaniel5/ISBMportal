import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  FilePlus2,
  Calendar,
  Award,
  GraduationCap,
  Briefcase,
  ExternalLink,
  Search,
  Bell,
  RefreshCw,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  Send,
  X,
  UserCheck,
  Building2,
  Menu,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  ShieldCheck,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';

// Provided ISB&M logo URL with automatic SVG crest fallback
const ISBM_LOGO_URL =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzD-9RSqtD1djGvstZ0goiBWqiBg-awgKVKiB_yfkk2hQU-KUbqcJAU-o&s=10';

const IsbmLogo = ({ size = 44 }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 rounded-full border border-[#00857C]/25 bg-white"
        aria-label="ISB&M Logo"
      >
        <circle cx="32" cy="32" r="30" fill="#FFFFFF" stroke="#00857C" strokeWidth="2.5" />
        <path
          d="M16 24C21 21 27 22 32 26C37 22 43 21 48 24V44C43 41 37 42 32 46C27 42 21 41 16 44V24Z"
          stroke="#F39200"
          strokeWidth="2.5"
          fill="#E6F7F1"
        />
        <text
          x="32"
          y="36"
          textAnchor="middle"
          fill="#333333"
          fontSize="9"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          ISB&amp;M
        </text>
      </svg>
    );
  }

  return (
    <img
      src={ISBM_LOGO_URL}
      alt="ISB&M Logo"
      width={size}
      height={size}
      onError={() => setImgError(true)}
      style={{ width: size, height: size }}
      className="shrink-0 rounded-full object-contain border border-[#00857C]/20 bg-white p-0.5"
    />
  );
};

// Custom Campus Banner Illustration matching the ISB&M Academic Portal aesthetic
const CampusBannerIllustration = () => (
  <svg
    viewBox="0 0 360 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-28 sm:h-32 w-auto select-none pointer-events-none"
    aria-hidden="true"
  >
    <ellipse cx="195" cy="128" rx="150" ry="9" fill="#A4D233" fillOpacity="0.22" />
    {/* Trees */}
    <circle cx="48" cy="102" r="18" fill="#38B2A6" fillOpacity="0.35" />
    <circle cx="72" cy="108" r="13" fill="#00857C" fillOpacity="0.25" />
    <circle cx="318" cy="104" r="20" fill="#38B2A6" fillOpacity="0.35" />
    <circle cx="292" cy="112" r="14" fill="#A4D233" fillOpacity="0.35" />
    {/* Main Campus Building */}
    <rect x="102" y="42" width="164" height="82" rx="6" fill="#FFFFFF" stroke="#00857C" strokeWidth="2" />
    <rect x="150" y="24" width="68" height="22" rx="4" fill="#00857C" fillOpacity="0.12" stroke="#00857C" strokeWidth="1.8" />
    <text x="184" y="39" textAnchor="middle" fill="#00685E" fontSize="11" fontWeight="700">
      ISB&amp;M
    </text>
    {/* Windows */}
    {[0, 1, 2, 3, 4].map((col) =>
      [0, 1].map((row) => (
        <rect
          key={`${col}-${row}`}
          x={116 + col * 28}
          y={56 + row * 22}
          width="16"
          height="12"
          rx="2"
          fill="#E6F7F1"
          stroke="#38B2A6"
          strokeWidth="1.2"
        />
      ))
    )}
    {/* Entrance */}
    <rect x="171" y="96" width="26" height="28" rx="3" fill="#F39200" fillOpacity="0.2" stroke="#F39200" strokeWidth="1.5" />
  </svg>
);

// Mini Sparkline SVG for KPI cards
const Sparkline = ({ points, stroke }) => (
  <svg viewBox="0 0 88 28" className="w-20 h-7 shrink-0" aria-hidden="true">
    <polyline
      fill="none"
      stroke={stroke}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      points={points}
    />
  </svg>
);

const CITIES = [
  'All',
  'Delhi',
  'Lucknow',
  'Kanpur',
  'Varanasi',
  'Pune',
  'Bhubaneswar',
  'Patna',
  'Bangalore',
  'Kolkata',
];

const SPECIALIZATIONS = [
  'All',
  'Marketing',
  'Business Analytics',
  'Finance',
  'HR',
  'Media & Comm.',
];

const DEGREES = ['BBA', 'B.Com', 'B.Sc', 'BA', 'B.Tech', 'BCA'];
const EXAMS = ['CAT', 'XAT', 'CMAT', 'MAT', 'MH-CET', 'ATMA'];
const CAMPUSES = ['Pune (Nande)', 'Kolkata', 'Bangalore'];
const STATUSES = ['Applied', 'GDPI Scheduled', 'Selected', 'Waitlisted'];

const FACULTY_POOL = [
  'Dr. Neha Kulkarni',
  'Dr. Rajesh Mehta',
  'Prof. Vikram Deshmukh',
  'Dr. Ananya Sen',
  'Prof. Siddharth Nair',
  'Dr. Kavita Joshi',
];

const INITIAL_APPLICATIONS = [
  {
    id: 'ISBM-2027-101',
    name: 'Riya Verma',
    city: 'Delhi',
    graduation: 'B.Com',
    pct10: 91.2,
    pct12: 89.4,
    gradPct: 82.0,
    exam: 'CAT',
    score: '84.5%ile',
    campus: 'Pune (Nande)',
    specialization: 'Marketing',
    status: 'Selected',
  },
  {
    id: 'ISBM-2027-102',
    name: 'Arjun Tiwari',
    city: 'Lucknow',
    graduation: 'B.Tech',
    pct10: 88.0,
    pct12: 86.2,
    gradPct: 78.5,
    exam: 'CMAT',
    score: '92.1%ile',
    campus: 'Pune (Nande)',
    specialization: 'Business Analytics',
    status: 'GDPI Scheduled',
  },
  {
    id: 'ISBM-2027-103',
    name: 'Sneha Chatterjee',
    city: 'Kolkata',
    graduation: 'BBA',
    pct10: 93.4,
    pct12: 90.0,
    gradPct: 85.2,
    exam: 'XAT',
    score: '81.0%ile',
    campus: 'Kolkata',
    specialization: 'Media & Comm.',
    status: 'Selected',
  },
  {
    id: 'ISBM-2027-104',
    name: 'Karan Kulkarni',
    city: 'Pune',
    graduation: 'B.Sc',
    pct10: 84.5,
    pct12: 82.8,
    gradPct: 76.0,
    exam: 'MH-CET',
    score: '88.3%ile',
    campus: 'Pune (Nande)',
    specialization: 'Finance',
    status: 'Applied',
  },
  {
    id: 'ISBM-2027-105',
    name: 'Priya Singh',
    city: 'Varanasi',
    graduation: 'BA',
    pct10: 87.0,
    pct12: 85.5,
    gradPct: 79.4,
    exam: 'MAT',
    score: '79.6%ile',
    campus: 'Pune (Nande)',
    specialization: 'HR',
    status: 'Waitlisted',
  },
  {
    id: 'ISBM-2027-106',
    name: 'Rohan Patnaik',
    city: 'Bhubaneswar',
    graduation: 'BCA',
    pct10: 89.6,
    pct12: 87.1,
    gradPct: 81.3,
    exam: 'CAT',
    score: '80.2%ile',
    campus: 'Bangalore',
    specialization: 'Business Analytics',
    status: 'Selected',
  },
  {
    id: 'ISBM-2027-107',
    name: 'Neha Jha',
    city: 'Patna',
    graduation: 'B.Com',
    pct10: 82.4,
    pct12: 80.1,
    gradPct: 74.8,
    exam: 'CMAT',
    score: '77.5%ile',
    campus: 'Pune (Nande)',
    specialization: 'Marketing',
    status: 'GDPI Scheduled',
  },
  {
    id: 'ISBM-2027-108',
    name: 'Vikram Gowda',
    city: 'Bangalore',
    graduation: 'B.Tech',
    pct10: 90.0,
    pct12: 88.7,
    gradPct: 83.1,
    exam: 'ATMA',
    score: '86.4%ile',
    campus: 'Bangalore',
    specialization: 'Finance',
    status: 'Applied',
  },
];

const INITIAL_GDPI_SCHEDULE = [
  {
    id: 'GDPI-1',
    city: 'Delhi',
    date: '2027-02-08',
    venue: 'Connaught Place Executive Center',
    slots: 45,
    appeared: 38,
    faculty: ['Dr. Neha Kulkarni', 'Prof. Vikram Deshmukh'],
  },
  {
    id: 'GDPI-2',
    city: 'Lucknow',
    date: '2027-02-12',
    venue: 'Gomti Nagar Convention Hall',
    slots: 35,
    appeared: 30,
    faculty: ['Dr. Rajesh Mehta'],
  },
  {
    id: 'GDPI-3',
    city: 'Kanpur',
    date: '2027-02-15',
    venue: 'Civil Lines Academic Lounge',
    slots: 28,
    appeared: 22,
    faculty: ['Prof. Siddharth Nair'],
  },
  {
    id: 'GDPI-4',
    city: 'Varanasi',
    date: '2027-02-19',
    venue: 'Sigra Business Suites',
    slots: 25,
    appeared: 21,
    faculty: ['Dr. Kavita Joshi'],
  },
  {
    id: 'GDPI-5',
    city: 'Pune',
    date: '2027-02-24',
    venue: 'ISB&M Nande Campus Hall B',
    slots: 60,
    appeared: 54,
    faculty: ['Dr. Neha Kulkarni', 'Dr. Rajesh Mehta'],
  },
  {
    id: 'GDPI-6',
    city: 'Kolkata',
    date: '2027-03-02',
    venue: 'Park Street Seminar Hub',
    slots: 40,
    appeared: 34,
    faculty: ['Dr. Ananya Sen'],
  },
  {
    id: 'GDPI-7',
    city: 'Bangalore',
    date: '2027-03-06',
    venue: 'MG Road Residency Center',
    slots: 36,
    appeared: 29,
    faculty: ['Prof. Siddharth Nair', 'Dr. Kavita Joshi'],
  },
  {
    id: 'GDPI-8',
    city: 'Patna',
    date: '2027-03-10',
    venue: 'Fraser Road Conference Wing',
    slots: 24,
    appeared: 19,
    faculty: ['Prof. Vikram Deshmukh'],
  },
  {
    id: 'GDPI-9',
    city: 'Bhubaneswar',
    date: '2027-03-14',
    venue: 'Jaydev Vihar Executive Hall',
    slots: 26,
    appeared: 22,
    faculty: ['Dr. Ananya Sen'],
  },
];

const INITIAL_FORM = {
  name: '',
  city: 'Pune',
  graduation: 'BBA',
  pct10: '',
  pct12: '',
  gradPct: '',
  exam: 'CAT',
  score: '',
  campus: 'Pune (Nande)',
  specialization: 'Marketing',
  status: 'Applied',
};

export default function App() {
  // Navigation & responsive drawer state
  const [activeNav, setActiveNav] = useState('dashboard'); // dashboard | applications | form | gdpi | selected
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Live data states
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [gdpiSchedule, setGdpiSchedule] = useState(INITIAL_GDPI_SCHEDULE);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  // Filters (slide pill selectors only)
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('All');
  const [specFilter, setSpecFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // GDPI calendar states
  const [gdpiCityFilter, setGdpiCityFilter] = useState('All');
  const [editingSlotId, setEditingSlotId] = useState(null);
  const [newSlot, setNewSlot] = useState({
    city: 'Delhi',
    date: '2027-03-20',
    venue: 'City Center Hall',
    slots: '30',
    faculty: ['Dr. Neha Kulkarni'],
  });
  const [showAddSlot, setShowAddSlot] = useState(false);

  // Sync & notifications
  const [sheetsSyncing, setSheetsSyncing] = useState(false);
  const [lastSynced, setLastSynced] = useState('Just now');
  const [showNotif, setShowNotif] = useState(false);

  // AI Assistant Chat state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am the ISB&M Admissions AI Assistant. Ask me about applications, city-wise GDPI dates, faculty panels, or selected PGDM candidates.',
    },
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, chatOpen]);

  // Derived metrics
  const stats = useMemo(() => {
    const totalApps = applications.length;
    const appearedGdpi = gdpiSchedule.reduce((acc, s) => acc + Number(s.appeared || 0), 0);
    const selectedCount = applications.filter((a) => a.status === 'Selected').length;
    const activeCities = new Set(gdpiSchedule.map((s) => s.city)).size;
    return { totalApps, appearedGdpi, selectedCount, activeCities };
  }, [applications, gdpiSchedule]);

  // Filtered applications
  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.id.toLowerCase().includes(q) ||
        app.city.toLowerCase().includes(q) ||
        app.specialization.toLowerCase().includes(q);
      const matchesCity = cityFilter === 'All' || app.city === cityFilter;
      const matchesSpec = specFilter === 'All' || app.specialization === specFilter;
      const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
      return matchesSearch && matchesCity && matchesSpec && matchesStatus;
    });
  }, [applications, searchQuery, cityFilter, specFilter, statusFilter]);

  // Chart data for city-wise GDPI
  const cityChartData = useMemo(() => {
    const map = new Map();
    gdpiSchedule.forEach((slot) => {
      const prev = map.get(slot.city) || { city: slot.city, slots: 0, appeared: 0 };
      prev.slots += Number(slot.slots || 0);
      prev.appeared += Number(slot.appeared || 0);
      map.set(slot.city, prev);
    });
    return Array.from(map.values());
  }, [gdpiSchedule]);

  const filteredGdpiSchedule = useMemo(() => {
    if (gdpiCityFilter === 'All') return gdpiSchedule;
    return gdpiSchedule.filter((s) => s.city === gdpiCityFilter);
  }, [gdpiSchedule, gdpiCityFilter]);

  // Handlers
  const handleSyncSheets = () => {
    setSheetsSyncing(true);
    setTimeout(() => {
      setSheetsSyncing(false);
      setLastSynced('Synced ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 600);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    const pct10 = Number(formData.pct10);
    const pct12 = Number(formData.pct12);
    const gradPct = Number(formData.gradPct);

    if (!formData.name.trim()) {
      setFormError('Please enter the applicant full name.');
      return;
    }
    if (
      [pct10, pct12, gradPct].some((n) => Number.isNaN(n) || n < 0 || n > 100)
    ) {
      setFormError('10th, 12th, and Graduation percentages must be between 0 and 100.');
      return;
    }

    const nextNum = 101 + applications.length;
    const newRecord = {
      id: `ISBM-2027-${nextNum}`,
      name: formData.name.trim(),
      city: formData.city,
      graduation: formData.graduation,
      pct10,
      pct12,
      gradPct,
      exam: formData.exam,
      score: formData.score.trim() || 'Pending',
      campus: formData.campus,
      specialization: formData.specialization,
      status: formData.status,
    };

    setApplications((prev) => [newRecord, ...prev]);
    setFormData(INITIAL_FORM);
    setFormSuccess(`Application ${newRecord.id} submitted for ${newRecord.name}.`);
  };

  const handleStatusChange = (id, status) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status } : app))
    );
  };

  const toggleSlotFaculty = (slotId, facultyName) => {
    setGdpiSchedule((prev) =>
      prev.map((slot) => {
        if (slot.id !== slotId) return slot;
        const exists = slot.faculty.includes(facultyName);
        const nextFaculty = exists
          ? slot.faculty.filter((f) => f !== facultyName)
          : [...slot.faculty, facultyName];
        return { ...slot, faculty: nextFaculty };
      })
    );
  };

  const handleAddSlot = (e) => {
    e.preventDefault();
    if (!newSlot.venue.trim()) return;
    const created = {
      id: `GDPI-${Date.now()}`,
      city: newSlot.city,
      date: newSlot.date,
      venue: newSlot.venue.trim(),
      slots: Math.max(1, Number(newSlot.slots) || 25),
      appeared: 0,
      faculty: newSlot.faculty.length ? newSlot.faculty : ['Dr. Neha Kulkarni'],
    };
    setGdpiSchedule((prev) => [...prev, created]);
    setShowAddSlot(false);
    setNewSlot({
      city: 'Delhi',
      date: '2027-03-20',
      venue: 'City Center Hall',
      slots: '30',
      faculty: ['Dr. Neha Kulkarni'],
    });
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    const userMsg = { role: 'user', text: trimmed };
    const lower = trimmed.toLowerCase();

    let reply = '';
    if (lower.includes('selected') || lower.includes('offer')) {
      const names = applications
        .filter((a) => a.status === 'Selected')
        .map((a) => `${a.name} (${a.city})`)
        .join(', ');
      reply = `Currently ${stats.selectedCount} candidates are selected: ${names || 'None yet'}.`;
    } else if (lower.includes('faculty') || lower.includes('panel')) {
      const summary = gdpiSchedule
        .slice(0, 4)
        .map((s) => `${s.city}: ${s.faculty.join(', ') || 'Unassigned'}`)
        .join(' | ');
      reply = `Assigned GDPI panels include — ${summary}.`;
    } else if (lower.includes('gdpi') || lower.includes('date') || lower.includes('calendar')) {
      const matchedCity = gdpiSchedule.find((s) => lower.includes(s.city.toLowerCase()));
      reply = matchedCity
        ? `${matchedCity.city} GDPI is scheduled on ${matchedCity.date} at ${matchedCity.venue} (${matchedCity.appeared}/${matchedCity.slots} appeared). Panel: ${matchedCity.faculty.join(', ')}.`
        : `We have ${gdpiSchedule.length} city-wise GDPI sessions running from Feb 8 to Mar 14, 2027, with ${stats.appearedGdpi} total appearances.`;
    } else {
      reply = `ISB&M Admissions Snapshot: ${stats.totalApps} applications, ${stats.appearedGdpi} GDPI appearances across ${stats.activeCities} cities, and ${stats.selectedCount} selected students.`;
    }

    setChatMessages((prev) => [...prev, userMsg, { role: 'assistant', text: reply }]);
    setChatInput('');
  };

  const kpiCards = [
    {
      key: 'total',
      label: 'Total Applications',
      value: stats.totalApps,
      accent: '#00857C',
      bg: '#E6F7F1',
      points: '2,22 20,17 38,19 56,11 74,13 86,6',
      icon: Users,
      onClick: () => {
        setStatusFilter('All');
        setActiveNav('applications');
      },
      active: activeNav === 'applications' && statusFilter === 'All',
    },
    {
      key: 'gdpi',
      label: 'Appeared for GDPI',
      value: stats.appearedGdpi,
      accent: '#F39200',
      bg: '#FFF6E8',
      points: '2,23 22,18 40,20 58,12 74,9 86,7',
      icon: Calendar,
      onClick: () => setActiveNav('gdpi'),
      active: activeNav === 'gdpi',
    },
    {
      key: 'selected',
      label: 'Selected Students',
      value: stats.selectedCount,
      accent: '#00685E',
      bg: '#E6F7F1',
      points: '2,24 20,21 42,15 60,13 76,8 86,5',
      icon: Award,
      onClick: () => {
        setStatusFilter('Selected');
        setActiveNav('selected');
      },
      active: activeNav === 'selected',
    },
    {
      key: 'cities',
      label: 'GDPI Cities',
      value: stats.activeCities,
      accent: '#38B2A6',
      bg: '#E8F8F6',
      points: '2,20 24,19 44,14 66,12 86,9',
      icon: MapPin,
      onClick: () => setActiveNav('form'),
      active: activeNav === 'form',
    },
  ];

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'applications', label: 'Applications', icon: Users },
    { id: 'form', label: 'Admission Form', icon: FilePlus2 },
    { id: 'gdpi', label: 'GDPI Calendar', icon: Calendar },
    { id: 'selected', label: 'Selected List', icon: Award },
  ];

  const pageTitleMap = {
    dashboard: 'Dashboard',
    applications: 'Applications',
    form: 'Admission Form',
    gdpi: 'GDPI Calendar & Faculty',
    selected: 'Selected Students',
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-white text-[#333333] border-r border-slate-200/80">
      {/* Brand Header */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <IsbmLogo size={42} />
          <div>
            <div className="text-sm font-bold tracking-tight text-[#00857C]">ISB&amp;M</div>
            <div className="text-[11px] font-medium text-slate-500">Admissions Portal</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
          aria-label="Close navigation"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Portal Badge */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#E6F7F1] text-[#00685E] text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-[#00857C]" />
          <span>PGDM 2027–29 ERP</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-3 py-2 flex-1 overflow-y-auto space-y-5">
        <div>
          <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Admissions
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#00857C] text-white shadow-sm'
                      : 'text-[#333333] hover:bg-[#E6F7F1] hover:text-[#00685E]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Teammate Placeholders (no hyperlinks for Academics & Placements) */}
        <div>
          <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Campus Modules
          </div>
          <div className="space-y-1">
            <div
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm text-slate-400 bg-slate-50/80 cursor-default select-none"
              aria-disabled="true"
            >
              <span className="flex items-center gap-3">
                <GraduationCap className="w-4 h-4" />
                <span>Academics</span>
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-200/70 text-slate-500">
                Soon
              </span>
            </div>
            <div
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm text-slate-400 bg-slate-50/80 cursor-default select-none"
              aria-disabled="true"
            >
              <span className="flex items-center gap-3">
                <Briefcase className="w-4 h-4" />
                <span>Placements</span>
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-200/70 text-slate-500">
                Soon
              </span>
            </div>
          </div>
        </div>

        {/* Official Admissions Hyperlink */}
        <div>
          <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Official Link
          </div>
          <a
            href="https://isbm.ac.in/nande/how-to-apply"
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-[#00685E] hover:bg-[#E6F7F1] transition"
          >
            <span className="flex items-center gap-2.5">
              <Building2 className="w-4 h-4 text-[#F39200]" />
              <span>ISB&amp;M Apply</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Footer Sync Status */}
      <div className="p-3 border-t border-slate-100">
        <button
          type="button"
          onClick={handleSyncSheets}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 hover:bg-[#E6F7F1] text-xs text-slate-600 transition"
        >
          <span className="flex items-center gap-2 font-medium">
            <span className="w-2 h-2 rounded-full bg-[#A4D233]" />
            Sheets: {lastSynced}
          </span>
          <RefreshCw className={`w-3.5 h-3.5 text-[#00857C] ${sheetsSyncing ? 'animate-spin' : ''}`} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7FAF9] text-[#333333] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-72 max-w-[82vw] h-full shadow-xl">{renderSidebarContent()}</div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="flex-1 bg-black/30"
            aria-label="Dismiss menu"
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col pb-20 lg:pb-8">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200/80 px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-[#00685E] hover:bg-[#E6F7F1]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg sm:text-xl font-bold text-[#333333] truncate">
              {pageTitleMap[activeNav] || 'Dashboard'}
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 bg-white">
              <Calendar className="w-3.5 h-3.5 text-[#00857C]" />
              <span>Thu, 31 Dec 2026</span>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowNotif((prev) => !prev)}
                className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-[#E6F7F1] hover:text-[#00857C] transition relative"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F39200]" />
              </button>
              {showNotif && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-lg border border-slate-200 p-3 z-40 text-xs">
                  <div className="font-bold text-[#00685E] mb-2">Admissions Updates</div>
                  <div className="space-y-2 text-slate-600">
                    <div className="p-2 rounded-lg bg-[#E6F7F1]">
                      Delhi GDPI panel confirmed with Dr. Neha Kulkarni.
                    </div>
                    <div className="p-2 rounded-lg bg-slate-50">
                      Live Google Sheets synced ({lastSynced}).
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-[#E6F7F1] text-[#00685E] font-bold text-xs flex items-center justify-center border border-[#00857C]/20">
                AD
              </div>
              <div className="hidden md:block leading-tight">
                <div className="text-xs font-semibold text-[#333333]">Admissions Desk</div>
                <div className="text-[10px] text-slate-500">Nande Campus</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-5">
          {/* Welcome Banner */}
          <section className="rounded-2xl bg-[#E6F7F1] border border-[#38B2A6]/30 px-5 py-4 sm:px-7 sm:py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-bold text-[#00685E] flex items-center gap-2">
                <span>Admissions Overview</span>
                <span className="text-lg">👋</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#333333]/80">
                Track PGDM applications, city-wise GDPI calendars, faculty panels, and selections.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-medium text-[#00685E]">
                <span className="px-2.5 py-0.5 rounded-full bg-white/80 border border-[#00857C]/20">
                  PGDM 2027–29
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/80 border border-[#00857C]/20">
                  {stats.activeCities} GDPI Cities
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/80 border border-[#00857C]/20">
                  Live Sheets Connected
                </span>
              </div>
            </div>
            <CampusBannerIllustration />
          </section>

          {/* Clickable KPI Sparkline Cards */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {kpiCards.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.key}
                  type="button"
                  onClick={card.onClick}
                  className={`text-left bg-white rounded-2xl p-4 border transition hover:shadow-md ${
                    card.active
                      ? 'border-[#00857C] ring-2 ring-[#00857C]/20'
                      : 'border-slate-200/80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: card.bg, color: card.accent }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <Sparkline points={card.points} stroke={card.accent} />
                  </div>
                  <div className="text-2xl font-bold text-[#333333]">{card.value}</div>
                  <div className="text-xs font-medium text-slate-500 mt-0.5">{card.label}</div>
                </button>
              );
            })}
          </section>

          {/* DASHBOARD VIEW */}
          {activeNav === 'dashboard' && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
              {/* City-wise GDPI Chart */}
              <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-base font-bold text-[#333333]">City-Wise GDPI Attendance</h3>
                    <p className="text-xs text-slate-500">Appeared vs. Total Capacity</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveNav('gdpi')}
                    className="text-xs font-semibold text-[#00857C] hover:underline"
                  >
                    Open GDPI Calendar →
                  </button>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={cityChartData} margin={{ top: 8, right: 12, left: -16, bottom: 4 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                      <XAxis dataKey="city" tick={{ fontSize: 11, fill: '#333333' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                      <Tooltip
                        contentStyle={{
                          borderRadius: '12px',
                          borderColor: '#00857C33',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="slots" name="Capacity" fill="#E6F7F1" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="appeared" name="Appeared" radius={[6, 6, 0, 0]}>
                        {cityChartData.map((entry, idx) => (
                          <Cell
                            key={entry.city}
                            fill={idx % 2 === 0 ? '#00857C' : '#F39200'}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Upcoming GDPI & Faculty Summary */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold text-[#333333]">Upcoming GDPI Panels</h3>
                  <Calendar className="w-4 h-4 text-[#00857C]" />
                </div>
                <div className="space-y-3 flex-1">
                  {gdpiSchedule.slice(0, 5).map((slot) => (
                    <div
                      key={slot.id}
                      className="p-3 rounded-xl bg-[#F7FAF9] border border-slate-100 flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#00685E]">{slot.city}</div>
                        <div className="text-xs text-slate-500 truncate">
                          {slot.faculty.length ? slot.faculty.join(', ') : 'Faculty Pending'}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-semibold text-[#333333]">{slot.date}</div>
                        <div className="text-[11px] text-[#F39200] font-medium">
                          {slot.appeared}/{slot.slots}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveNav('gdpi')}
                  className="mt-4 w-full py-2.5 rounded-xl bg-[#00857C] text-white text-xs font-semibold hover:bg-[#00685E] transition"
                >
                  Assign Faculty &amp; Manage Calendar
                </button>
              </div>
            </div>
          )}

          {/* APPLICATIONS & SELECTED LIST VIEW */}
          {(activeNav === 'applications' || activeNav === 'selected' || activeNav === 'dashboard') && (
            <section className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#333333]">
                    {activeNav === 'selected' ? 'Selected Candidates' : 'Applications Directory'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Showing {filteredApplications.length} of {applications.length} records
                  </p>
                </div>

                {/* Search Input */}
                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name, ID, city..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00857C]"
                  />
                </div>
              </div>

              {/* Slide Pill Filters (No Dropdowns) */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  <Filter className="w-3.5 h-3.5 text-[#00857C] shrink-0 mr-1" />
                  {CITIES.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setCityFilter(city)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                        cityFilter === city
                          ? 'bg-[#00857C] text-white'
                          : 'bg-[#E6F7F1]/70 text-[#00685E] hover:bg-[#E6F7F1]'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {SPECIALIZATIONS.map((spec) => (
                    <button
                      key={spec}
                      type="button"
                      onClick={() => setSpecFilter(spec)}
                      className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition ${
                        specFilter === spec
                          ? 'bg-[#F39200] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {spec}
                    </button>
                  ))}
                </div>
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                      <th className="py-2.5 px-3">ID &amp; Name</th>
                      <th className="py-2.5 px-3">City / Campus</th>
                      <th className="py-2.5 px-3">Academics (10/12/Grad)</th>
                      <th className="py-2.5 px-3">Exam</th>
                      <th className="py-2.5 px-3">Specialization</th>
                      <th className="py-2.5 px-3">Status (Slide)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredApplications.map((app) => (
                      <tr key={app.id} className="hover:bg-[#F7FAF9]">
                        <td className="py-3 px-3">
                          <div className="font-semibold text-[#333333]">{app.name}</div>
                          <div className="text-xs text-slate-400">{app.id}</div>
                        </td>
                        <td className="py-3 px-3">
                          <div className="font-medium text-[#00685E]">{app.city}</div>
                          <div className="text-xs text-slate-500">{app.campus}</div>
                        </td>
                        <td className="py-3 px-3 text-xs text-slate-600">
                          {app.graduation} · {app.pct10}% / {app.pct12}% / {app.gradPct}%
                        </td>
                        <td className="py-3 px-3 text-xs">
                          <span className="font-semibold text-[#333333]">{app.exam}</span>{' '}
                          <span className="text-slate-500">({app.score})</span>
                        </td>
                        <td className="py-3 px-3 text-xs font-medium text-[#00857C]">
                          {app.specialization}
                        </td>
                        <td className="py-3 px-3">
                          <div className="inline-flex rounded-full bg-slate-100 p-0.5 gap-0.5">
                            {STATUSES.map((st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => handleStatusChange(app.id, st)}
                                className={`px-2 py-1 rounded-full text-[10px] font-semibold transition ${
                                  app.status === st
                                    ? st === 'Selected'
                                      ? 'bg-[#00857C] text-white'
                                      : 'bg-[#F39200] text-white'
                                    : 'text-slate-500 hover:text-[#333333]'
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden space-y-3">
                {filteredApplications.map((app) => (
                  <div
                    key={app.id}
                    className="p-3.5 rounded-xl border border-slate-200/80 bg-[#F7FAF9] space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-sm text-[#333333]">{app.name}</div>
                        <div className="text-xs text-slate-500">
                          {app.id} · {app.city}
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#E6F7F1] text-[#00685E]">
                        {app.specialization}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600">
                      {app.graduation} ({app.pct10}% / {app.pct12}% / {app.gradPct}%) · {app.exam} {app.score}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {STATUSES.map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => handleStatusChange(app.id, st)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition ${
                            app.status === st
                              ? 'bg-[#00857C] text-white'
                              : 'bg-white text-slate-600 border border-slate-200'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ADMISSION FORM VIEW */}
          {activeNav === 'form' && (
            <section className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 max-w-4xl">
              <div className="mb-5">
                <h3 className="text-lg font-bold text-[#00685E]">PGDM 2027–29 Admission Form</h3>
                <p className="text-xs text-slate-500">
                  All selectors use slide pills—no dropdowns required.
                </p>
              </div>

              {formError && (
                <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                  {formError}
                </div>
              )}
              {formSuccess && (
                <div className="mb-4 p-3 rounded-xl bg-[#E6F7F1] border border-[#00857C]/30 text-xs font-semibold text-[#00685E] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00857C]" />
                  <span>{formSuccess}</span>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#333333] mb-1.5">
                      Applicant Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ananya Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00857C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#333333] mb-1.5">
                      Entrance Score / Percentile
                    </label>
                    <input
                      type="text"
                      value={formData.score}
                      onChange={(e) => setFormData({ ...formData, score: e.target.value })}
                      placeholder="e.g. 88.4%ile"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00857C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#333333] mb-1.5">10th %</label>
                    <input
                      type="number"
                      step="0.1"
                      value={formData.pct10}
                      onChange={(e) => setFormData({ ...formData, pct10: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#333333] mb-1.5">12th %</label>
                    <input
                      type="number"
                      step="0.1"
                      value={formData.pct12}
                      onChange={(e) => setFormData({ ...formData, pct12: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#333333] mb-1.5">Grad %</label>
                    <input
                      type="number"
                      step="0.1"
                      value={formData.gradPct}
                      onChange={(e) => setFormData({ ...formData, gradPct: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                </div>

                {/* Slide Pill Groups */}
                <div className="space-y-3">
                  <div>
                    <div className="text-xs font-semibold text-[#333333] mb-1.5">Graduation Degree</div>
                    <div className="flex flex-wrap gap-1.5">
                      {DEGREES.map((deg) => (
                        <button
                          key={deg}
                          type="button"
                          onClick={() => setFormData({ ...formData, graduation: deg })}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                            formData.graduation === deg
                              ? 'bg-[#00857C] text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {deg}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-[#333333] mb-1.5">Entrance Exam</div>
                    <div className="flex flex-wrap gap-1.5">
                      {EXAMS.map((ex) => (
                        <button
                          key={ex}
                          type="button"
                          onClick={() => setFormData({ ...formData, exam: ex })}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                            formData.exam === ex
                              ? 'bg-[#00857C] text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {ex}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-[#333333] mb-1.5">City / GDPI Center</div>
                    <div className="flex flex-wrap gap-1.5">
                      {CITIES.filter((c) => c !== 'All').map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => setFormData({ ...formData, city })}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                            formData.city === city
                              ? 'bg-[#00857C] text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-[#333333] mb-1.5">Preferred Campus</div>
                    <div className="flex flex-wrap gap-1.5">
                      {CAMPUSES.map((camp) => (
                        <button
                          key={camp}
                          type="button"
                          onClick={() => setFormData({ ...formData, campus: camp })}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                            formData.campus === camp
                              ? 'bg-[#00685E] text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {camp}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-[#333333] mb-1.5">Specialization</div>
                    <div className="flex flex-wrap gap-1.5">
                      {SPECIALIZATIONS.filter((s) => s !== 'All').map((spec) => (
                        <button
                          key={spec}
                          type="button"
                          onClick={() => setFormData({ ...formData, specialization: spec })}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                            formData.specialization === spec
                              ? 'bg-[#F39200] text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {spec}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#00857C] hover:bg-[#00685E] text-white text-sm font-bold transition shadow-sm"
                >
                  Submit Admission Application
                </button>
              </form>
            </section>
          )}

          {/* GDPI CALENDAR & FACULTY ASSIGNMENT VIEW */}
          {activeNav === 'gdpi' && (
            <section className="space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#00685E]">
                      City-Wise GDPI Calendar &amp; Faculty Panels
                    </h3>
                    <p className="text-xs text-slate-500">
                      Click Assign Faculty on any city slot to toggle faculty members.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAddSlot((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F39200] text-white text-xs font-bold hover:opacity-95 transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add GDPI Slot</span>
                  </button>
                </div>

                {/* City Slide Filter */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {CITIES.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setGdpiCityFilter(city)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                        gdpiCityFilter === city
                          ? 'bg-[#00857C] text-white'
                          : 'bg-[#E6F7F1]/70 text-[#00685E] hover:bg-[#E6F7F1]'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>

                {/* Add GDPI Slot Form (slide pills, no dropdowns) */}
                {showAddSlot && (
                  <form
                    onSubmit={handleAddSlot}
                    className="p-4 rounded-2xl bg-[#F7FAF9] border border-[#00857C]/25 space-y-3"
                  >
                    <div className="text-xs font-bold text-[#00685E]">New GDPI Session</div>
                    <div className="flex flex-wrap gap-1.5">
                      {CITIES.filter((c) => c !== 'All').map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => setNewSlot({ ...newSlot, city })}
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            newSlot.city === city
                              ? 'bg-[#00857C] text-white'
                              : 'bg-white text-slate-600 border border-slate-200'
                          }`}
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="date"
                        value={newSlot.date}
                        onChange={(e) => setNewSlot({ ...newSlot, date: e.target.value })}
                        className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                      />
                      <input
                        type="text"
                        value={newSlot.venue}
                        onChange={(e) => setNewSlot({ ...newSlot, venue: e.target.value })}
                        placeholder="Venue"
                        className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                      />
                      <input
                        type="number"
                        value={newSlot.slots}
                        onChange={(e) => setNewSlot({ ...newSlot, slots: e.target.value })}
                        placeholder="Capacity"
                        className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                      />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {FACULTY_POOL.map((fac) => {
                        const active = newSlot.faculty.includes(fac);
                        return (
                          <button
                            key={fac}
                            type="button"
                            onClick={() =>
                              setNewSlot((prev) => ({
                                ...prev,
                                faculty: active
                                  ? prev.faculty.filter((f) => f !== fac)
                                  : [...prev.faculty, fac],
                              }))
                            }
                            className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                              active
                                ? 'bg-[#00685E] text-white'
                                : 'bg-white text-slate-600 border border-slate-200'
                            }`}
                          >
                            {fac}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-[#00857C] text-white text-xs font-bold"
                      >
                        Save Slot
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddSlot(false)}
                        className="px-4 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {/* Calendar Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredGdpiSchedule.map((slot) => {
                    const isEditing = editingSlotId === slot.id;
                    return (
                      <div
                        key={slot.id}
                        className="rounded-2xl border border-slate-200/80 p-4 bg-[#F7FAF9] flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-base font-bold text-[#00685E]">{slot.city}</span>
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E6F7F1] text-[#00857C]">
                              {slot.date}
                            </span>
                          </div>
                          <div className="text-xs text-slate-600">{slot.venue}</div>
                          <div className="flex items-center gap-2 text-xs font-medium text-[#F39200]">
                            <Clock className="w-3.5 h-3.5" />
                            <span>
                              {slot.appeared} / {slot.slots} Appeared
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                              <UserCheck className="w-3.5 h-3.5 text-[#00857C]" />
                              Faculty Panel
                            </span>
                            <button
                              type="button"
                              onClick={() => setEditingSlotId(isEditing ? null : slot.id)}
                              className="text-xs font-semibold text-[#00857C] hover:underline"
                            >
                              {isEditing ? 'Done' : 'Assign Faculty'}
                            </button>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {(isEditing ? FACULTY_POOL : slot.faculty).map((fac) => {
                              const assigned = slot.faculty.includes(fac);
                              return (
                                <button
                                  key={fac}
                                  type="button"
                                  onClick={() => toggleSlotFaculty(slot.id, fac)}
                                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition ${
                                    assigned
                                      ? 'bg-[#00857C] text-white'
                                      : 'bg-white text-slate-500 border border-slate-200'
                                  }`}
                                >
                                  {fac}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around">
        {navItems.slice(0, 4).map((item) => {
          const Icon = item.icon;
          const active = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveNav(item.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-semibold ${
                active ? 'text-[#00857C] bg-[#E6F7F1]' : 'text-slate-500'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>

      {/* Floating AI Assistant Chat Box */}
      {chatOpen && (
        <div className="fixed bottom-20 lg:bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[70vh]">
          <div className="px-4 py-3 bg-[#00857C] text-white flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Sparkles className="w-4 h-4 text-[#A4D233]" />
              <span>ISB&amp;M AI Assistant</span>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              className="p-1 rounded-lg hover:bg-white/15"
              aria-label="Close AI assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3.5 space-y-2.5 overflow-y-auto flex-1 bg-[#F7FAF9] text-xs">
            {chatMessages.map((msg, i) => (
              <div
                key={i}
                className={`px-3 py-2 rounded-2xl max-w-[85%] leading-relaxed ${
                  msg.role === 'user'
                    ? 'ml-auto bg-[#00685E] text-white'
                    : 'bg-white text-[#333333] border border-slate-200/80'
                }`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSendChat} className="p-2.5 bg-white border-t border-slate-200 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about GDPI dates, faculty, selections..."
              className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#00857C]"
            />
            <button
              type="submit"
              className="px-3 py-2 rounded-xl bg-[#00857C] text-white hover:bg-[#00685E] transition"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setChatOpen((prev) => !prev)}
        className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-40 w-13 h-13 rounded-full bg-[#00857C] hover:bg-[#00685E] text-white shadow-lg flex items-center justify-center transition"
        aria-label="Toggle AI Assistant"
      >
        <Sparkles className="w-5 h-5" />
      </button>
    </div>
  );
}