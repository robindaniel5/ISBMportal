import adminCss from './admin.css?inline'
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
  Legend,
  CartesianGrid,
  Cell,
  PieChart,
  Pie,
} from 'recharts';

// Provided ISB&M logo URL with automatic SVG crest fallback
const ISBM_LOGO_URL = '/logo.jpg';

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
const ADMISSION_CITY_ZONES = {
  East: ['Jamshedpur', 'Ranchi', 'Patna', 'Kolkata', 'Bhubaneswar', 'Guwahati', 'Rourkela'],
  North: ['Delhi', 'Lucknow', 'Kanpur', 'Jaipur', 'Varanasi', 'Chandigarh', 'Prayagraj'],
  West: ['Indore', 'Bhopal', 'Mumbai', 'Raipur', 'Nagpur', 'Pune', 'Ahmedabad', 'Surat'],
  South: ['Bangalore', 'Coimbatore', 'Trivendram', 'Cochin', 'Hyderabad', 'Chennai'],
};

const SPECIALIZATIONS = [
  'All',
  'Marketing',
  'Finance',
  'Human Resource Management',
  'Business Analytics',
  'Media Management',
  'Logistics & Supply Chain Management',
];

const DEGREES = ['BBA', 'B.Com', 'B.Sc', 'BA', 'B.Tech', 'BCA'];
const EXAMS = ['CAT', 'XAT', 'CMAT', 'MAT', 'MH-CET', 'ATMA'];
const CAMPUSES = ['Pune Nande', 'Pune Mulshi', 'Kolkata', 'Bangalore'];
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
  examPct: '',
  campus: 'Pune Nande',
  specialization: 'Marketing',
  status: 'Applied',
};

export default function Admin({activeNav,setActiveNav,replyRef}) {

  // Live data states
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [gdpiSchedule, setGdpiSchedule] = useState(INITIAL_GDPI_SCHEDULE);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [formPhoto, setFormPhoto] = useState(null);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  // Application filters
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('All');
  const [specFilter, setSpecFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [applicantListMode, setApplicantListMode] = useState('all');
  const [chartApplicantMode, setChartApplicantMode] = useState('all');
  const [showBranchComparison, setShowBranchComparison] = useState(false);
  const [showGdpiCityChart, setShowGdpiCityChart] = useState(false);
  const [showGdpiZoneChart, setShowGdpiZoneChart] = useState(false);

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
      const matchesSearch = !q || app.name.toLowerCase().includes(q);
      const matchesCity = cityFilter === 'All' || app.city === cityFilter;
      const matchesSpec = specFilter === 'All' || app.specialization === specFilter;
      const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
      const matchesListMode = applicantListMode === 'all' || (applicantListMode === 'selected' ? app.status === 'Selected' : app.status !== 'Selected');
      return matchesSearch && matchesCity && matchesSpec && matchesStatus && matchesListMode;
    });
  }, [applications, searchQuery, cityFilter, specFilter, statusFilter, applicantListMode]);

  // Application interest by specialization
  const specializationChartData = useMemo(() => {
    const map = new Map();
    applications.filter((app) => chartApplicantMode === 'all' || (chartApplicantMode === 'selected' ? app.status === 'Selected' : app.status !== 'Selected')).forEach((app) => {
      map.set(app.specialization, (map.get(app.specialization) || 0) + 1);
    });
    return Array.from(map, ([name, value]) => ({ name, value }));
  }, [applications, chartApplicantMode]);

  const branchComparisonChartData = useMemo(() => {
    const counts = new Map();
    applications.forEach((app) => {
      const row = counts.get(app.specialization) || { name: app.specialization, selected: 0, unselected: 0 };
      if (app.status === 'Selected') row.selected += 1;
      else row.unselected += 1;
      counts.set(app.specialization, row);
    });
    return Array.from(counts.values());
  }, [applications]);

  const cityChartData = useMemo(() => {
    const cityTotals = new Map();
    gdpiSchedule.forEach((slot) => {
      const current = cityTotals.get(slot.city) || { city: slot.city, appeared: 0, capacity: 0 };
      current.appeared += Number(slot.appeared || 0);
      current.capacity += Number(slot.slots || 0);
      cityTotals.set(slot.city, current);
    });
    return Array.from(cityTotals.values()).map((row) => ({ ...row, remaining: Math.max(0, row.capacity - row.appeared), attendanceRate: row.capacity ? Math.round((row.appeared / row.capacity) * 100) : 0 }));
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

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    const pct10 = Number(formData.pct10);
    const pct12 = Number(formData.pct12);
    const gradPct = Number(formData.gradPct);
    const examPct = formData.examPct === '' ? null : Number(formData.examPct);

    if (!formData.name.trim()) {
      setFormError('Please enter the applicant full name.');
      return;
    }
    if (formPhoto && formPhoto.size > 5 * 1024 * 1024) {
      setFormError('Applicant photo must be 5 MB or smaller.');
      return;
    }
    if (
      [pct10, pct12, gradPct].some((n) => Number.isNaN(n) || n < 0 || n > 100)
    ) {
      setFormError('10th, 12th, and Graduation percentages must be between 0 and 100.');
      return;
    }
    if (examPct !== null && (Number.isNaN(examPct) || examPct < 0 || examPct > 100)) {
      setFormError('Entrance exam percentage must be between 0 and 100.');
      return;
    }

    const photoData = formPhoto ? await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Could not read applicant photo.'));
      reader.readAsDataURL(formPhoto);
    }).catch(() => null) : null;
    if (formPhoto && !photoData) {
      setFormError('Could not read applicant photo. Please choose the file again.');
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
      examPct: formData.examPct === '' ? null : Number(formData.examPct),
      campus: formData.campus,
      specialization: formData.specialization,
      photo: photoData,
      submittedAt: new Date().toISOString(),
      status: formData.status,
    };

    setApplications((prev) => [newRecord, ...prev]);
    setFormData(INITIAL_FORM);
    setFormPhoto(null);
    setFormSuccess(`Application ${newRecord.id} submitted for ${newRecord.name}.`);
  };

  const formatSubmittedAt = (app) => app.submittedAt
    ? new Date(app.submittedAt).toLocaleString()
    : '31 Dec 2026, 10:00 AM (sample)';

  const downloadApplicationPdf = (app) => {
    const safe = (value) => String(value ?? '—').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
    const printWindow = window.open('', '_blank', 'width=850,height=900');
    if (!printWindow) return;
    const rows = [
      ['Application ID', app.id], ['Applicant Name', app.name], ['Home City', app.city],
      ['Campus City', app.campus], ['Branch', app.specialization], ['Status', app.status],
      ['Graduation', app.graduation], ['10th', `${app.pct10}%`], ['12th', `${app.pct12}%`],
      ['Graduation Marks', `${app.gradPct}%`], ['Entrance Exam', app.exam],
      ['Entrance Score / Percentile', app.score], ['Entrance Exam Marks', app.examPct == null ? '—' : `${app.examPct}%`],
      ['Submitted', formatSubmittedAt(app)],
    ];
    printWindow.document.write(`<!doctype html><html><head><title>${safe(app.id)} Application</title><style>body{font:15px Arial,sans-serif;color:#1f2937;margin:40px}h1{color:#00685e}table{border-collapse:collapse;width:100%;margin-top:24px}td{border:1px solid #dbe3e8;padding:10px}td:first-child{font-weight:bold;width:34%;background:#f4f8f7}img{width:110px;height:110px;object-fit:cover;border-radius:8px}@media print{button{display:none}}</style></head><body><h1>ISB&amp;M Admission Application</h1>${app.photo ? `<img src="${safe(app.photo)}" alt="Applicant photo">` : ''}<table>${rows.map(([label, value]) => `<tr><td>${safe(label)}</td><td>${safe(value)}</td></tr>`).join('')}</table><p><button onclick="window.print()">Print / Save as PDF</button></p><script>window.onload=()=>window.print()</script></body></html>`);
    printWindow.document.close();
  };

  const downloadApplicationJpg = (app) => {
    const lines = [
      'ISB&M ADMISSION APPLICATION', `Application ID: ${app.id}`, `Applicant: ${app.name}`,
      `Home City: ${app.city}`, `Campus City: ${app.campus}`, `Branch: ${app.specialization}`,
      `Status: ${app.status}`, `Graduation: ${app.graduation}`, `10th: ${app.pct10}%`,
      `12th: ${app.pct12}%`, `Graduation Marks: ${app.gradPct}%`, `Entrance Exam: ${app.exam}`,
      `Entrance Score: ${app.score}`, `Exam Marks: ${app.examPct == null ? '—' : `${app.examPct}%`}`,
      `Submitted: ${formatSubmittedAt(app)}`,
    ];
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 160 + lines.length * 58;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00685e'; ctx.font = 'bold 34px Arial'; ctx.fillText(lines[0], 48, 68);
    ctx.fillStyle = '#263238'; ctx.font = '25px Arial';
    lines.slice(1).forEach((line, index) => ctx.fillText(line, 48, 132 + index * 58, 1100));
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/jpeg', 0.92);
    link.download = `${app.id}-application.jpg`;
    link.click();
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

  React.useImperativeHandle(replyRef,()=>trimmed=>{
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

    return reply
  })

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
        setApplicantListMode('all');
        setChartApplicantMode('all');
        setShowBranchComparison(false);
        setShowGdpiCityChart(false);
        setActiveNav('dashboard');
        window.setTimeout(() => document.getElementById('specialization-chart')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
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
      onClick: () => {
        setActiveNav('dashboard');
        setShowGdpiCityChart(true);
        setShowGdpiZoneChart(false);
        window.setTimeout(() => document.getElementById('gdpi-city-chart')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
      },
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
        setApplicantListMode('selected');
        setChartApplicantMode('selected');
        setShowBranchComparison(true);
        setShowGdpiCityChart(false);
        setShowGdpiZoneChart(false);
        setActiveNav('dashboard');
        window.setTimeout(() => document.getElementById('specialization-chart')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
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
      onClick: () => {
        setActiveNav('dashboard');
        setShowGdpiCityChart(false);
        setShowGdpiZoneChart(true);
        setShowBranchComparison(false);
        setChartApplicantMode('all');
        window.setTimeout(() => document.getElementById('gdpi-zone-chart')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
      },
      active: activeNav === 'form',
    },
  ];

  return <div className="space-y-5">
  <style>{adminCss}</style>
  {activeNav==='dashboard'&&<>
  <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
    <a href="https://isbm.ac.in/nande/how-to-apply" target="_blank" rel="noreferrer" className="text-teal-700 font-semibold">Admissions website ↗</a>
    <button onClick={handleSyncSheets} className="flex items-center gap-2"><RefreshCw size={15}/>Demo data · {lastSynced}</button>
  </div>
          {/* Clickable KPI Sparkline Cards */}
          <section className="adminStats grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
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
  </>}

          {/* DASHBOARD VIEW */}
          {activeNav === 'dashboard' && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
              {/* Specialization interest chart */}
              {!showGdpiCityChart && !showGdpiZoneChart && <div id="specialization-chart" className="xl:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 scroll-mt-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-base font-bold text-[#333333]">{showBranchComparison ? 'Selected vs. Unselected by Branch' : chartApplicantMode === 'selected' ? 'Selected Students by Branch' : chartApplicantMode === 'unselected' ? 'Unselected Students by Branch' : 'Specialization Interest'}</h3>
                    <p className="text-xs text-slate-500">Application counts by preferred branch</p>
                  </div></div>
                <div className="h-64 w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    {showBranchComparison ? <BarChart data={branchComparisonChartData} margin={{ top: 12, right: 16, left: -16, bottom: 8 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#333333' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#64748B' }} allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="selected" name="Selected students" fill="#00857C" radius={[5, 5, 0, 0]} />
                      <Bar dataKey="unselected" name="Unselected students" fill="#F39200" radius={[5, 5, 0, 0]} />
                    </BarChart> : <PieChart>
                      <Pie data={specializationChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={92} label={({ name, value }) => `${name}: ${value}`}>
                        {specializationChartData.map((entry, idx) => (
                          <Cell key={entry.name} fill={['#00857C', '#F39200', '#38B2A6', '#5470C6', '#E76F51'][idx % 5]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value} students`, 'Applications']} />
                    </PieChart>}
                  </ResponsiveContainer>
                </div>
                {showBranchComparison && <div className="grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 mt-2 text-center">
                  <div><div className="text-xl font-bold text-[#00857C]">{stats.selectedCount}</div><div className="text-xs text-slate-500">Selected</div></div>
                  <div><div className="text-xl font-bold text-[#F39200]">{applications.length - stats.selectedCount}</div><div className="text-xs text-slate-500">Unselected</div></div>
                  <div><div className="text-xl font-bold text-[#333333]">{applications.length}</div><div className="text-xs text-slate-500">All Applications</div></div>
                </div>}
              </div>}

              {showGdpiCityChart && <div id="gdpi-city-chart" className="xl:col-span-3 bg-white rounded-2xl border border-slate-200/80 p-5 scroll-mt-5">
                <div className="mb-4">
                  <h3 className="text-base font-bold text-[#333333]">GDPI Attendance by City</h3>
                  <p className="text-xs text-slate-500">Students appeared compared with scheduled capacity</p>
                </div>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={cityChartData} margin={{ top: 8, right: 12, left: -16, bottom: 4 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                      <XAxis dataKey="city" tick={{ fontSize: 11, fill: '#333333' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#64748B' }} allowDecimals={false} />
                      <Tooltip content={({ active, payload }) => active && payload?.length ? <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-lg text-xs"><div className="font-bold text-slate-800 mb-1">{payload[0].payload.city}</div><div className="text-[#00796F]">Appeared: {payload[0].payload.appeared}</div><div className="text-[#64748B]">Scheduled capacity: {payload[0].payload.capacity}</div><div className="text-[#D97706]">Remaining: {payload[0].payload.remaining}</div><div className="text-slate-600">Attendance rate: {payload[0].payload.attendanceRate}%</div></div> : null} />
                      <Legend />
                      <Bar dataKey="capacity" name="Scheduled capacity" fill="#CBD5E1" radius={[5, 5, 0, 0]} />
                      <Bar dataKey="appeared" name="Appeared" fill="#00857C" radius={[5, 5, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-slate-100 pt-4 mt-1 text-center">
                  <div><div className="text-xl font-bold text-[#00857C]">{cityChartData.reduce((sum, row) => sum + row.appeared, 0)}</div><div className="text-xs text-slate-500">Total appeared</div></div>
                  <div><div className="text-xl font-bold text-slate-600">{cityChartData.reduce((sum, row) => sum + row.capacity, 0)}</div><div className="text-xs text-slate-500">Total scheduled capacity</div></div>
                  <div><div className="text-xl font-bold text-[#D97706]">{cityChartData.reduce((sum, row) => sum + row.remaining, 0)}</div><div className="text-xs text-slate-500">Seats remaining</div></div>
                </div>
              </div>}

              {showGdpiZoneChart && <div id="gdpi-zone-chart" className="xl:col-span-3 bg-white rounded-2xl border border-slate-200/80 p-5 scroll-mt-5">
                <h3 className="text-base font-bold text-[#333333]">GDPI Locations by Zone</h3>
                <p className="text-xs text-slate-500 mb-4">GDPI locations grouped by zone</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {[
                    ['East', ['Jamshedpur', 'Ranchi', 'Patna', 'Kolkata', 'Bhubaneswar', 'Guwahati', 'Rourkela']],
                    ['North', ['Delhi', 'Lucknow', 'Kanpur', 'Jaipur', 'Varanasi', 'Chandigarh', 'Prayagraj']],
                    ['West', ['Indore', 'Bhopal', 'Mumbai', 'Raipur', 'Nagpur', 'Pune', 'Ahmedabad', 'Surat']],
                    ['South', ['Bangalore', 'Coimbatore', 'Trivendram', 'Cochin', 'Hyderabad', 'Chennai']],
                  ].map(([zone, cities]) => <div key={zone} className="rounded-xl border border-slate-200 bg-[#F7FAF9] p-4">
                    <h4 className="font-bold text-sm text-[#00685E] mb-2">{zone} Zone</h4>
                    <ul className="space-y-1 text-sm text-slate-700">{cities.map((city) => <li key={city}>{city}</li>)}</ul>
                  </div>)}
                </div>
              </div>}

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
          {(activeNav === 'applications' || activeNav === 'selected') && (
            <section className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#333333]">
                    {applicantListMode === 'unselected' ? 'Unselected Candidates' : applicantListMode === 'selected' || activeNav === 'selected' ? 'Selected Candidates' : 'Applications Directory'}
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
                    placeholder="Filter by applicant name..."
                    aria-label="Filter applications by applicant name"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00857C]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {[['all', 'All applicants'], ['selected', 'Selected students'], ['unselected', 'Unselected students']].map(([mode, label]) => (
                  <button key={mode} type="button" onClick={() => { setApplicantListMode(mode); setStatusFilter('All'); }} className={`px-3 py-1.5 rounded-full text-xs font-semibold ${applicantListMode === mode ? 'bg-[#00857C] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                    {label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="text-xs font-semibold text-slate-600">
                  Filter by city
                  <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} className="mt-1 block w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-[#333333]">
                    <option value="All">All cities</option>
                    {Object.values(ADMISSION_CITY_ZONES).flat().map((city) => <option key={city} value={city}>{city}</option>)}
                  </select>
                </label>
                <label className="text-xs font-semibold text-slate-600">
                  Filter by branch
                  <select value={specFilter} onChange={(e) => setSpecFilter(e.target.value)} className="mt-1 block w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-[#333333]">
                    {SPECIALIZATIONS.map((spec) => <option key={spec} value={spec}>{spec === 'All' ? 'All branches' : spec}</option>)}
                  </select>
                </label>
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                      <th className="py-2.5 px-3">ID &amp; Name</th>
                      <th className="py-2.5 px-3">Home City</th>
                      <th className="py-2.5 px-3">Campus City</th>
                      <th className="py-2.5 px-3">Academics (10/12/Grad)</th>
                      <th className="py-2.5 px-3">Exam</th>
                      <th className="py-2.5 px-3">Specialization</th>
                      <th className="py-2.5 px-3">Status (Slide)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredApplications.map((app) => (
                      <tr key={app.id} className="hover:bg-[#F7FAF9]">
                        <td data-label="Applicant" className="py-3 px-3">
                          <button type="button" onClick={() => downloadApplicationPdf(app)} title="Print or save application as PDF" className="font-semibold text-[#00857C] hover:underline text-left">{app.name}</button>
                          <div className="text-xs text-slate-400">{app.id}</div>
                          <div className="text-[11px] text-slate-500">Submitted: {formatSubmittedAt(app)}</div>
                          <button type="button" onClick={() => downloadApplicationJpg(app)} className="text-[11px] font-semibold text-[#00857C] hover:underline">Download JPG</button>
                        </td>
                        <td data-label="Home City" className="py-3 px-3">
                          <div className="font-medium text-[#00685E]">{app.city}</div>
                        </td>
                        <td data-label="Campus City" className="py-3 px-3">
                          <div className="font-medium text-[#00685E]">{app.campus}</div>
                        </td>
                        <td data-label="Education" className="py-3 px-3 text-xs text-slate-600">
                          {app.graduation} · {app.pct10}% / {app.pct12}% / {app.gradPct}%
                        </td>
                        <td data-label="Exam" className="py-3 px-3 text-xs">
                          <span className="font-semibold text-[#333333]">{app.exam}</span>{' '}
                          <span className="text-slate-500">({app.score}{app.examPct != null ? ` · ${app.examPct}%` : ''})</span>
                        </td>
                        <td data-label="Specialization" className="py-3 px-3 text-xs font-medium text-[#00857C]">
                          {app.specialization}
                        </td>
                        <td data-label="Status" className="py-3 px-3">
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
                        <button type="button" onClick={() => downloadApplicationPdf(app)} title="Print or save application as PDF" className="font-bold text-sm text-[#00857C] hover:underline text-left">{app.name}</button>
                        <div className="text-xs text-slate-500">{app.id}</div>
                        <div className="text-[11px] text-slate-500">Submitted: {formatSubmittedAt(app)}</div>
                        <button type="button" onClick={() => downloadApplicationJpg(app)} className="text-[11px] font-semibold text-[#00857C] hover:underline">Download JPG</button>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#E6F7F1] text-[#00685E]">
                        {app.specialization}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div><span className="text-slate-500">Home City</span><div className="font-medium text-[#00685E]">{app.city}</div></div>
                      <div><span className="text-slate-500">Campus City</span><div className="font-medium text-[#00685E]">{app.campus}</div></div>
                    </div>
                    <div className="text-xs text-slate-600">
                      {app.graduation} ({app.pct10}% / {app.pct12}% / {app.gradPct}%) · {app.exam} {app.score}{app.examPct != null ? ` · ${app.examPct}% marks` : ''}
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
                <section className="space-y-3">
                  <h4 className="text-sm font-bold text-[#00685E] border-b border-slate-100 pb-2">Applicant &amp; Entrance Exam Details</h4>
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
                    <label className="block text-xs font-semibold text-[#333333] mb-1.5">Applicant Photo (JPG, PNG, WebP; max 5 MB)</label>
                    <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFormPhoto(e.target.files?.[0] || null)} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm" />
                    {formPhoto && <div className="mt-1 text-xs text-slate-500">Selected: {formPhoto.name}</div>}
                  </div>
                </div>
                </section>

                <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 pt-4">
                  <div><label className="block text-xs font-semibold text-[#333333] mb-1.5">Entrance Exam</label><select value={formData.exam} onChange={(e) => setFormData({ ...formData, exam: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm">{EXAMS.map((ex) => <option key={ex} value={ex}>{ex}</option>)}</select></div>
                  <div><label className="block text-xs font-semibold text-[#333333] mb-1.5">Entrance Score / Percentile</label><input type="text" value={formData.score} onChange={(e) => setFormData({ ...formData, score: e.target.value })} placeholder="e.g. 88.4%ile" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00857C]" /></div>
                  <div><label className="block text-xs font-semibold text-[#333333] mb-1.5">Entrance Exam Marks (%)</label><input type="number" min="0" max="100" step="0.1" value={formData.examPct} onChange={(e) => setFormData({ ...formData, examPct: e.target.value })} placeholder="e.g. 78.5" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00857C]" /></div>
                </section>

                <section className="space-y-3 border-t border-slate-100 pt-4">
                  <h4 className="text-sm font-bold text-[#00685E] border-b border-slate-100 pb-2">Academic Record</h4>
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
                </section>

                <div className="border-t border-slate-100 pt-4">
                  <h4 className="text-sm font-bold text-[#00685E] mb-3">Programme Preferences &amp; Entrance Exam</h4>
                {/* Education and exam choices */}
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
                    <label className="block text-xs font-semibold text-[#333333] mb-1.5">Applicant Home City</label>
                    <select value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-[#00857C]">
                      {Object.entries(ADMISSION_CITY_ZONES).map(([zone, cities]) => <optgroup key={zone} label={`${zone} Zone`}>{cities.map((city) => <option key={city} value={city}>{city}</option>)}</optgroup>)}
                    </select>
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
                    <label className="block text-xs font-semibold text-[#333333] mb-1.5">Preferred Branch / Specialization</label>
                    <select value={formData.specialization} onChange={(e) => setFormData({ ...formData, specialization: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-[#00857C]">
                      {SPECIALIZATIONS.filter((spec) => spec !== 'All').map((spec) => <option key={spec} value={spec}>{spec}{spec === 'Logistics & Supply Chain Management' ? ' — Sci / Engg / B.Pharm' : ''}</option>)}
                    </select>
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

                {/* Add GDPI Slot Form */}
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
  </div>
}
