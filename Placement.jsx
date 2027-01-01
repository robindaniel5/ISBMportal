import Csv from './Csv'
import ProgrammeInfo from './ProgrammeInfo'
import placementCss from './placement.css?inline'
import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  Building2,
  GitBranch,
  Search,
  Bell,
  Plus,
  X,
  CheckCircle2,
  GraduationCap,
  Briefcase,
  MapPin,
  Calendar,
  Award,
  TrendingUp,
  ChevronRight,
  ArrowRight,
  XCircle,
  Menu,
  UserCheck,
  IndianRupee,
  ShieldCheck,
  Send,
  FileCheck2,
  Sparkles,
  Filter,
  Camera,
  Upload,
  RotateCcw,
  Trash2,
  LogOut,
  Lock,
  Mail,
  BookOpen,
  ScanFace,
  Bot,
  Clock,
  Download,
  FileText,
  Layers,
  ArrowUpDown,
  Trophy,
  Eye
} from 'lucide-react';


// ============================================================================
// BRAND COLOR PALETTE & CONSTANTS
// ============================================================================
const COLORS = {
  deepTeal: '#00857C',
  forestGreen: '#00685E',
  orange: '#F39200',
  charcoal: '#333333',
  limeGreen: '#A4D233',
  turquoise: '#38B2A6',
  lightBronze: '#A67C52',
  darkBrown: '#7A491E',
  white: '#FFFFFF',
  canvas: '#F7F9F9',
};

const CAMPUSES = [
  'Pune (Nande)',
  'Mulshi',
  'Delhi',
  'Kanpur',
  'Varanasi',
  'Indore',
  'Bhubaneswar',
  'Kolkata',
  'Patna',
  'Bangalore',
  'Chennai',
];

const SPECIALIZATIONS = [
  'Finance',
  'Marketing',
  'HR',
  'Business Analytics',
  'Supply Chain',
  'Media & Comm',
];

const MINORS = [
  'None',
  'Finance',
  'Marketing',
  'HR',
  'Business Analytics',
  'Supply Chain',
  'Media & Comm',
];

const SECTORS = [
  'BFSI & Investment',
  'Consulting',
  'FMCG',
  'IT & E-Commerce',
  'Manufacturing & Auto',
  'Media & Advertising',
];

const YEARS = [
  'All Years',
  '1st Year (Internship)',
  '2nd Year (Final Placement)',
];

const STAGES = ['Applied', 'Shortlisted', 'Interview', 'Offer Extended', 'Placed'];

// Helper: Format Major / Minor Academic Branch
const getBranchLabel = (student) => {
  if (!student) return '';
  if (student.minor && student.minor !== 'None' && student.minor !== student.specialization) {
    return `${student.specialization} / ${student.minor}`;
  }
  return student.specialization;
};

// Helper: Safe RFC-4180 CSV Export Utility
const exportToCSV = (filename, headers, rows) => {
  const escapeCell = (val) => {
    const str = val === null || val === undefined ? '' : String(val);
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const csvLines = [
    headers.map(escapeCell).join(','),
    ...rows.map((row) => row.map(escapeCell).join(',')),
  ];
  const blob = new Blob([csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// ============================================================================
// INITIAL MULTI-CAMPUS DATASET (24 STUDENTS, 12 DRIVES, 10 APPLICATIONS)
// ============================================================================
const INITIAL_STUDENTS = [
  // 2nd Year (Final Placement)
  { id: 'S001', rollNo: 'ISBM26-001', name: 'Meera Nair', campus: 'Pune (Nande)', year: '2nd Year (Final Placement)', specialization: 'Finance', minor: 'Business Analytics', cgpa: 5.55, email: 'meera.nair@isbm.ac.in', phone: '+91 98201 44512', status: 'Placed', placedCompany: 'Goldman Sachs', placedSector: 'BFSI & Investment', packageVal: 22.5, skills: ['Corporate Finance', 'Bloomberg', 'DCF Modeling', 'Python'] },
  { id: 'S002', rollNo: 'PGDM26-041', name: 'Aarav Sharma', campus: 'Pune (Nande)', year: '2nd Year (Final Placement)', specialization: 'Marketing', minor: 'Business Analytics', cgpa: 5.16, email: 'aarav.sharma@example.edu', phone: '+91 98201 99012', status: 'Interviewing', placedCompany: null, placedSector: null, packageVal: null, skills: ['Power BI', 'Python', 'SQL', 'Business Strategy'] },
  { id: 'S003', rollNo: 'ISBM27-101', name: 'Riya Deshmukh', campus: 'Mulshi', year: '1st Year (Internship)', specialization: 'Marketing', minor: 'HR', cgpa: 5.22, email: 'riya.d@isbm.ac.in', phone: '+91 98202 11223', status: 'Shortlisted', placedCompany: null, placedSector: null, packageVal: null, skills: ['Market Research', 'SEO', 'Canva', 'Consumer Behavior'] },
  { id: 'S004', rollNo: 'ISBM26-003', name: 'Siddharth Verma', campus: 'Mulshi', year: '2nd Year (Final Placement)', specialization: 'Marketing', minor: 'Finance', cgpa: 5.16, email: 'siddharth.v@isbm.ac.in', phone: '+91 98201 88321', status: 'Placed', placedCompany: 'Hindustan Unilever', placedSector: 'FMCG', packageVal: 19.0, skills: ['Brand Strategy', 'Consumer Insights', 'GTM'] },
  { id: 'S005', rollNo: 'ISBM26-004', name: 'Anjali Deshpande', campus: 'Bangalore', year: '2nd Year (Final Placement)', specialization: 'Business Analytics', minor: 'None', cgpa: 5.46, email: 'anjali.d@isbm.ac.in', phone: '+91 98201 55410', status: 'Placed', placedCompany: 'ZS Associates', placedSector: 'Consulting', packageVal: 16.5, skills: ['SQL', 'Tableau', 'Python', 'Predictive Analytics'] },
  { id: 'S006', rollNo: 'ISBM26-005', name: 'Kabir Malhotra', campus: 'Delhi', year: '2nd Year (Final Placement)', specialization: 'Finance', minor: 'Marketing', cgpa: 5.04, email: 'kabir.m@isbm.ac.in', phone: '+91 98201 66789', status: 'Placed', placedCompany: 'Deloitte India', placedSector: 'Consulting', packageVal: 14.5, skills: ['Risk Advisory', 'Financial Analysis', 'SAP'] },
  { id: 'S007', rollNo: 'ISBM26-006', name: 'Priya Menon', campus: 'Chennai', year: '2nd Year (Final Placement)', specialization: 'HR', minor: 'Marketing', cgpa: 4.98, email: 'priya.m@isbm.ac.in', phone: '+91 98201 33421', status: 'Placed', placedCompany: 'Asian Paints', placedSector: 'FMCG', packageVal: 15.0, skills: ['Talent Acquisition', 'HR Analytics', 'Org Design'] },
  { id: 'S008', rollNo: 'ISBM26-007', name: 'Rohan Joshi', campus: 'Indore', year: '2nd Year (Final Placement)', specialization: 'Marketing', minor: 'None', cgpa: 4.77, email: 'rohan.j@isbm.ac.in', phone: '+91 98201 77654', status: 'Interviewing', placedCompany: null, placedSector: null, packageVal: null, skills: ['B2B Sales', 'CRM', 'Market Research'] },
  { id: 'S009', rollNo: 'ISBM26-008', name: 'Sneha Chatterjee', campus: 'Kolkata', year: '2nd Year (Final Placement)', specialization: 'Media & Comm', minor: 'Marketing', cgpa: 5.31, email: 'sneha.c@isbm.ac.in', phone: '+91 98201 22398', status: 'Placed', placedCompany: 'Ogilvy India', placedSector: 'Media & Advertising', packageVal: 12.8, skills: ['Media Planning', 'PR Strategy', 'Content Marketing'] },
  { id: 'S010', rollNo: 'ISBM26-009', name: 'Vikramaditya Rao', campus: 'Kanpur', year: '2nd Year (Final Placement)', specialization: 'Supply Chain', minor: 'Business Analytics', cgpa: 4.89, email: 'vikram.r@isbm.ac.in', phone: '+91 98201 11987', status: 'Shortlisted', placedCompany: null, placedSector: null, packageVal: null, skills: ['Logistics', 'SAP MM', 'Lean Six Sigma'] },
  { id: 'S011', rollNo: 'ISBM26-010', name: 'Neha Sharma', campus: 'Varanasi', year: '2nd Year (Final Placement)', specialization: 'HR', minor: 'Finance', cgpa: 4.62, email: 'neha.s@isbm.ac.in', phone: '+91 98201 44876', status: 'Unplaced', placedCompany: null, placedSector: null, packageVal: null, skills: ['Employee Engagement', 'L&D', 'HRIS'] },
  { id: 'S012', rollNo: 'ISBM26-011', name: 'Devansh Patel', campus: 'Bhubaneswar', year: '2nd Year (Final Placement)', specialization: 'Media & Comm', minor: 'None', cgpa: 4.71, email: 'devansh.p@isbm.ac.in', phone: '+91 98201 99123', status: 'Unplaced', placedCompany: null, placedSector: null, packageVal: null, skills: ['Brand Comms', 'Social Media', 'Copywriting'] },
  { id: 'S013', rollNo: 'ISBM26-012', name: 'Ishita Banerjee', campus: 'Kolkata', year: '2nd Year (Final Placement)', specialization: 'Business Analytics', minor: 'Finance', cgpa: 5.37, email: 'ishita.b@isbm.ac.in', phone: '+91 98201 66234', status: 'Placed', placedCompany: 'Bain & Company', placedSector: 'Consulting', packageVal: 21.0, skills: ['R', 'SQL', 'Data Visualization', 'Consulting'] },
  { id: 'S014', rollNo: 'ISBM26-013', name: 'Aditya Prakash', campus: 'Patna', year: '2nd Year (Final Placement)', specialization: 'Supply Chain', minor: 'None', cgpa: 5.10, email: 'aditya.p@isbm.ac.in', phone: '+91 98201 77412', status: 'Placed', placedCompany: 'Deloitte India', placedSector: 'Consulting', packageVal: 14.5, skills: ['Operations', 'Inventory Opt', 'Tableau'] },
  // 1st Year (Internship)
  { id: 'S015', rollNo: 'ISBM27-102', name: 'Arjun Nair', campus: 'Pune (Nande)', year: '1st Year (Internship)', specialization: 'Finance', minor: 'None', cgpa: 5.43, email: 'arjun.n@isbm.ac.in', phone: '+91 98202 22334', status: 'Placed', placedCompany: 'JPMorgan Chase', placedSector: 'BFSI & Investment', packageVal: 75, skills: ['Financial Modeling', 'Excel VBA', 'Equity Research'] },
  { id: 'S016', rollNo: 'ISBM27-103', name: 'Tanvi Gupta', campus: 'Delhi', year: '1st Year (Internship)', specialization: 'Business Analytics', minor: 'Marketing', cgpa: 5.28, email: 'tanvi.g@isbm.ac.in', phone: '+91 98202 33445', status: 'Placed', placedCompany: 'Amazon India', placedSector: 'IT & E-Commerce', packageVal: 80, skills: ['Python', 'SQL', 'Power BI', 'Statistics'] },
  { id: 'S017', rollNo: 'ISBM27-104', name: 'Karan Singh', campus: 'Kanpur', year: '1st Year (Internship)', specialization: 'Supply Chain', minor: 'Business Analytics', cgpa: 4.86, email: 'karan.s@isbm.ac.in', phone: '+91 98202 44556', status: 'Placed', placedCompany: 'Flipkart', placedSector: 'IT & E-Commerce', packageVal: 55, skills: ['Supply Chain', 'Excel', 'Warehouse Ops'] },
  { id: 'S018', rollNo: 'ISBM27-105', name: 'Shreya Tiwari', campus: 'Varanasi', year: '1st Year (Internship)', specialization: 'HR', minor: 'Business Analytics', cgpa: 4.95, email: 'shreya.t@isbm.ac.in', phone: '+91 98202 55667', status: 'Placed', placedCompany: 'Tata Motors', placedSector: 'Manufacturing & Auto', packageVal: 40, skills: ['Recruitment', 'HR Ops', 'MS Office'] },
  { id: 'S019', rollNo: 'ISBM27-106', name: 'Pranav Joshi', campus: 'Indore', year: '1st Year (Internship)', specialization: 'Finance', minor: 'Marketing', cgpa: 5.07, email: 'pranav.j@isbm.ac.in', phone: '+91 98202 66778', status: 'Placed', placedCompany: 'ICICI Bank', placedSector: 'BFSI & Investment', packageVal: 45, skills: ['Credit Analysis', 'Banking', 'Accounting'] },
  { id: 'S020', rollNo: 'ISBM27-107', name: 'Ananya Mohanty', campus: 'Bhubaneswar', year: '1st Year (Internship)', specialization: 'Marketing', minor: 'HR', cgpa: 5.13, email: 'ananya.m@isbm.ac.in', phone: '+91 98202 77889', status: 'Placed', placedCompany: 'ITC Limited', placedSector: 'FMCG', packageVal: 50, skills: ['FMCG Sales', 'Brand Audit', 'Analytics'] },
  { id: 'S021', rollNo: 'ISBM27-108', name: 'Sourav Sen', campus: 'Kolkata', year: '1st Year (Internship)', specialization: 'Media & Comm', minor: 'Marketing', cgpa: 4.74, email: 'sourav.s@isbm.ac.in', phone: '+91 98202 88990', status: 'Shortlisted', placedCompany: null, placedSector: null, packageVal: null, skills: ['Digital PR', 'Storytelling', 'Social Media'] },
  { id: 'S022', rollNo: 'ISBM27-109', name: 'Rishabh Kumar', campus: 'Patna', year: '1st Year (Internship)', specialization: 'Business Analytics', minor: 'Finance', cgpa: 5.01, email: 'rishabh.k@isbm.ac.in', phone: '+91 98202 99001', status: 'Interviewing', placedCompany: null, placedSector: null, packageVal: null, skills: ['SQL', 'Tableau', 'Excel'] },
  { id: 'S023', rollNo: 'ISBM27-110', name: 'Divya Krishnan', campus: 'Bangalore', year: '1st Year (Internship)', specialization: 'HR', minor: 'Business Analytics', cgpa: 5.49, email: 'divya.k@isbm.ac.in', phone: '+91 98202 10112', status: 'Placed', placedCompany: 'Amazon India', placedSector: 'IT & E-Commerce', packageVal: 80, skills: ['People Analytics', 'Python', 'SQL'] },
  { id: 'S024', rollNo: 'ISBM27-111', name: 'Karthik Subramanian', campus: 'Chennai', year: '1st Year (Internship)', specialization: 'HR', minor: 'None', cgpa: 4.83, email: 'karthik.s@isbm.ac.in', phone: '+91 98202 20223', status: 'Unplaced', placedCompany: null, placedSector: null, packageVal: null, skills: ['Operations', 'HRBP', 'ERP'] },
];

const INITIAL_DRIVES = [
  { id: 'D001', company: 'Goldman Sachs', sector: 'BFSI & Investment', tier: 'Dream', track: '2nd Year (Final Placement)', role: 'Investment Banking Analyst', packageVal: 22.5, minCgpa: 4, branches: ['Finance', 'Business Analytics'], campuses: ['Pune (Nande)', 'Bangalore', 'Delhi', 'Kolkata'], date: '2027-01-12', applicants: 24, jd: 'Build DCF/LBO financial valuation models, prepare M&A pitchbooks, conduct sector research on Indian & global equity markets, and collaborate with senior bankers on live deal execution. Selection: Online Quant Test + 2 Technical Rounds + VP Interview.' },
  { id: 'D002', company: 'Bain & Company', sector: 'Consulting', tier: 'Dream', track: '2nd Year (Final Placement)', role: 'Associate Consultant', packageVal: 21.0, minCgpa: 3, branches: ['Finance', 'Marketing', 'Business Analytics'], campuses: ['Pune (Nande)', 'Mulshi', 'Delhi', 'Kolkata', 'Bangalore'], date: '2027-01-18', applicants: 31, jd: 'Drive end-to-end client strategy workstreams, structure ambiguous business problems, run financial & market sizing analyses, and present C-suite recommendations. Selection: Case Study Screening + 3 Case Interviews.' },
  { id: 'D003', company: 'Deloitte India', sector: 'Consulting', tier: 'Tier-1', track: '2nd Year (Final Placement)', role: 'Strategy & Ops Consultant', packageVal: 14.5, minCgpa: 3, branches: ['Finance', 'Business Analytics', 'Marketing', 'Supply Chain', 'HR'], campuses: [...CAMPUSES], date: '2027-01-20', applicants: 42, jd: 'Lead enterprise transformation, supply chain optimization, risk advisory, and digital finance engagements for Fortune 500 clients across India. Selection: Aptitude Test + Group Discussion + Technical & HR Interview.' },
  { id: 'D004', company: 'Hindustan Unilever', sector: 'FMCG', tier: 'Dream', track: '2nd Year (Final Placement)', role: 'Management Trainee - Marketing', packageVal: 19.0, minCgpa: 3, branches: ['Marketing', 'Media & Comm'], campuses: ['Pune (Nande)', 'Mulshi', 'Indore', 'Delhi', 'Chennai'], date: '2027-01-22', applicants: 28, jd: 'Own regional brand P&L, design omnichannel GTM campaigns, manage distributor territories, and translate rural/urban consumer insights into product launches. Selection: Case Competition + Panel Interview.' },
  { id: 'D005', company: 'Asian Paints', sector: 'FMCG', tier: 'Tier-1', track: '2nd Year (Final Placement)', role: 'HR Business Partner', packageVal: 15.0, minCgpa: 3, branches: ['HR', 'Marketing'], campuses: ['Chennai', 'Pune (Nande)', 'Varanasi', 'Bhubaneswar', 'Patna'], date: '2027-01-26', applicants: 19, jd: 'Partner with sales & manufacturing plant leaders on workforce planning, performance management, industrial relations, and HR analytics dashboards. Selection: Psychometric Test + GD + HR Panel.' },
  { id: 'D006', company: 'Ogilvy India', sector: 'Media & Advertising', tier: 'Tier-2', track: '2nd Year (Final Placement)', role: 'Account Strategist', packageVal: 12.8, minCgpa: 3, branches: ['Media & Comm', 'Marketing'], campuses: ['Kolkata', 'Pune (Nande)', 'Bhubaneswar', 'Delhi'], date: '2027-02-02', applicants: 16, jd: 'Manage integrated digital & ATL advertising accounts, craft creative briefs, measure campaign ROI, and pitch brand positioning concepts to marquee clients. Selection: Portfolio Review + Creative Assignment + Interview.' },
  { id: 'D007', company: 'ZS Associates', sector: 'Consulting', tier: 'Tier-1', track: '2nd Year (Final Placement)', role: 'Decision Analytics Associate', packageVal: 16.5, minCgpa: 3, branches: ['Business Analytics', 'Finance'], campuses: ['Pune (Nande)', 'Bangalore', 'Delhi', 'Indore'], date: '2027-02-05', applicants: 29, jd: 'Develop SQL/Python predictive models, sales-force effectiveness dashboards, and commercial analytics solutions for global healthcare and tech clients. Selection: Online SQL/Case Test + Case Interview + EBI.' },
  { id: 'D008', company: 'Amazon India', sector: 'IT & E-Commerce', tier: 'Dream', track: '1st Year (Internship)', role: 'Business Analyst Intern', packageVal: 80, minCgpa: 3, branches: ['Business Analytics', 'Supply Chain', 'Marketing', 'HR'], campuses: ['Pune (Nande)', 'Mulshi', 'Delhi', 'Bangalore', 'Patna'], date: '2027-01-15', applicants: 35, jd: '8-week summer internship analyzing fulfillment KPIs, customer conversion funnels, and workforce metrics using SQL, Python, and QuickSight. High PPO conversion opportunity. Selection: SQL Assessment + 2 Leadership Principle Interviews.' },
  { id: 'D009', company: 'JPMorgan Chase', sector: 'BFSI & Investment', tier: 'Dream', track: '1st Year (Internship)', role: 'Summer Finance Intern', packageVal: 75, minCgpa: 3, branches: ['Finance', 'Business Analytics'], campuses: ['Pune (Nande)', 'Mulshi', 'Indore', 'Bangalore'], date: '2027-01-19', applicants: 22, jd: 'Support corporate treasury, credit risk modeling, and equity research desks over an 8-week live project in Mumbai/Bangalore. Selection: HireVue + Technical Finance Round.' },
  { id: 'D010', company: 'Flipkart', sector: 'IT & E-Commerce', tier: 'Tier-1', track: '1st Year (Internship)', role: 'Supply Chain Intern', packageVal: 55, minCgpa: 3, branches: ['Supply Chain', 'Business Analytics', 'Marketing'], campuses: ['Kanpur', 'Mulshi', 'Bangalore', 'Chennai', 'Patna'], date: '2027-01-24', applicants: 27, jd: 'Optimize last-mile hub routing, inventory placement, and seller SLA turnaround across regional fulfillment centers. Selection: Case Study + Operations Manager Interview.' },
  { id: 'D011', company: 'ITC Limited', sector: 'FMCG', tier: 'Tier-1', track: '1st Year (Internship)', role: 'Summer Brand Intern', packageVal: 50, minCgpa: 3, branches: ['Marketing', 'Media & Comm', 'HR'], campuses: ['Mulshi', 'Bhubaneswar', 'Kolkata', 'Indore', 'Pune (Nande)'], date: '2027-01-28', applicants: 21, jd: 'Conduct retail market audits, consumer pricing studies, and trade marketing activation for ITC Foods & Personal Care portfolios. Selection: GD + Personal Interview.' },
  { id: 'D012', company: 'Tata Motors', sector: 'Manufacturing & Auto', tier: 'Tier-2', track: '1st Year (Internship)', role: 'HR & Operations Intern', packageVal: 40, minCgpa: 3, branches: ['HR', 'Supply Chain'], campuses: ['Varanasi', 'Kanpur', 'Pune (Nande)', 'Chennai'], date: '2027-02-04', applicants: 18, jd: 'Work on EV plant talent mapping, employee engagement surveys, and lean manufacturing training programs. Selection: Aptitude Test + HR Interview.' },
];

const INITIAL_APPLICATIONS = [
  { id: 'A001', studentId: 'S002', driveId: 'D002', stage: 'Shortlisted', updatedAt: 'Dec 29, 2026' },
  { id: 'A002', studentId: 'S002', driveId: 'D003', stage: 'Interview', updatedAt: 'Dec 30, 2026' },
  { id: 'A003', studentId: 'S008', driveId: 'D004', stage: 'Interview', updatedAt: 'Dec 30, 2026' },
  { id: 'A004', studentId: 'S010', driveId: 'D003', stage: 'Offer Extended', updatedAt: 'Dec 31, 2026' },
  { id: 'A005', studentId: 'S011', driveId: 'D005', stage: 'Applied', updatedAt: 'Dec 31, 2026' },
  { id: 'A006', studentId: 'S003', driveId: 'D011', stage: 'Shortlisted', updatedAt: 'Dec 30, 2026' },
  { id: 'A007', studentId: 'S021', driveId: 'D011', stage: 'Applied', updatedAt: 'Dec 31, 2026' },
  { id: 'A008', studentId: 'S022', driveId: 'D008', stage: 'Interview', updatedAt: 'Dec 31, 2026' },
  { id: 'A009', studentId: 'S001', driveId: 'D001', stage: 'Placed', updatedAt: 'Dec 20, 2026' },
  { id: 'A010', studentId: 'S015', driveId: 'D009', stage: 'Placed', updatedAt: 'Dec 22, 2026' },
];

const INITIAL_NOTIFICATIONS = [
  { id: 1, title: 'Deloitte India Shortlist Out', desc: 'Pune (Nande) & Bangalore candidates moved to Interview round.', time: '12m ago', unread: true, color: COLORS.orange },
  { id: 2, title: 'New Final Placement Accepted!', desc: 'Meera Nair (Pune Nande) accepted Goldman Sachs (₹22.5 LPA).', time: '1h ago', unread: true, color: COLORS.limeGreen },
  { id: 3, title: 'Summer Internship Drive Live', desc: 'Amazon India opened 1st Year Internship for Mulshi, Delhi & Bangalore.', time: '3h ago', unread: false, color: COLORS.deepTeal },
];

// ============================================================================
// HELPER FUNCTIONS & SUB-COMPONENTS
// ============================================================================
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

const validateAndReadImage = (file, onSuccess, onError) => {
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    onError('Please select a valid image file (PNG, JPG, SVG, or WebP).');
    return;
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    onError('Image size must be under 5MB.');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => onSuccess(reader.result);
  reader.onerror = () => onError('Failed to read image file.');
  reader.readAsDataURL(file);
};

const ISBMCrest = ({ customLogo, size = 'md' }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const logoSrc = customLogo || '/logo.jpg';

  useEffect(() => {
    setImgFailed(false);
  }, [customLogo]);

  const boxClass =
    size === 'lg'
      ? 'w-14 h-14 rounded-2xl p-1.5'
      : 'w-10 h-10 rounded-xl p-1';

  return (
    <div className={`${boxClass} bg-white flex items-center justify-center shadow-sm shrink-0 overflow-hidden`}>
      {!imgFailed ? (
        <img
          src={logoSrc}
          alt="ISB&M Institute Logo"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 12C6 10.8954 6.89543 10 8 10H18C19.1046 10 20 10.8954 20 12V30C20 28.8954 19.1046 28 18 28H8C6.89543 28 6 28.8954 6 30V12Z" stroke="#F39200" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M34 12C34 10.8954 33.1046 10 32 10H22C20.8954 10 20 10.8954 20 12V30C20 28.8954 20.8954 28 22 28H32C33.1046 28 34 28.8954 34 30V12Z" stroke="#F39200" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="20" cy="6" r="2.5" fill="#00857C" />
          <path d="M10 15H16M10 19H16M24 15H30M24 19H30" stroke="#00857C" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
};

const StudentAvatar = ({ student, size = 'sm', lightBg = false }) => {
  const sizeClasses = {
    xs: 'w-7 h-7 text-[10px]',
    sm: 'w-9 h-9 text-xs',
    md: 'w-11 h-11 text-sm',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-16 h-16 text-xl',
  };
  const initials = (student?.name || 'ST')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  if (student?.photo) {
    return (
      <img
        src={student.photo}
        alt={student.name || 'Student'}
        className={`${sizeClasses[size] || sizeClasses.sm} rounded-full object-cover shrink-0 border-2 ${
          lightBg ? 'border-white/80' : 'border-teal-600/20'
        } shadow-xs`}
      />
    );
  }

  return (
    <div
      className={`${sizeClasses[size] || sizeClasses.sm} rounded-full font-extrabold flex items-center justify-center shrink-0 shadow-xs`}
      style={
        lightBg
          ? { backgroundColor: COLORS.white, color: COLORS.forestGreen }
          : { backgroundColor: 'rgba(0, 133, 124, 0.14)', color: COLORS.deepTeal }
      }
    >
      {initials}
    </div>
  );
};

const StatusBadge = ({ status }) => {
  if (status === 'Placed') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: 'rgba(164, 210, 51, 0.28)', color: COLORS.forestGreen }}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS.limeGreen }} />
        Placed
      </span>
    );
  }
  if (status === 'Interviewing') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: 'rgba(243, 146, 0, 0.16)', color: COLORS.darkBrown }}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS.orange }} />
        Interviewing
      </span>
    );
  }
  if (status === 'Shortlisted') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: 'rgba(56, 178, 166, 0.18)', color: COLORS.deepTeal }}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS.turquoise }} />
        Shortlisted
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-500">
      <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
      {status}
    </span>
  );
};

const TierBadge = ({ tier }) => {
  if (tier === 'Dream') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold text-white shadow-xs" style={{ backgroundColor: COLORS.orange }}>
        <Sparkles className="w-3 h-3" /> Dream
      </span>
    );
  }
  if (tier === 'Tier-1') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold text-white shadow-xs" style={{ backgroundColor: COLORS.lightBronze }}>
        <Award className="w-3 h-3" /> Tier-1
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold" style={{ backgroundColor: 'rgba(56, 178, 166, 0.2)', color: COLORS.forestGreen }}>
      Tier-2
    </span>
  );
};

const TrackBadge = ({ track }) => {
  const isIntern = track.includes('Internship');
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold"
      style={{
        backgroundColor: isIntern ? 'rgba(56, 178, 166, 0.18)' : 'rgba(0, 133, 124, 0.12)',
        color: isIntern ? COLORS.forestGreen : COLORS.deepTeal,
      }}
    >
      {isIntern ? '1st Yr Internship' : '2nd Yr Final'}
    </span>
  );
};


const cache = {}
function usePlacementData(key, initial){
  const storageKey='isbm_placement_'+key
  const [data,setData]=useState(()=>{
    if(cache[key]!==undefined)return cache[key]
    try { const saved=JSON.parse(localStorage.getItem(storageKey)||'null'); if(saved!==null)return saved; } catch {}
    return typeof initial==='function'?initial():initial
  })
  useEffect(()=>{cache[key]=data;try{localStorage.setItem(storageKey,JSON.stringify(data))}catch{}},[data,key,storageKey])
  return [data,setData]
}
export default function Placement({specialization,teacher,account,progress,term,studentAccount=null}){
 const canManage=account==='admin'
 const role=account==='student'?'student':'admin'
 const authUser={name:{admin:'Placement Admin',faculty:teacher,student:'Aarav Sharma'}[account],role:account}
 const [activeTab,setActiveTab]=useState(role==='student'?'student-home':'dashboard')


  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Global Filters
  const [directoryCampus,setSelectedCampus]=useState('All Campuses')
  const selectedCampus=activeTab==='dashboard'?'Pune (Nande)':directoryCampus
  const [selectedYear, setSelectedYear] = useState('All Years');
  const [selectedSector, setSelectedSector] = useState('All Sectors');
  const [selectedCompanyFilter, setSelectedCompanyFilter] = useState('All Companies');
  const [searchQuery, setSearchQuery] = useState('');

  // Directory & Drives Sub-filters / Sorting
  const [specFilter, setSpecFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [studentSortBy, setStudentSortBy] = useState('package_desc');
  const [driveSortBy, setDriveSortBy] = useState('package_desc');
  const [jdModalDrive, setJdModalDrive] = useState(null);

  // Data State (with localStorage persistence for images)
  const [instituteLogo, setInstituteLogo] = useState(() => {
    try {
      return localStorage.getItem('isbm_institute_logo') || null;
    } catch {
      return null;
    }
  });
  const [logoMenuOpen, setLogoMenuOpen] = useState(false);

  const [rawStudents, setStudents] = usePlacementData('students', () => {
    try {
      const savedPhotos = JSON.parse(localStorage.getItem('isbm_student_photos') || '{}');
      return INITIAL_STUDENTS.map((s) => ({ ...s, photo: savedPhotos[s.id] || null }));
    } catch {
      return INITIAL_STUDENTS.map((s) => ({ ...s, photo: null }));
    }
  });
  const students=useMemo(()=>rawStudents.map(s=>s.id==='S002'?{...s,specialization:specialization.major,minor:specialization.minor,cgpa:Number(progress.gpa)}:s),[rawStudents,progress.gpa,specialization.major,specialization.minor])
  const [drives, setDrives] = usePlacementData('drives', INITIAL_DRIVES);
  const [applications, setApplications] = usePlacementData('applications', INITIAL_APPLICATIONS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  // File Input Refs
  const logoInputRef = useRef(null);
  const newStudentPhotoRef = useRef(null);
  const drawerPhotoRef = useRef(null);
  const studentViewPhotoRef = useRef(null);

  // Student View Demo Switcher (S002 = 2nd Yr Final, S003 = 1st Yr Internship)
  const demoStudentId='S002'

  // Modals, Drawer, Notifications, Toasts
  const [notifOpen, setNotifOpen] = useState(false);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [showAddDrive, setShowAddDrive] = useState(false);
  const [selectedStudentDrawerId, setSelectedStudentDrawerId] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Form States
  const [newStudent, setNewStudent] = useState({
    name: '',
    rollNo: '',
    campus: 'Pune (Nande)',
    year: '2nd Year (Final Placement)',
    specialization: 'Finance',
    minor: 'Marketing',
    cgpa: '4.2',
    skills: 'Financial Modeling, Excel, SQL',
    status: 'Unplaced',
    photo: null,
  });

  const [newDrive, setNewDrive] = useState({
    company: '',
    sector: 'Consulting',
    role: '',
    tier: 'Dream',
    track: '2nd Year (Final Placement)',
    packageVal: '16.0',
    minCgpa: '3.0',
    campuses: ['Pune (Nande)', 'Mulshi', 'Bangalore', 'Delhi'],
    branches: ['Finance', 'Marketing', 'Business Analytics'],
    date: '2027-02-12',
    jd: 'End-to-end business analysis, stakeholder management, and strategic execution. Selection process: Aptitude Test + Case Study + Personal Interview.',
  });

  const addToast = (message, tone = 'teal') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  // ============================================================================
  // IMAGE UPLOAD HANDLERS (INSTITUTE LOGO & STUDENT PHOTOS)
  // ============================================================================
  const persistStudentPhoto = (studentId, dataUrl) => {
    try {
      const saved = JSON.parse(localStorage.getItem('isbm_student_photos') || '{}');
      if (dataUrl) {
        saved[studentId] = dataUrl;
      } else {
        delete saved[studentId];
      }
      localStorage.setItem('isbm_student_photos', JSON.stringify(saved));
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  const handleInstituteLogoChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    validateAndReadImage(
      file,
      (dataUrl) => {
        setInstituteLogo(dataUrl);
        try {
          localStorage.setItem('isbm_institute_logo', dataUrl);
        } catch {
          // Ignore storage quota errors
        }
        setLogoMenuOpen(false);
        addToast('Institute logo updated successfully!', 'lime');
      },
      (err) => addToast(err, 'orange')
    );
  };

  const handleResetInstituteLogo = () => {
    setInstituteLogo(null);
    try {
      localStorage.removeItem('isbm_institute_logo');
    } catch {
      // Ignore
    }
    setLogoMenuOpen(false);
    addToast('Institute logo reset to default ISB&M crest.');
  };

  const handleUpdateStudentPhoto = (studentId, e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    validateAndReadImage(
      file,
      (dataUrl) => {
        setStudents((prev) =>
          prev.map((s) => (s.id === studentId ? { ...s, photo: dataUrl } : s))
        );
        persistStudentPhoto(studentId, dataUrl);
        addToast('Student profile photo updated!', 'lime');
      },
      (err) => addToast(err, 'orange')
    );
  };

  const handleRemoveStudentPhoto = (studentId) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, photo: null } : s))
    );
    persistStudentPhoto(studentId, null);
    addToast('Profile photo removed.');
  };

  const handleNewStudentPhotoChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    validateAndReadImage(
      file,
      (dataUrl) => {
        setNewStudent((prev) => ({ ...prev, photo: dataUrl }));
        addToast('Photo attached to new student form.', 'teal');
      },
      (err) => addToast(err, 'orange')
    );
  };

  // ============================================================================
  // COMPUTED FILTERED DATASETS & LIVE ANALYTICS
  // ============================================================================
  const allCompanyNames = useMemo(() => {
    const set = new Set([
      ...drives.map((d) => d.company),
      ...students.map((s) => s.placedCompany).filter(Boolean),
    ]);
    return Array.from(set).sort();
  }, [drives, students]);

  const allBranchCombos = useMemo(() => {
    const set = new Set(students.map((s) => getBranchLabel(s)));
    return Array.from(set).sort();
  }, [students]);

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return students.filter((s) => {
      const branchLabel = getBranchLabel(s);
      const matchCampus = selectedCampus === 'All Campuses' || s.campus === selectedCampus;
      const matchYear = selectedYear === 'All Years' || s.year === selectedYear;
      const matchSector =
        selectedSector === 'All Sectors' ||
        s.placedSector === selectedSector ||
        applications.some((a) => {
          if (a.studentId !== s.id) return false;
          const d = drives.find((dr) => dr.id === a.driveId);
          return d?.sector === selectedSector;
        });
      const matchCompany =
        selectedCompanyFilter === 'All Companies' ||
        s.placedCompany === selectedCompanyFilter ||
        applications.some((a) => {
          if (a.studentId !== s.id) return false;
          const d = drives.find((dr) => dr.id === a.driveId);
          return d?.company === selectedCompanyFilter;
        });
      const matchSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.rollNo.toLowerCase().includes(q) ||
        s.campus.toLowerCase().includes(q) ||
        branchLabel.toLowerCase().includes(q) ||
        (s.placedSector && s.placedSector.toLowerCase().includes(q)) ||
        (s.placedCompany && s.placedCompany.toLowerCase().includes(q));
      return matchCampus && matchYear && matchSector && matchCompany && matchSearch;
    });
  }, [students, drives, applications, selectedCampus, selectedYear, selectedSector, selectedCompanyFilter, searchQuery]);

  const sortedDirectoryStudents = useMemo(() => {
    const list = filteredStudents.filter((s) => {
      const branchLabel = getBranchLabel(s);
      const matchBranch =
        specFilter === 'All' ||
        branchLabel === specFilter ||
        s.specialization === specFilter ||
        s.minor === specFilter;
      const matchStatus = statusFilter === 'All' || s.status === statusFilter;
      return matchBranch && matchStatus;
    });
    return [...list].sort((a, b) => {
      if (studentSortBy === 'package_desc') return (Number(b.packageVal) || 0) - (Number(a.packageVal) || 0);
      if (studentSortBy === 'cgpa_desc') return b.cgpa - a.cgpa;
      if (studentSortBy === 'sector') return (a.placedSector || 'zzz').localeCompare(b.placedSector || 'zzz');
      if (studentSortBy === 'company') return (a.placedCompany || 'zzz').localeCompare(b.placedCompany || 'zzz');
      if (studentSortBy === 'branch') return getBranchLabel(a).localeCompare(getBranchLabel(b));
      return a.name.localeCompare(b.name);
    });
  }, [filteredStudents, specFilter, statusFilter, studentSortBy]);

  const filteredDrives = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = drives.filter((d) => {
      const matchCampus = selectedCampus === 'All Campuses' || d.campuses.includes(selectedCampus);
      const matchYear = selectedYear === 'All Years' || d.track === selectedYear;
      const matchSector = selectedSector === 'All Sectors' || d.sector === selectedSector;
      const matchCompany = selectedCompanyFilter === 'All Companies' || d.company === selectedCompanyFilter;
      const matchSearch =
        !q ||
        d.company.toLowerCase().includes(q) ||
        d.sector.toLowerCase().includes(q) ||
        d.role.toLowerCase().includes(q) ||
        d.tier.toLowerCase().includes(q) ||
        (d.jd && d.jd.toLowerCase().includes(q)) ||
        d.campuses.some((c) => c.toLowerCase().includes(q));
      return matchCampus && matchYear && matchSector && matchCompany && matchSearch;
    });
    return [...list].sort((a, b) => {
      if (driveSortBy === 'sector') return a.sector.localeCompare(b.sector);
      if (driveSortBy === 'company') return a.company.localeCompare(b.company);
      if (driveSortBy === 'package_desc') return (Number(b.packageVal) || 0) - (Number(a.packageVal) || 0);
      if (driveSortBy === 'applicants_desc') return b.applicants - a.applicants;
      return a.date.localeCompare(b.date);
    });
  }, [drives, selectedCampus, selectedYear, selectedSector, selectedCompanyFilter, searchQuery, driveSortBy]);

  const filteredApplications = useMemo(() => {
    return applications.filter((a) => {
      const s = students.find((st) => st.id === a.studentId) || (a.studentName ? { campus:a.studentCampus, year:a.studentYear } : null);
      const d = drives.find((dr) => dr.id === a.driveId);
      if (!s || !d) return false;
      const matchCampus = selectedCampus === 'All Campuses' || s.campus === selectedCampus;
      const matchYear = selectedYear === 'All Years' || s.year === selectedYear;
      const matchSector = selectedSector === 'All Sectors' || d.sector === selectedSector;
      const matchCompany = selectedCompanyFilter === 'All Companies' || d.company === selectedCompanyFilter;
      return matchCampus && matchYear && matchSector && matchCompany;
    });
  }, [applications, students, drives, selectedCampus, selectedYear, selectedSector, selectedCompanyFilter]);

  const kpis = useMemo(() => {
    const totalStudents = filteredStudents.length;
    const placedStudents = filteredStudents.filter((s) => s.status === 'Placed');
    const placedCount = placedStudents.length;
    const placementRate = totalStudents ? Math.round((placedCount / totalStudents) * 100) : 0;

    const uniqueCompanies = new Set(filteredDrives.map((d) => d.company)).size;
    const totalDrives = filteredDrives.length;
    const internDrivesCount = filteredDrives.filter((d) => d.track.includes('Internship')).length;
    const finalDrivesCount = totalDrives - internDrivesCount;

    const isInternOnly = selectedYear === '1st Year (Internship)';
    const relevantPackages = placedStudents
      .filter((s) => (isInternOnly ? s.year.includes('Internship') : !s.year.includes('Internship')))
      .map((s) => Number(s.packageVal) || 0)
      .filter((v) => v > 0);

    const avgPkg = relevantPackages.length
      ? isInternOnly
        ? Math.round(relevantPackages.reduce((a, b) => a + b, 0) / relevantPackages.length)
        : (relevantPackages.reduce((a, b) => a + b, 0) / relevantPackages.length).toFixed(1)
      : isInternOnly
      ? 0
      : '0.0';

    const maxPkg = relevantPackages.length
      ? isInternOnly
        ? Math.max(...relevantPackages)
        : Math.max(...relevantPackages).toFixed(1)
      : isInternOnly
      ? 0
      : '0.0';

    return {
      totalStudents,
      placedCount,
      placementRate,
      uniqueCompanies,
      totalDrives,
      internDrivesCount,
      finalDrivesCount,
      isInternOnly,
      avgPkg,
      maxPkg,
    };
  }, [filteredStudents, filteredDrives, selectedYear]);

  // Sector-wise Placements Chart Data
  const sectorChartData = useMemo(() => {
    return SECTORS.map((sec) => {
      const placedInSec = filteredStudents.filter((s) => s.status === 'Placed' && s.placedSector === sec).length;
      const drivesInSec = filteredDrives.filter((d) => d.sector === sec).length;
      return {
        sector: sec.replace(' & ', '/').replace('Investment', 'Inv').replace('Advertising', 'Adv').replace('Manufacturing', 'Mfg'),
        fullSector: sec,
        Placed: placedInSec,
        Drives: drivesInSec,
      };
    });
  }, [filteredStudents, filteredDrives]);

  // Top Hiring Companies ("What companies took more")
  const topHiringCompanies = useMemo(() => {
    const map = {};
    filteredStudents
      .filter((s) => s.status === 'Placed' && s.placedCompany)
      .forEach((s) => {
        if (!map[s.placedCompany]) {
          map[s.placedCompany] = {
            company: s.placedCompany,
            sector: s.placedSector || 'Corporate',
            hires: 0,
            interns: 0,
            finals: 0,
            topPkg: 0,
            unit: s.year.includes('Internship') ? 'k/mo' : 'LPA',
          };
        }
        map[s.placedCompany].hires += 1;
        if (s.year.includes('Internship')) map[s.placedCompany].interns += 1;
        else map[s.placedCompany].finals += 1;
        map[s.placedCompany].topPkg = Math.max(map[s.placedCompany].topPkg, Number(s.packageVal) || 0);
      });
    return Object.values(map).sort((a, b) => b.hires - a.hires || b.topPkg - a.topPkg);
  }, [filteredStudents]);

  // ============================================================================
  // CSV EXPORT HANDLERS (STUDENTS, DRIVES & JDs, PIPELINE, ANALYTICS SUMMARY)
  // ============================================================================
  const handleExportStudentsCSV = () => {
    const headers = [
      'Roll No', 'Student Name', 'Campus', 'Year / Track', 'Major', 'Minor',
      'Academic Branch (Major/Minor)', 'CGPA', 'Status', 'Placed Company',
      'Sector', 'Package (LPA or k/mo)', 'Skills', 'Email', 'Phone'
    ];
    const rows = sortedDirectoryStudents.map((s) => [
      s.rollNo,
      s.name,
      s.campus,
      s.year,
      s.specialization,
      s.minor || 'None',
      getBranchLabel(s),
      s.cgpa.toFixed(2),
      s.status,
      s.placedCompany || 'N/A',
      s.placedSector || 'N/A',
      s.packageVal ? (s.year.includes('Internship') ? `Rs ${s.packageVal}k/mo` : `Rs ${s.packageVal} LPA`) : 'N/A',
      (s.skills || []).join('; '),
      s.email,
      s.phone,
    ]);
    exportToCSV(`ISBM_Students_Placement_Report_${selectedCampus.replace(/\s+/g, '_')}.csv`, headers, rows);
    addToast(`Downloaded ${rows.length} student records as CSV!`, 'lime');
  };

  const handleExportDrivesCSV = () => {
    const headers = [
      'Drive ID', 'Company', 'Sector', 'Tier', 'Track', 'Role',
      'Package / Stipend', 'Min CGPA', 'Eligible Branches', 'Eligible Campuses',
      'Drive Date', 'Applicants', 'Job Description (JD)'
    ];
    const rows = filteredDrives.map((d) => [
      d.id,
      d.company,
      d.sector,
      d.tier,
      d.track,
      d.role,
      d.track.includes('Internship') ? `Rs ${d.packageVal}k/mo` : `Rs ${d.packageVal} LPA`,
      d.minCgpa,
      d.branches.join('; '),
      d.campuses.join('; '),
      d.date,
      d.applicants,
      d.jd || '',
    ]);
    exportToCSV(`ISBM_Companies_Drives_JDs_${selectedSector.replace(/\s+/g, '_')}.csv`, headers, rows);
    addToast(`Downloaded ${rows.length} company drives & JDs as CSV!`, 'lime');
  };

  const handleExportPipelineCSV = () => {
    const headers = [
      'Application ID', 'Student Name', 'Roll No', 'Campus', 'Academic Branch (Major/Minor)',
      'CGPA', 'Company', 'Sector', 'Role', 'Track', 'Stage', 'Updated At', 'JD Summary'
    ];
    const rows = filteredApplications.map((a) => {
      const s = students.find((st) => st.id === a.studentId);
      const d = drives.find((dr) => dr.id === a.driveId);
      return [
        a.id,
        s?.name || '',
        s?.rollNo || '',
        s?.campus || '',
        getBranchLabel(s),
        s?.cgpa?.toFixed(2) || '',
        d?.company || '',
        d?.sector || '',
        d?.role || '',
        d?.track || '',
        a.stage,
        a.updatedAt,
        d?.jd || '',
      ];
    });
    exportToCSV('ISBM_Placement_Pipeline_Report.csv', headers, rows);
    addToast(`Downloaded ${rows.length} pipeline records as CSV!`, 'lime');
  };

  const handleExportSummaryCSV = () => {
    const headers = ['Category', 'Metric / Entity', 'Sector / Details', 'Count / Value'];
    const rows = [
      ['KPI', 'Active Scope', `${selectedCampus} | ${selectedYear} | ${selectedSector}`, `${kpis.placementRate}% Placed`],
      ['KPI', 'Companies', 'Recruiting Partners', kpis.uniqueCompanies],
      ['KPI', 'Students Placed', `Out of ${kpis.totalStudents} Students`, kpis.placedCount],

      ...topHiringCompanies.map((c) => ['Top Hiring Company', c.company, c.sector, `${c.hires} Hires (Top: ${c.topPkg} ${c.unit})`]),

      ...sectorChartData.map((sec) => ['Sector Summary', sec.fullSector, `${sec.Drives} Active Drives`, `${sec.Placed} Placed`]),
    ];
    exportToCSV('ISBM_Executive_Placement_Analytics.csv', headers, rows);
    addToast('Downloaded Executive Analytics Summary CSV!', 'lime');
  };

  // ============================================================================
  // HANDLERS: ROLE, STUDENTS, DRIVES, PIPELINE, STUDENT APPLY
  // ============================================================================

  const handleAddStudentSubmit = (e) => {
    e.preventDefault();
    const id = 'S' + String(students.length + 1).padStart(3, '0');
    const created = {
      id,
      rollNo: newStudent.rollNo.trim(),
      name: newStudent.name.trim(),
      campus: newStudent.campus,
      year: newStudent.year,
      specialization: newStudent.specialization,
      minor: newStudent.minor || 'None',
      cgpa: Number(newStudent.cgpa),
      email: `${newStudent.name.trim().toLowerCase().replace(/\s+/g, '.')}@isbm.ac.in`,
      phone: '+91 98200 12345',
      status: newStudent.status,
      placedCompany: newStudent.status === 'Placed' ? 'Campus Recruiter' : null,
      placedSector: newStudent.status === 'Placed' ? 'Consulting' : null,
      packageVal:
        newStudent.status === 'Placed'
          ? newStudent.year.includes('Internship')
            ? 50
            : 14.0
          : null,
      skills: newStudent.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      photo: newStudent.photo || null,
    };
    setStudents((prev) => [created, ...prev]);
    if (created.photo) persistStudentPhoto(id, created.photo);
    setNewStudent({
      name: '',
      rollNo: '',
      campus: 'Pune (Nande)',
      year: '2nd Year (Final Placement)',
      specialization: 'Finance',
      minor: 'Marketing',
      cgpa: '4.2',
      skills: 'Financial Modeling, Excel, SQL',
      status: 'Unplaced',
      photo: null,
    });
    setShowAddStudent(false);
    addToast(`${created.name} (${getBranchLabel(created)}) added to Student Directory!`, 'lime');
  };

  const handleAddDriveSubmit = (e) => {
    e.preventDefault();
    if (newDrive.campuses.length === 0) {
      addToast('Please select at least one eligible campus.', 'orange');
      return;
    }
    const created = {
      id: 'D' + String(drives.length + 1).padStart(3, '0'),
      company: newDrive.company.trim(),
      sector: newDrive.sector,
      role: newDrive.role.trim(),
      tier: newDrive.tier,
      track: newDrive.track,
      packageVal: parseFloat(newDrive.packageVal) || 12.0,
      minCgpa: Number(newDrive.minCgpa),
      campuses: newDrive.campuses,
      branches: newDrive.branches,
      date: newDrive.date,
      jd: newDrive.jd.trim() || 'Role responsibilities and selection criteria shared during pre-placement talk.',
      applicants: 0,
    };
    setDrives((prev) => [created, ...prev]);
    setNotifications((prev) => [
      {
        id: Date.now(),
        title: `New Drive: ${created.company}`,
        desc: `${created.role} (${created.sector}) opened for ${created.campuses.length} campus(es).`,
        time: 'Just now',
        unread: true,
        color: COLORS.deepTeal,
      },
      ...prev,
    ]);
    setNewDrive({
      company: '',
      sector: 'Consulting',
      role: '',
      tier: 'Dream',
      track: '2nd Year (Final Placement)',
      packageVal: '16.0',
      minCgpa: '3.0',
      campuses: ['Pune (Nande)', 'Mulshi', 'Bangalore', 'Delhi'],
      branches: ['Finance', 'Marketing', 'Business Analytics'],
      date: '2027-02-12',
      jd: 'End-to-end business analysis, stakeholder management, and strategic execution. Selection process: Aptitude Test + Case Study + Personal Interview.',
    });
    setShowAddDrive(false);
    addToast(`${created.company} (${created.sector}) drive published!`, 'lime');
  };

  const handleAdvanceStage = (appId) => {
    const app = applications.find((a) => a.id === appId);
    if (!app) return;
    const curIdx = STAGES.indexOf(app.stage);
    if (curIdx < 0 || curIdx >= STAGES.length - 1) return;
    const nextStage = STAGES[curIdx + 1];

    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, stage: nextStage, updatedAt: 'Just now' } : a))
    );

    const drive = drives.find((d) => d.id === app.driveId);
    const student = students.find((s) => s.id === app.studentId);

    if (student && drive) {
      const mappedStatus =
        nextStage === 'Interview'
          ? 'Interviewing'
          : nextStage === 'Offer Extended'
          ? 'Shortlisted'
          : nextStage;
      setStudents((prev) =>
        prev.map((s) =>
          s.id === student.id
            ? {
                ...s,
                status: mappedStatus,
                placedCompany: nextStage === 'Placed' ? drive.company : s.placedCompany,
                placedSector: nextStage === 'Placed' ? drive.sector : s.placedSector,
                packageVal: nextStage === 'Placed' ? drive.packageVal : s.packageVal,
              }
            : s
        )
      );
      if (nextStage === 'Placed') {
        setNotifications((prev) => [
          {
            id: Date.now(),
            title: 'Placement Confirmed!',
            desc: `${student.name} (${student.campus}) placed at ${drive.company}.`,
            time: 'Just now',
            unread: true,
            color: COLORS.limeGreen,
          },
          ...prev,
        ]);
      }
    }
    addToast(`${student?.name || 'Candidate'} moved to ${nextStage}!`, nextStage === 'Placed' ? 'lime' : 'teal');
  };

  const handleRejectApplication = (appId) => {
    const app = applications.find((a) => a.id === appId);
    const student = students.find((s) => s.id === app?.studentId);
    setApplications((prev) => prev.filter((a) => a.id !== appId));
    addToast(`Removed ${student?.name || 'candidate'} from pipeline`, 'orange');
  };

  const handleStudentApply = (driveId) => {
    const student = studentAccount || students.find((s) => s.id === demoStudentId);
    const drive = drives.find((d) => d.id === driveId);
    if (!student || !drive || drive.date<todayIST || !progress.approved) return;

    const already = applications.some((a) => a.studentId === student.id && a.driveId === drive.id);
    if (already) return;

    setApplications((prev) => [
      {
        id: 'A'+Date.now(),
        studentId: student.id,
        studentName: student.name,
        studentCampus: student.campus,
        studentYear: student.year,
        studentCgpa: student.cgpa,
        driveId: drive.id,
        stage: 'Applied',
        updatedAt: 'Just now',
      },
      ...prev,
    ]);
    setDrives((prev) =>
      prev.map((d) => (d.id === drive.id ? { ...d, applicants: d.applicants + 1 } : d))
    );
    addToast(`Applied to ${drive.company}! Added to Placement Pipeline.`, 'lime');
  };

  // ============================================================================
  // NAVIGATION CONFIG
  // ============================================================================
  const navItems =
    role === 'admin'
      ? [
          { id: 'dashboard', label: 'Placement Dashboard', icon: LayoutDashboard, section: 'Placement ERP' },
          { id: 'students', label: 'Student Directory', icon: Users, section: 'Placement ERP' },
          { id: 'drives', label: 'Companies & Drives', icon: Building2, section: 'Placement ERP' },
          { id: 'pipeline', label: 'Placement Pipeline', icon: GitBranch, section: 'Placement ERP' },

        ]
      : [
          { id: 'student-home', label: 'My Placement Home', icon: LayoutDashboard, section: 'Placement ERP' },
          { id: 'student-drives', label: 'Eligible Drives', icon: Briefcase, section: 'Placement ERP' },
          { id: 'student-apps', label: 'My Applications', icon: FileCheck2, section: 'Placement ERP' },

        ];

  const currentDemoStudent = studentAccount || students.find((s) => s.id === demoStudentId) ;
  const todayIST=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Kolkata'})
  const upcoming=drives.filter(d=>d.date>=todayIST && d.campuses.includes(currentDemoStudent?.campus)).sort((a,b)=>a.date.localeCompare(b.date))
  const mine=applications.filter(a=>a.studentId===currentDemoStudent?.id)
  if(role==='student'&&!currentDemoStudent)return <p>Placement record unavailable.</p>
  const selectedStudentDrawer = students.find((s) => s.id === selectedStudentDrawerId) || null;
  const unreadCount = notifications.filter((n) => n.unread).length;

  // ============================================================================
  // RENDER LOGIN SCREEN IF UNAUTHENTICATED
  // ============================================================================

  // ============================================================================
  // RENDER UNIFIED ACADEMIC + PLACEMENT ERP PORTAL
  // ============================================================================
  return (
<div className="space-y-4">
<style>{placementCss}</style>
{(activeTab==='dashboard'||activeTab==='student-home')&&<><ProgrammeInfo area="Careers"/><div className="inlineInfo"><details><summary>Placement process and contacts · 2026–27</summary><p>The Placement Cell coordinates job descriptions, shortlists, interviews and offers. Respond to a pre-placement offer within 48 hours. If selected by multiple companies at the same time, choose one offer. A non-dream offer allows one further Dream Company application.</p><p>Pune Nande and Mulshi · <a href="mailto:icare@isbm.ac.in">icare@isbm.ac.in</a> · 020 3501 2016 / 17</p><p>Dr. Arun Joshi · Chairperson, Campus Placements and International Relations · <a href="mailto:Placement.chairperson@isbm.ac.in">Placement.chairperson@isbm.ac.in</a></p><small>Placement brochure 2026–27, pages 33 and 37–38</small></details></div></>}
<div className="placementTabs" aria-label="Placement sections">
{navItems.map(({id,label,icon:Icon},i)=><button key={id} aria-pressed={id===activeTab} onClick={()=>setActiveTab(id)}>
<Icon size={17}/>{role==='student'?['Overview','Drives','Applications'][i]:['Overview','Students','Drives','Pipeline'][i]}</button>)}
</div>
{(role==='admin'||activeTab==='student-drives')&&<div className="bg-white rounded-2xl border border-slate-200 p-3 space-y-3">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search placements…"
                  className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 transition-all"
                  style={{ backgroundColor: COLORS.canvas }}
                />
              </div>
{role==='admin'&&<details className="filters"><summary>Filter by sector, company or year</summary>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
              <div className="flex flex-wrap items-center gap-2">
{activeTab!=='dashboard'&&                <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500 uppercase">
                  <MapPin className="w-3.5 h-3.5" style={{ color: COLORS.deepTeal }} />
                  <select
                    value={selectedCampus}
                    onChange={(e) => setSelectedCampus(e.target.value)}
                    className="px-2.5 py-1.5 text-xs font-semibold rounded-xl border border-gray-200 focus:outline-none bg-white"
                    style={{ color: COLORS.charcoal }}
                  >
                    <option value="All Campuses">All Campuses (11)</option>
                    {CAMPUSES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>}

                <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
                  <Layers className="w-3.5 h-3.5" style={{ color: COLORS.orange }} />
                  <select
                    value={selectedSector}
                    onChange={(e) => setSelectedSector(e.target.value)}
                    className="px-2.5 py-1.5 text-xs font-semibold rounded-xl border border-gray-200 focus:outline-none bg-white"
                    style={{ color: COLORS.charcoal }}
                  >
                    <option value="All Sectors">All Sectors ({SECTORS.length})</option>
                    {SECTORS.map((sec) => (
                      <option key={sec} value={sec}>
                        {sec}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
                  <Building2 className="w-3.5 h-3.5" style={{ color: COLORS.lightBronze }} />
                  <select
                    value={selectedCompanyFilter}
                    onChange={(e) => setSelectedCompanyFilter(e.target.value)}
                    className="px-2.5 py-1.5 text-xs font-semibold rounded-xl border border-gray-200 focus:outline-none bg-white"
                    style={{ color: COLORS.charcoal }}
                  >
                    <option value="All Companies">All Companies ({allCompanyNames.length})</option>
                    {allCompanyNames.map((comp) => (
                      <option key={comp} value={comp}>
                        {comp}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {YEARS.map((yr) => {
                  const active = selectedYear === yr;
                  return (
                    <button
                      key={yr}
                      onClick={() => setSelectedYear(yr)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        active ? 'text-white shadow-xs' : 'text-gray-600 hover:bg-gray-100 border border-gray-200 bg-white'
                      }`}
                      style={active ? { backgroundColor: COLORS.deepTeal } : undefined}
                    >
                      {yr}
                    </button>
                  );
                })}
              </div>
            </div>
</details>}</div>}
      {/* TOAST NOTIFICATIONS */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto px-4 py-3 rounded-xl shadow-lg text-sm font-semibold text-white flex items-center gap-2.5 transition-all"
            style={{
              backgroundColor:
                t.tone === 'orange' ? COLORS.orange : t.tone === 'lime' ? COLORS.forestGreen : COLORS.deepTeal,
              borderLeft: t.tone === 'lime' ? `4px solid ${COLORS.limeGreen}` : undefined,
            }}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{t.message}</span>
          </div>
        ))}
      </div>

<div>
          {/* -------------------- ADMIN: DASHBOARD -------------------- */}
          {role === 'admin' && activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight" style={{ color: COLORS.charcoal }}>
                    Placement Cell Overview
                  </h2>
                  <p className="text-sm text-gray-500 mt-0.5">
                    Showing <strong>{selectedCampus}</strong> • <strong>{selectedSector}</strong> • <strong>{selectedYear}</strong>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleExportSummaryCSV}
                    className="px-3.5 py-2.5 text-xs font-bold bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-1.5"
                    style={{ color: COLORS.forestGreen }}
                  >
                    <Download className="w-3.5 h-3.5" /> Analytics CSV
                  </button>
                  <button
                    onClick={handleExportStudentsCSV}
                    className="px-3.5 py-2.5 text-xs font-bold bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-1.5"
                    style={{ color: COLORS.deepTeal }}
                  >
                    <Download className="w-3.5 h-3.5" /> Students CSV
                  </button>
                  <button
                    onClick={handleExportDrivesCSV}
                    className="px-3.5 py-2.5 text-xs font-bold bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-1.5"
                    style={{ color: COLORS.darkBrown }}
                  >
                    <Download className="w-3.5 h-3.5" /> JDs &amp; Drives CSV
                  </button>
{canManage && <>                  <button
                    onClick={() => setShowAddDrive(true)}
                    className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                    style={{ backgroundColor: COLORS.deepTeal }}
                  >
                    <Plus className="w-4 h-4" /> Post Drive
                  </button></>}
                </div>
              </div>

              {/* 4 Live KPI Cards */}
              <div className="driveStats grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Companies</span>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(0, 133, 124, 0.12)', color: COLORS.deepTeal }}>
                      <Building2 className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold">{kpis.uniqueCompanies}</span>
                    <span className="text-xs font-bold" style={{ color: COLORS.turquoise }}>
                      {kpis.totalDrives} Active Drives
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1.5">Corporate partners recruiting</p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Students Placed</span>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(164, 210, 51, 0.25)', color: COLORS.forestGreen }}>
                      <UserCheck className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="text-3xl font-extrabold">{kpis.placedCount}</span>
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ backgroundColor: 'rgba(164, 210, 51, 0.28)', color: COLORS.forestGreen }}>
                      {kpis.placementRate}% of {kpis.totalStudents}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full mt-2.5 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${kpis.placementRate}%`, backgroundColor: COLORS.deepTeal }} />
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Active Campus Drives</span>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(243, 146, 0, 0.15)', color: COLORS.orange }}>
                      <Briefcase className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold">{kpis.totalDrives}</span>
                    <span className="text-xs font-bold" style={{ color: COLORS.orange }}>
                      {kpis.finalDrivesCount} Final • {kpis.internDrivesCount} Intern
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1.5">{filteredApplications.length} active pipeline applications</p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      {kpis.isInternOnly ? 'Avg / Max Stipend' : 'Avg / Highest CTC'}
                    </span>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(166, 124, 82, 0.18)', color: COLORS.darkBrown }}>
                      <IndianRupee className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold">
                      ₹{kpis.avgPkg}
                      <span className="text-sm font-bold text-gray-500 ml-0.5">{kpis.isInternOnly ? 'k/mo' : 'L'}</span>
                    </span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-lg" style={{ backgroundColor: 'rgba(166, 124, 82, 0.2)', color: COLORS.darkBrown }}>
                      Max ₹{kpis.maxPkg}{kpis.isInternOnly ? 'k' : 'L'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1.5">
                    {kpis.isInternOnly ? 'Monthly internship stipend' : 'Annual CTC in Lakhs (LPA)'}
                  </p>
                </div>
              </div>

<PlacementCharts students={filteredStudents} drives={filteredDrives}/>
<div>
{/* Top Hiring Companies ("What Companies Took More") */}
                <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="text-base font-bold">Top Hiring Companies</h3>
                      <p className="text-xs text-gray-500">Recruiters that hired the most students</p>
                    </div>
                    <Trophy className="w-4 h-4" style={{ color: COLORS.orange }} />
                  </div>
                  <div className="space-y-2.5 flex-1 overflow-y-auto max-h-60">
                    {topHiringCompanies.length === 0 ? (
                      <p className="text-xs text-gray-400 py-8 text-center">No hires in current filter</p>
                    ) : (
                      topHiringCompanies.slice(0, 6).map((c, idx) => (
                        <div
                          key={c.company}
                          className="p-2.5 rounded-xl border border-gray-100 flex items-center justify-between gap-2"
                          style={{ backgroundColor: COLORS.canvas }}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="w-6 h-6 rounded-lg text-[11px] font-extrabold flex items-center justify-center shrink-0 text-white"
                              style={{ backgroundColor: idx === 0 ? COLORS.orange : idx === 1 ? COLORS.deepTeal : COLORS.lightBronze }}
                            >
                              #{idx + 1}
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-bold truncate">{c.company}</p>
                              <p className="text-[10px] text-gray-500 truncate">{c.sector}</p>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="px-2 py-0.5 rounded-full text-[11px] font-extrabold" style={{ backgroundColor: 'rgba(164,210,51,0.28)', color: COLORS.forestGreen }}>
                              {c.hires} {c.hires === 1 ? 'Hire' : 'Hires'}
                            </span>
                            <p className="text-[10px] text-gray-500 mt-0.5">
                              Top ₹{c.topPkg}{c.unit}
                            </p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>

              {/* Upcoming Drives Timeline */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-bold">Upcoming Campus Drives Timeline</h3>
                    <p className="text-xs text-gray-500">Scheduled corporate visits matching your active filters</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('drives')}
                    className="text-xs font-bold flex items-center gap-1 hover:underline"
                    style={{ color: COLORS.deepTeal }}
                  >
                    View All Drives <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                  {[...filteredDrives]
                    .sort((a, b) => a.date.localeCompare(b.date))
                    .slice(0, 4)
                    .map((d) => (
                      <div key={d.id} className="p-4 rounded-xl border border-gray-200/80 flex flex-col justify-between" style={{ backgroundColor: COLORS.canvas }}>
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-xs font-bold bg-white px-2.5 py-1 rounded-lg border border-gray-200 flex items-center gap-1" style={{ color: COLORS.deepTeal }}>
                              <Calendar className="w-3 h-3" /> {d.date}
                            </span>
                            <TierBadge tier={d.tier} />
                          </div>
                          <h4 className="font-bold text-sm mt-2">{d.company}</h4>
                          <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{d.role}</p>
                          <div className="mt-2">
                            <TrackBadge track={d.track} />
                          </div>
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-200/70 flex items-center justify-between text-xs">
                          <span className="font-extrabold" style={{ color: COLORS.forestGreen }}>
                            {d.track.includes('Internship') ? `₹${d.packageVal}k/mo` : `₹${d.packageVal} LPA`}
                          </span>
                          <span className="text-gray-500">{d.campuses.length} Campuses</span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* -------------------- ADMIN: STUDENT DIRECTORY -------------------- */}
          {role === 'admin' && activeTab === 'students' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight">Student Directory</h2>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {sortedDirectoryStudents.length} students across {selectedCampus} • {selectedSector} • {selectedYear}
                  </p>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    onClick={handleExportStudentsCSV}
                    className="px-3.5 py-2.5 text-xs sm:text-sm font-semibold bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-2"
                    style={{ color: COLORS.deepTeal }}
                  >
                    <Download className="w-4 h-4" /> Export CSV
                  </button>
{canManage && <>                  <button
                    onClick={() => setShowAddStudent(true)}
                    className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white rounded-xl shadow-xs flex items-center gap-2"
                    style={{ backgroundColor: COLORS.deepTeal }}
                  >
                    <Plus className="w-4 h-4" /> Add Student
                  </button></>}
                </div>
              </div>

              {/* Sub-Filter & Sort Bar (Major/Minor Branches, Status, Sort) */}
              <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                    <Filter className="w-3.5 h-3.5" /> Major / Minor:
                  </span>
                  <select
                    value={specFilter}
                    onChange={(e) => setSpecFilter(e.target.value)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-gray-200 bg-white focus:outline-none"
                  >
                    <option value="All">All Branches (Major &amp; Minor)</option>
                    <optgroup label="Core Streams">
                      {SPECIALIZATIONS.map((sp) => (
                        <option key={sp} value={sp}>{sp} (Any Major/Minor)</option>
                      ))}
                    </optgroup>
                    <optgroup label="Exact Dual Combinations">
                      {allBranchCombos.map((combo) => (
                        <option key={combo} value={combo}>{combo}</option>
                      ))}
                    </optgroup>
                  </select>

                  <span className="text-xs font-bold text-gray-500 uppercase ml-2">Status:</span>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-gray-200 bg-white focus:outline-none"
                  >
                    {['All', 'Placed', 'Shortlisted', 'Interviewing', 'Unplaced'].map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                    <ArrowUpDown className="w-3.5 h-3.5" /> Sort By:
                  </span>
                  <select
                    value={studentSortBy}
                    onChange={(e) => setStudentSortBy(e.target.value)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-gray-200 bg-white focus:outline-none"
                  >
                    <option value="package_desc">Highest Package</option>
                    <option value="cgpa_desc">Highest CGPA</option>
                    <option value="sector">Sector (A–Z)</option>
                    <option value="company">Company (A–Z)</option>
                    <option value="branch">Academic Branch (Major/Minor)</option>
                    <option value="name">Student Name (A–Z)</option>
                  </select>
                </div>
              </div>

              {/* Students Table */}
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200 text-[11px] font-bold uppercase tracking-wider text-gray-500" style={{ backgroundColor: COLORS.canvas }}>
                        <th className="py-3.5 px-5">Student</th>
                        <th className="py-3.5 px-4">Campus &amp; Track</th>
                        <th className="py-3.5 px-4">Academic Branch (Major / Minor)</th>
                        <th className="py-3.5 px-4">CGPA</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4">Offer &amp; Sector</th>
                        <th className="py-3.5 px-5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                      {sortedDirectoryStudents.map((s) => (
                          <tr
                            key={s.id}
                            onClick={() => setSelectedStudentDrawerId(s.id)}
                            className="hover:bg-gray-50/80 transition-colors cursor-pointer"
                          >
                            <td data-label="Student" className="py-3.5 px-5">
                              <div className="flex items-center gap-3">
                                <StudentAvatar student={s} size="sm" />
                                <div>
                                  <p className="font-bold">{s.name}</p>
                                  <p className="text-xs text-gray-400">{s.rollNo}</p>
                                </div>
                              </div>
                            </td>
                            <td data-label="Campus" className="py-3.5 px-4">
                              <p className="text-xs font-semibold">{s.campus}</p>
                              <div className="mt-0.5">
                                <TrackBadge track={s.year} />
                              </div>
                            </td>
                            <td data-label="Major / Minor" className="py-3.5 px-4">
                              <span className="px-2.5 py-1 rounded-lg text-xs font-bold border border-gray-200 inline-block" style={{ backgroundColor: COLORS.canvas, color: COLORS.forestGreen }}>
                                {getBranchLabel(s)}
                              </span>
                              <p className="text-[10px] text-gray-400 mt-0.5">
                                Major: {s.specialization}{s.minor && s.minor !== 'None' ? ` • Minor: ${s.minor}` : ''}
                              </p>
                            </td>
                            <td data-label="CGPA" className="py-3.5 px-4 font-bold">{s.cgpa.toFixed(2)}</td>
                            <td data-label="Status" className="py-3.5 px-4">
                              <StatusBadge status={s.status} />
                            </td>
                            <td data-label="Offer" className="py-3.5 px-4">
                              {s.placedCompany ? (
                                <div>
                                  <p className="text-xs font-bold">{s.placedCompany}</p>
                                  <p className="text-[10px] text-gray-500">{s.placedSector}</p>
                                  <p className="text-xs font-extrabold" style={{ color: COLORS.deepTeal }}>
                                    {s.year.includes('Internship') ? `₹${s.packageVal}k/mo` : `₹${s.packageVal} LPA`}
                                  </p>
                                </div>
                              ) : (
                                <span className="text-xs text-gray-400">—</span>
                              )}
                            </td>
                            <td data-label="Profile" className="py-3.5 px-5 text-right">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedStudentDrawerId(s.id);
                                }}
                                className="px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-teal-50 transition-colors"
                                style={{ color: COLORS.deepTeal }}
                              >
                                Profile
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* -------------------- ADMIN: COMPANIES & DRIVES -------------------- */}
          {role === 'admin' && activeTab === 'drives' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight">Companies, Sectors &amp; Job Descriptions</h2>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {filteredDrives.length} active drives for {selectedCampus} • {selectedSector} • {selectedYear}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                  <select
                    value={driveSortBy}
                    onChange={(e) => setDriveSortBy(e.target.value)}
                    className="px-3 py-2 text-xs font-semibold rounded-xl border border-gray-200 bg-white focus:outline-none"
                  >
                    <option value="package_desc">Sort: Highest Package</option>
                    <option value="sector">Sort: Sector (A–Z)</option>
                    <option value="company">Sort: Company (A–Z)</option>
                    <option value="applicants_desc">Sort: Most Applicants</option>
                    <option value="date">Sort: Drive Date</option>
                  </select>
                  <button
                    onClick={handleExportDrivesCSV}
                    className="px-3.5 py-2 text-xs sm:text-sm font-semibold bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-1.5"
                    style={{ color: COLORS.deepTeal }}
                  >
                    <Download className="w-4 h-4" /> Export JDs CSV
                  </button>
{canManage && <>                  <button
                    onClick={() => setShowAddDrive(true)}
                    className="px-4 py-2 text-xs sm:text-sm font-semibold text-white rounded-xl shadow-xs flex items-center gap-1.5"
                    style={{ backgroundColor: COLORS.deepTeal }}
                  >
                    <Plus className="w-4 h-4" /> Post Drive
                  </button></>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredDrives.map((d) => (
                  <div key={d.id} className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-11 h-11 rounded-xl font-extrabold text-sm flex items-center justify-center shrink-0"
                            style={{ backgroundColor: 'rgba(0, 104, 94, 0.12)', color: COLORS.forestGreen }}
                          >
                            {d.company.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <h3 className="font-bold text-base leading-tight">{d.company}</h3>
                            <p className="text-xs text-gray-500 mt-0.5">{d.role}</p>
                          </div>
                        </div>
                        <TierBadge tier={d.tier} />
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        <TrackBadge track={d.track} />
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-bold" style={{ backgroundColor: 'rgba(243, 146, 0, 0.14)', color: COLORS.darkBrown }}>
                          {d.sector}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 mt-4 p-3 rounded-xl text-center" style={{ backgroundColor: COLORS.canvas }}>
                        <div>
                          <p className="text-[10px] uppercase font-semibold text-gray-400">
                            {d.track.includes('Internship') ? 'Stipend' : 'CTC'}
                          </p>
                          <p className="text-sm font-extrabold" style={{ color: COLORS.deepTeal }}>
                            {d.track.includes('Internship') ? `₹${d.packageVal}k/m` : `₹${d.packageVal}L`}
                          </p>
                        </div>
                        <div className="border-x border-gray-200">
                          <p className="text-[10px] uppercase font-semibold text-gray-400">Min CGPA</p>
                          <p className="text-sm font-extrabold">{d.minCgpa}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase font-semibold text-gray-400">Applicants</p>
                          <p className="text-sm font-extrabold" style={{ color: COLORS.orange }}>
                            {d.applicants}
                          </p>
                        </div>
                      </div>

                      {/* Job Description Snippet */}
                      <div className="mt-3.5 p-2.5 rounded-xl border border-gray-100" style={{ backgroundColor: COLORS.canvas }}>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1 mb-1">
                          <FileText className="w-3 h-3" style={{ color: COLORS.deepTeal }} /> Job Description (JD)
                        </p>
                        <p className="text-xs text-gray-600 line-clamp-2">{d.jd}</p>
                      </div>

                      <div className="mt-3.5">
                        <p className="text-[11px] font-semibold text-gray-400 uppercase mb-1.5">
                          Eligible Campuses ({d.campuses.length === CAMPUSES.length ? 'All 11' : d.campuses.length})
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {d.campuses.slice(0, 4).map((c) => (
                            <span key={c} className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-gray-100 text-gray-700">
                              {c}
                            </span>
                          ))}
                          {d.campuses.length > 4 && (
                            <span className="px-2 py-0.5 rounded-md text-[11px] font-bold" style={{ backgroundColor: 'rgba(56, 178, 166, 0.18)', color: COLORS.forestGreen }}>
                              +{d.campuses.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-gray-100 flex items-center justify-between text-xs">
                      <button
                        onClick={() => setJdModalDrive(d)}
                        className="font-bold flex items-center gap-1 hover:underline"
                        style={{ color: COLORS.orange }}
                      >
                        <Eye className="w-3.5 h-3.5" /> View Full JD
                      </button>
                      <button
                        onClick={() => setActiveTab('pipeline')}
                        className="font-bold flex items-center gap-0.5 hover:underline"
                        style={{ color: COLORS.deepTeal }}
                      >
                        Pipeline <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* -------------------- ADMIN: PLACEMENT PIPELINE -------------------- */}
          {role === 'admin' && activeTab === 'pipeline' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight">Placement Pipeline Kanban</h2>
                  <p className="text-sm text-gray-500 mt-0.5">
                    Advance candidates across stages. Moving a candidate to <strong>Placed</strong> updates student status &amp; Dashboard KPIs immediately.
                  </p>
                </div>
                <button
                  onClick={handleExportPipelineCSV}
                  className="px-4 py-2.5 text-xs sm:text-sm font-semibold bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-2 self-start sm:self-auto"
                  style={{ color: COLORS.deepTeal }}
                >
                  <Download className="w-4 h-4" /> Export Pipeline CSV
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-start">
                {STAGES.map((stage, sIdx) => {
                  const stageApps = filteredApplications.filter((a) => a.stage === stage);
                  const topColors = ['#94a3b8', COLORS.turquoise, COLORS.orange, COLORS.lightBronze, COLORS.limeGreen];
                  return (
                    <div
                      key={stage}
                      className="bg-white rounded-2xl border border-gray-200/80 shadow-xs flex flex-col overflow-hidden"
                      style={{ borderTop: `4px solid ${topColors[sIdx]}` }}
                    >
                      <div className="p-3.5 border-b border-gray-100 flex items-center justify-between">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider">{stage}</h3>
                        <span
                          className="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center"
                          style={{ backgroundColor: COLORS.canvas, color: COLORS.deepTeal }}
                        >
                          {stageApps.length}
                        </span>
                      </div>
                      <div className="p-3 space-y-3 min-h-[240px]">
                        {stageApps.length === 0 ? (
                          <p className="text-xs text-gray-400 text-center py-8">No candidates</p>
                        ) : (
                          stageApps.map((app) => {
                            const st = students.find((s) => s.id === app.studentId) || (app.studentName ? {id:app.studentId,name:app.studentName,campus:app.studentCampus,cgpa:app.studentCgpa} : null);
                            const dr = drives.find((d) => d.id === app.driveId);
                            if (!st || !dr) return null;
                            return (
                              <div key={app.id} className="p-3.5 rounded-xl border border-gray-200/80 space-y-2.5" style={{ backgroundColor: COLORS.canvas }}>
                                <div className="flex items-center gap-2.5">
                                  <StudentAvatar student={st} size="xs" />
                                  <div className="min-w-0">
                                    <p className="text-xs font-bold truncate">{st.name}</p>
                                    <p className="text-[11px] text-gray-500 truncate">
                                      {getBranchLabel(st)} • {st.cgpa} CGPA
                                    </p>
                                  </div>
                                </div>
                                <div className="pt-2 border-t border-gray-200/70">
                                  <p className="text-xs font-bold" style={{ color: COLORS.deepTeal }}>
                                    {dr.company}
                                  </p>
                                  <p className="text-[10px] font-semibold text-gray-400">{dr.sector}</p>
                                  <p className="text-[11px] text-gray-500 truncate">{dr.role}</p>
                                  <p className="text-[11px] font-bold mt-0.5" style={{ color: COLORS.darkBrown }}>
                                    {dr.track.includes('Internship') ? `₹${dr.packageVal}k/mo` : `₹${dr.packageVal} LPA`}
                                  </p>
                                </div>
                                {!canManage ? <span className="text-xs">{app.stage}</span> : sIdx < STAGES.length - 1 ? (
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      onClick={() => handleAdvanceStage(app.id)}
                                      className="flex-1 py-1.5 px-2 rounded-lg text-[11px] font-bold text-white flex items-center justify-center gap-1 transition-opacity hover:opacity-90"
                                      style={{ backgroundColor: COLORS.deepTeal }}
                                    >
                                      {STAGES[sIdx + 1]} <ArrowRight className="w-3 h-3" />
                                    </button>
                                    <button
                                      onClick={() => handleRejectApplication(app.id)}
                                      title="Reject / Remove"
                                      className="p-1.5 rounded-lg bg-white border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200"
                                    >
                                      <XCircle className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ) : (
                                  <div
                                    className="w-full py-1.5 px-2 rounded-lg text-[11px] font-bold text-center flex items-center justify-center gap-1"
                                    style={{ backgroundColor: 'rgba(164, 210, 51, 0.3)', color: COLORS.forestGreen }}
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5" /> Offer Accepted
                                  </div>
                                )}
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* -------------------- STUDENT VIEW MODULE -------------------- */}
          {role === 'student' && (activeTab === 'student-home' || activeTab === 'student-drives' || activeTab === 'student-apps') && (
            <div className="space-y-6">

              <div className="bg-white border border-slate-200 rounded-2xl p-4 text-sm">{progress.approved?'Placement eligibility certified':progress.eligible?'Chairperson certification required before applying.':'Academic hold · Check Results for details.'}</div>
              {activeTab === 'student-home' && (
                <div className="rounded-2xl p-6 text-white shadow-md relative overflow-hidden" style={{ backgroundColor: COLORS.forestGreen }}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col items-center gap-1.5 shrink-0">
                        <div className="relative group">
                          <StudentAvatar student={currentDemoStudent} size="xl" lightBg />
                          <button
                            type="button"
                            onClick={() => studentViewPhotoRef.current?.click()}
                            title="Upload / Change Profile Photo"
                            className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center text-white shadow-md border-2 border-white transition-transform hover:scale-105"
                            style={{ backgroundColor: COLORS.orange }}
                          >
                            <Camera className="w-3 h-3" />
                          </button>
                          <input
                            ref={studentViewPhotoRef}
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleUpdateStudentPhoto(currentDemoStudent.id, e)}
                            className="hidden"
                          />
                        </div>
                        {currentDemoStudent.photo && (
                          <button
                            type="button"
                            onClick={() => handleRemoveStudentPhoto(currentDemoStudent.id)}
                            className="text-[10px] font-semibold text-white/75 hover:text-white underline"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-bold mb-1" style={{ backgroundColor: 'rgba(56, 178, 166, 0.25)', color: COLORS.limeGreen }}>
                          {currentDemoStudent.year}
                        </span>
                        <h2 className="text-2xl font-extrabold tracking-tight">Welcome, {currentDemoStudent.name}</h2>
                        <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                          {currentDemoStudent.rollNo} • {currentDemoStudent.campus} • {currentDemoStudent.specialization}
                        </p>
                      </div>
                    </div>
                    <div className="candidateStats flex flex-wrap gap-3">
                      <div className="bg-white/10 rounded-xl px-4 py-2.5 border border-white/15">
                        <p className="text-[10px] uppercase text-white/70 font-semibold">CGPA</p>
                        <p className="text-xl font-extrabold">{currentDemoStudent.cgpa}</p>
                      </div>
                      <div className="bg-white/10 rounded-xl px-4 py-2.5 border border-white/15">
                        <p className="text-[10px] uppercase text-white/70 font-semibold">Status</p>
                        <p className="text-sm font-bold mt-1" style={{ color: COLORS.limeGreen }}>
                          {currentDemoStudent.status}
                        </p>
                      </div>
                      <div className="bg-white/10 rounded-xl px-4 py-2.5 border border-white/15">
                        <p className="text-[10px] uppercase text-white/70 font-semibold">Applications</p>
                        <p className="text-xl font-extrabold" style={{ color: COLORS.orange }}>
                          {applications.filter((a) => a.studentId === currentDemoStudent.id).length}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab==='student-home'&&<div className="bg-white rounded-2xl p-5 space-y-3">
 <h3 className="font-bold">My placement</h3>
 <p>{currentDemoStudent.placedCompany||'No confirmed offer yet'} {currentDemoStudent.packageVal&&' · ₹'+currentDemoStudent.packageVal+(currentDemoStudent.year.includes('Internship')?'k/month':' LPA')}</p>
 <Csv name="my-placement" label="My placement CSV" rows={[{ID:currentDemoStudent.rollNo,Name:currentDemoStudent.name,Campus:currentDemoStudent.campus,Major:currentDemoStudent.specialization,Minor:currentDemoStudent.minor,CGPA:currentDemoStudent.cgpa,Status:currentDemoStudent.status,Company:currentDemoStudent.placedCompany,Package:currentDemoStudent.packageVal,Track:currentDemoStudent.year}]}/>
 <h3 className="font-bold">Upcoming drives</h3>
 {!upcoming.length&&<p>No upcoming drives on your campus.</p>}
 {upcoming.slice(0,3).map(d=><p key={d.id}><b>{d.company}</b> · {d.role} · {d.date}</p>)}
 <button className="font-bold text-teal-700" onClick={()=>setActiveTab('student-drives')}>View all drives →</button>
 </div>}
 {activeTab==='student-apps'&&<Csv name="my-applications" label="My applications CSV" rows={mine.map(a=>{const d=drives.find(x=>x.id===a.driveId);return {ID:currentDemoStudent.rollNo,Company:d?.company,Role:d?.role,Date:d?.date,Stage:a.stage,Updated:a.updatedAt}})}/>}
 {activeTab==='student-drives'&&<><Csv name="upcoming-drives" label="Upcoming drives CSV" rows={upcoming.map(d=>({Company:d.company,Role:d.role,Track:d.track,Date:d.date,MinimumCGPA:d.minCgpa,Branches:d.branches.join(', ')}))}/>{!upcoming.length&&<p>No upcoming drives on your campus.</p>}</>}
 {/* My Applications 5-Step Tracker */}
              {activeTab === 'student-apps' && (
                <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold">My Applications Progress</h3>
                      <p className="text-xs text-gray-500">5-step live recruitment tracker</p>
                    </div>
                  </div>

                  {applications.filter((a) => a.studentId === currentDemoStudent.id).length === 0 ? (
                    <p className="text-sm text-gray-400 py-6 text-center">No applications yet. Select Drives to see eligible openings.</p>
                  ) : (
                    <div className="space-y-4">
                      {applications
                        .filter((a) => a.studentId === currentDemoStudent.id)
                        .map((app) => {
                          const d = drives.find((dr) => dr.id === app.driveId);
                          if (!d) return null;
                          const stageIdx = STAGES.indexOf(app.stage);
                          return (
                            <div key={app.id} className="p-4 rounded-xl border border-gray-200/80" style={{ backgroundColor: COLORS.canvas }}>
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                                <div>
                                  <h4 className="font-bold text-sm">
                                    {d.company} <span className="text-gray-400 font-normal">• {d.role}</span>
                                  </h4>
                                  <p className="text-xs text-gray-500 mt-0.5">
                                    {d.track.includes('Internship') ? `Stipend: ₹${d.packageVal}k/mo` : `Package: ₹${d.packageVal} LPA`} • Updated {app.updatedAt}
                                  </p>
                                </div>
                                <span
                                  className="px-3 py-1 rounded-full text-xs font-bold self-start sm:self-auto"
                                  style={{ backgroundColor: 'rgba(0, 133, 124, 0.14)', color: COLORS.deepTeal }}
                                >
                                  {app.stage}
                                </span>
                              </div>
                              <div className="tracker grid grid-cols-5 gap-1.5">
                                {STAGES.map((st, idx) => (
                                  <div key={st}>
                                    <div
                                      className="h-1.5 rounded-full"
                                      style={{
                                        backgroundColor:
                                          idx <= stageIdx
                                            ? st === 'Placed'
                                              ? COLORS.limeGreen
                                              : COLORS.deepTeal
                                            : '#e5e7eb',
                                      }}
                                    />
                                    <p className={`text-[10px] mt-1 font-semibold truncate ${idx <= stageIdx ? 'text-gray-800' : 'text-gray-400'}`}>
                                      {st==='Offer Extended'?'Offer':st}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              )}

              {/* Eligible Drives Feed */}
              {activeTab === 'student-drives' && (
                <div>
                  <div className="mb-4">
                    <h3 className="text-lg font-bold">Upcoming campus drives</h3>
                    <p className="text-xs text-gray-500">
                      Auto-verified against your Track ({currentDemoStudent.year}), Campus ({currentDemoStudent.campus}), Major ({currentDemoStudent.specialization}) and CGPA ({currentDemoStudent.cgpa})
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {upcoming
                      .filter((d) => !searchQuery || d.company.toLowerCase().includes(searchQuery.toLowerCase()) || d.role.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map((d) => {
                        const trackMatch = d.track === currentDemoStudent.year;
                        const campusMatch = d.campuses.includes(currentDemoStudent.campus);
                        const cgpaMatch = currentDemoStudent.cgpa >= d.minCgpa;
                        const branchMatch = d.branches.includes(currentDemoStudent.specialization); const isEligible = progress.approved && branchMatch && trackMatch && campusMatch && cgpaMatch;
                        const alreadyApplied = applications.some(
                          (a) => a.studentId === currentDemoStudent.id && a.driveId === d.id
                        );

                        return (
                          <div key={d.id} className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <h4 className="font-bold text-base">{d.company}</h4>
                                  <p className="text-xs text-gray-500 mt-0.5">{d.role}</p>
                                </div>
                                <TierBadge tier={d.tier} />
                              </div>
                              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                                <TrackBadge track={d.track} />
                                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold" style={{ backgroundColor: 'rgba(243, 146, 0, 0.14)', color: COLORS.darkBrown }}>
                                  {d.sector}
                                </span>
                                <span className="text-xs font-extrabold" style={{ color: COLORS.deepTeal }}>
                                  {d.track.includes('Internship') ? `₹${d.packageVal}k/mo` : `₹${d.packageVal} LPA`}
                                </span>
                              </div>
                              <p className="text-xs text-gray-500 mt-2.5 line-clamp-2">{d.jd}</p>
                              <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                                <span>Min CGPA: <strong>{d.minCgpa}</strong> • {d.date}</span>
                                <button
                                  type="button"
                                  onClick={() => setJdModalDrive(d)}
                                  className="font-bold hover:underline flex items-center gap-1"
                                  style={{ color: COLORS.orange }}
                                >
                                  <Eye className="w-3.5 h-3.5" /> View JD
                                </button>
                              </div>
                            </div>
                            <div className="mt-4 pt-3.5 border-t border-gray-100">
                              {alreadyApplied ? (
                                <button
                                  disabled
                                  className="w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                                  style={{ backgroundColor: 'rgba(164, 210, 51, 0.25)', color: COLORS.forestGreen }}
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5" /> Applied
                                </button>
                              ) : isEligible ? (
                                <button
                                  onClick={() => handleStudentApply(d.id)}
                                  className="w-full py-2 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 shadow-xs transition-opacity hover:opacity-90"
                                  style={{ backgroundColor: COLORS.deepTeal }}
                                >
                                  Apply Now <Send className="w-3.5 h-3.5" />
                                </button>
                              ) : (
                                <button
                                  disabled
                                  className="w-full py-2 rounded-xl text-xs font-semibold bg-gray-100 text-gray-400 cursor-not-allowed"
                                >
                                  Not Eligible ({!progress.approved?'Academic clearance':!trackMatch ? 'Year Track' : !campusMatch ? 'Campus' : !branchMatch ? 'Major' : 'Min CGPA'})
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              )}
            </div>
          )}

      </div>

      {/* ==================== MODAL: ADD STUDENT ==================== */}
      {showAddStudent && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 text-white flex items-center justify-between" style={{ backgroundColor: COLORS.deepTeal }}>
              <h3 className="font-bold text-base">Add New Student</h3>
              <button onClick={() => setShowAddStudent(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddStudentSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              {/* Student Profile Photo Upload Widget */}
              <div className="flex items-center gap-4 p-3.5 rounded-xl border border-gray-200" style={{ backgroundColor: COLORS.canvas }}>
                <div className="relative">
                  <StudentAvatar student={{ name: newStudent.name || 'New Student', photo: newStudent.photo }} size="lg" />
                  <button
                    type="button"
                    onClick={() => newStudentPhotoRef.current?.click()}
                    className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full text-white flex items-center justify-center shadow-sm border-2 border-white"
                    style={{ backgroundColor: COLORS.orange }}
                  >
                    <Camera className="w-3 h-3" />
                  </button>
                  <input
                    ref={newStudentPhotoRef}
                    type="file"
                    accept="image/*"
                    onChange={handleNewStudentPhotoChange}
                    className="hidden"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold">Student Profile Photo</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">PNG, JPG, or WebP (max 5MB)</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => newStudentPhotoRef.current?.click()}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold text-white"
                      style={{ backgroundColor: COLORS.deepTeal }}
                    >
                      {newStudent.photo ? 'Change Photo' : 'Upload Photo'}
                    </button>
                    {newStudent.photo && (
                      <button
                        type="button"
                        onClick={() => setNewStudent((prev) => ({ ...prev, photo: null }))}
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold text-gray-600 bg-white border border-gray-200 hover:bg-gray-100"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Full Name *</label>
                  <input required value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} placeholder="e.g. Rohan Deshmukh" className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Roll Number *</label>
                  <input required value={newStudent.rollNo} onChange={(e) => setNewStudent({ ...newStudent, rollNo: e.target.value })} placeholder="e.g. ISBM26-109" className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Campus *</label>
                  <select value={newStudent.campus} onChange={(e) => setNewStudent({ ...newStudent, campus: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                    {CAMPUSES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Year &amp; Track *</label>
                  <select value={newStudent.year} onChange={(e) => setNewStudent({ ...newStudent, year: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                    <option value="2nd Year (Final Placement)">2nd Year (Final Placement)</option>
                    <option value="1st Year (Internship)">1st Year (Internship)</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Major Specialization *</label>
                  <select value={newStudent.specialization} onChange={(e) => setNewStudent({ ...newStudent, specialization: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                    {SPECIALIZATIONS.map((sp) => <option key={sp} value={sp}>{sp}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Minor Specialization</label>
                  <select value={newStudent.minor} onChange={(e) => setNewStudent({ ...newStudent, minor: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                    {MINORS.map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">CGPA *</label>
                  <input required type="number" step="0.01" min="0" max="6" value={newStudent.cgpa} onChange={(e) => setNewStudent({ ...newStudent, cgpa: e.target.value })} className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Status</label>
                  <select value={newStudent.status} onChange={(e) => setNewStudent({ ...newStudent, status: e.target.value })} className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                    <option value="Unplaced">Unplaced</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Interviewing">Interviewing</option>
                    <option value="Placed">Placed</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Skills (comma separated)</label>
                <input value={newStudent.skills} onChange={(e) => setNewStudent({ ...newStudent, skills: e.target.value })} className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl" />
              </div>
              <div className="flex justify-end gap-2.5 pt-3 border-t border-gray-100">
                <button type="button" onClick={() => setShowAddStudent(false)} className="px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-xl">Cancel</button>
                <button type="submit" className="px-5 py-2 text-sm font-semibold text-white rounded-xl" style={{ backgroundColor: COLORS.deepTeal }}>Add Student</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: POST NEW DRIVE ==================== */}
      {showAddDrive && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 text-white flex items-center justify-between" style={{ backgroundColor: COLORS.deepTeal }}>
              <h3 className="font-bold text-base">Post New Campus Drive</h3>
              <button onClick={() => setShowAddDrive(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddDriveSubmit} className="p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Company Name *</label>
                  <input required value={newDrive.company} onChange={(e) => setNewDrive({ ...newDrive, company: e.target.value })} placeholder="e.g. Goldman Sachs" className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Industry Sector *</label>
                  <select value={newDrive.sector} onChange={(e) => setNewDrive({ ...newDrive, sector: e.target.value })} className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                    {SECTORS.map((sec) => <option key={sec} value={sec}>{sec}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Job Role *</label>
                  <input required value={newDrive.role} onChange={(e) => setNewDrive({ ...newDrive, role: e.target.value })} placeholder="e.g. Investment Analyst" className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Track *</label>
                  <select value={newDrive.track} onChange={(e) => setNewDrive({ ...newDrive, track: e.target.value })} className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                    <option value="2nd Year (Final Placement)">2nd Year (Final Placement)</option>
                    <option value="1st Year (Internship)">1st Year (Internship)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Company Tier</label>
                <select value={newDrive.tier} onChange={(e) => setNewDrive({ ...newDrive, tier: e.target.value })} className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                  <option value="Dream">Dream</option>
                  <option value="Tier-1">Tier-1</option>
                  <option value="Tier-2">Tier-2</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Job Description (JD) &amp; Selection Rounds *</label>
                <textarea
                  required
                  rows={3}
                  value={newDrive.jd}
                  onChange={(e) => setNewDrive({ ...newDrive, jd: e.target.value })}
                  placeholder="Describe role responsibilities, skills required, and interview rounds..."
                  className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {newDrive.track.includes('Internship') ? 'Stipend (₹k/mo) *' : 'CTC (LPA) *'}
                  </label>
                  <input required type="number" step="0.5" min="1" value={newDrive.packageVal} onChange={(e) => setNewDrive({ ...newDrive, packageVal: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Min CGPA *</label>
                  <input required type="number" step="0.1" min="0" max="6" value={newDrive.minCgpa} onChange={(e) => setNewDrive({ ...newDrive, minCgpa: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Drive Date *</label>
                  <input required type="date" value={newDrive.date} onChange={(e) => setNewDrive({ ...newDrive, date: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Eligible Campuses *</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-2.5 rounded-xl border border-gray-200 max-h-32 overflow-y-auto" style={{ backgroundColor: COLORS.canvas }}>
                  {CAMPUSES.map((c) => {
                    const checked = newDrive.campuses.includes(c);
                    return (
                      <label key={c} className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setNewDrive((prev) => ({
                              ...prev,
                              campuses: checked ? prev.campuses.filter((x) => x !== c) : [...prev.campuses, c],
                            }))
                          }
                        />
                        <span className="truncate">{c}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
              <div className="flex justify-end gap-2.5 pt-3 border-t border-gray-100">
                <button type="button" onClick={() => setShowAddDrive(false)} className="px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-xl">Cancel</button>
                <button type="submit" className="px-5 py-2 text-sm font-semibold text-white rounded-xl" style={{ backgroundColor: COLORS.deepTeal }}>Publish Drive</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: FULL JOB DESCRIPTION (JD) ==================== */}
      {jdModalDrive && (
        <div
          onClick={() => setJdModalDrive(null)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden"
          >
            <div className="px-6 py-4 text-white flex items-center justify-between" style={{ backgroundColor: COLORS.forestGreen }}>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: COLORS.limeGreen }}>
                  {jdModalDrive.sector} • {jdModalDrive.tier}
                </span>
                <h3 className="font-extrabold text-lg leading-tight mt-0.5">{jdModalDrive.company}</h3>
                <p className="text-xs text-white/80">{jdModalDrive.role}</p>
              </div>
              <button onClick={() => setJdModalDrive(null)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl text-center" style={{ backgroundColor: COLORS.canvas }}>
                <div>
                  <p className="text-[10px] font-bold uppercase text-gray-400">
                    {jdModalDrive.track.includes('Internship') ? 'Stipend' : 'CTC Package'}
                  </p>
                  <p className="text-base font-extrabold" style={{ color: COLORS.deepTeal }}>
                    {jdModalDrive.track.includes('Internship') ? `₹${jdModalDrive.packageVal}k/mo` : `₹${jdModalDrive.packageVal} LPA`}
                  </p>
                </div>
                <div className="border-x border-gray-200">
                  <p className="text-[10px] font-bold uppercase text-gray-400">Min CGPA</p>
                  <p className="text-base font-extrabold">{jdModalDrive.minCgpa}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-gray-400">Drive Date</p>
                  <p className="text-sm font-bold mt-0.5">{jdModalDrive.date}</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Full Job Description &amp; Selection Process
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed p-4 rounded-xl border border-gray-200" style={{ backgroundColor: COLORS.canvas }}>
                  {jdModalDrive.jd}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Eligible Streams &amp; Campuses
                </h4>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {jdModalDrive.branches.map((b) => (
                    <span key={b} className="px-2.5 py-0.5 rounded-md text-xs font-bold" style={{ backgroundColor: 'rgba(0,133,124,0.12)', color: COLORS.deepTeal }}>
                      {b}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-500">
                  <strong>Campuses:</strong> {jdModalDrive.campuses.join(', ')}
                </p>
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    exportToCSV(
                      `${jdModalDrive.company.replace(/\s+/g, '_')}_JD.csv`,
                      ['Company', 'Sector', 'Role', 'Track', 'Package', 'Min CGPA', 'Date', 'Eligible Streams', 'Eligible Campuses', 'Job Description'],
                      [[
                        jdModalDrive.company,
                        jdModalDrive.sector,
                        jdModalDrive.role,
                        jdModalDrive.track,
                        jdModalDrive.track.includes('Internship') ? `Rs ${jdModalDrive.packageVal}k/mo` : `Rs ${jdModalDrive.packageVal} LPA`,
                        jdModalDrive.minCgpa,
                        jdModalDrive.date,
                        jdModalDrive.branches.join('; '),
                        jdModalDrive.campuses.join('; '),
                        jdModalDrive.jd,
                      ]]
                    );
                    addToast(`Downloaded ${jdModalDrive.company} JD as CSV!`, 'lime');
                  }}
                  className="px-4 py-2 text-xs font-bold rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-1.5"
                  style={{ color: COLORS.deepTeal }}
                >
                  <Download className="w-3.5 h-3.5" /> Download JD (CSV)
                </button>
                <button
                  type="button"
                  onClick={() => setJdModalDrive(null)}
                  className="px-5 py-2 text-xs font-bold text-white rounded-xl"
                  style={{ backgroundColor: COLORS.deepTeal }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SLIDE-OVER STUDENT DRAWER ==================== */}
      {selectedStudentDrawer && (
        <div
          onClick={() => setSelectedStudentDrawerId(null)}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col overflow-y-auto"
          >
            <div className="p-6 text-white flex items-start justify-between" style={{ backgroundColor: COLORS.forestGreen }}>
              <div className="flex items-center gap-3.5">
                <div className="relative">
                  <StudentAvatar student={selectedStudentDrawer} size="lg" lightBg />
{canManage && <>                  <button
                    type="button"
                    onClick={() => drawerPhotoRef.current?.click()}
                    title="Upload / Change Student Photo"
                    className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full text-white flex items-center justify-center shadow-md border-2 border-white"
                    style={{ backgroundColor: COLORS.orange }}
                  >
                    <Camera className="w-3 h-3" />
                  </button>
                  <input
                    ref={drawerPhotoRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUpdateStudentPhoto(selectedStudentDrawer.id, e)}
                    className="hidden"
                  /></>}
                </div>
                <div>
                  <h3 className="text-lg font-bold">{selectedStudentDrawer.name}</h3>
                  <p className="text-xs font-medium" style={{ color: COLORS.turquoise }}>
                    {selectedStudentDrawer.rollNo} • {selectedStudentDrawer.campus}
                  </p>
{canManage && <>                  <div className="flex items-center gap-2 mt-1.5">
                    <button
                      type="button"
                      onClick={() => drawerPhotoRef.current?.click()}
                      className="text-[11px] font-semibold text-white/90 hover:text-white underline"
                    >
                      {selectedStudentDrawer.photo ? 'Change Photo' : 'Upload Photo'}
                    </button>
                    {selectedStudentDrawer.photo && (
                      <button
                        type="button"
                        onClick={() => handleRemoveStudentPhoto(selectedStudentDrawer.id)}
                        className="text-[11px] font-semibold text-white/75 hover:text-white flex items-center gap-0.5"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    )}
                  </div></>}
                </div>
              </div>
              <button onClick={() => setSelectedStudentDrawerId(null)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 flex-1">
              <div className="flex items-center justify-between p-4 rounded-xl border border-gray-200/80" style={{ backgroundColor: COLORS.canvas }}>
                <div>
                  <p className="text-xs text-gray-500 font-medium mb-1">Status &amp; Track</p>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={selectedStudentDrawer.status} />
                    <TrackBadge track={selectedStudentDrawer.year} />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 font-medium">CGPA</p>
                  <p className="text-xl font-extrabold" style={{ color: COLORS.deepTeal }}>
                    {selectedStudentDrawer.cgpa.toFixed(2)}
                  </p>
                </div>
              </div>

              {selectedStudentDrawer.placedCompany && (
                <div
                  className="p-4 rounded-xl border flex items-center justify-between"
                  style={{ backgroundColor: 'rgba(164, 210, 51, 0.2)', borderColor: 'rgba(164, 210, 51, 0.5)' }}
                >
                  <div>
                    <p className="text-xs font-bold uppercase" style={{ color: COLORS.forestGreen }}>
                      Offer Confirmed
                    </p>
                    <p className="text-base font-extrabold mt-0.5">{selectedStudentDrawer.placedCompany}</p>
                  </div>
                  <span className="px-3 py-1 rounded-xl text-white font-bold text-sm" style={{ backgroundColor: COLORS.forestGreen }}>
                    {selectedStudentDrawer.year.includes('Internship')
                      ? `₹${selectedStudentDrawer.packageVal}k/mo`
                      : `₹${selectedStudentDrawer.packageVal} LPA`}
                  </span>
                </div>
              )}

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Core Skills</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedStudentDrawer.skills.map((sk) => (
                    <span key={sk} className="px-2.5 py-1 rounded-lg text-xs font-semibold border border-gray-200" style={{ backgroundColor: COLORS.canvas }}>
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Application History ({applications.filter((a) => a.studentId === selectedStudentDrawer.id).length})
                </h4>
                <div className="space-y-2">
                  {applications
                    .filter((a) => a.studentId === selectedStudentDrawer.id)
                    .map((a) => {
                      const d = drives.find((dr) => dr.id === a.driveId);
                      return (
                        <div key={a.id} className="p-3 rounded-xl border border-gray-200 flex items-center justify-between">
                          <div>
                            <p className="text-xs font-bold">{d?.company}</p>
                            <p className="text-[11px] text-gray-500">{d?.role}</p>
                          </div>
                          <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold" style={{ backgroundColor: 'rgba(56, 178, 166, 0.16)', color: COLORS.deepTeal }}>
                            {a.stage}
                          </span>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


function PlacementCharts({students,drives}){
 const branches=[...new Set(students.map(s=>s.specialization))].map(name=>{
   const members=students.filter(s=>s.specialization===name)
   return {name,value:members.filter(s=>s.status==='Placed').length,total:members.length}
 })
 function chart(title,description,rows,format,colour){
  const max=Math.max(1,...rows.map(r=>r.total??r.value))
  return <section className="bg-white rounded-2xl border border-slate-200 p-5">
   <h3>{title}</h3><p className="text-xs text-slate-500 mt-1 mb-4">{description}</p>
   {!rows.length&&<p className="text-sm text-slate-500">No matches for the selected filters.</p>}
   {rows.map(({name,value,total},i)=><div key={i} className="mb-3">
    <div className="flex justify-between gap-2 mb-1 text-xs"><span>{name}</span><b>{format(value,total)}</b></div>
    <div style={{background:'#eef2f5',borderRadius:8,overflow:'hidden',height:10}}>
    <div style={{background:colour,width:100*value/max+'%',height:'100%',borderRadius:8}}/></div>
   </div>)}
  </section>
 }
 const offers=intern=>drives.filter(d=>d.track.includes('Internship')===intern).map(d=>({name:d.company,value:Number(d.packageVal)})).sort((a,b)=>b.value-a.value)
 return <>
 <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
 {chart('Annual CTC','Final placement drives · ₹ lakh per year',offers(false),n=>'₹'+n+' LPA','#00857c')}
 {chart('Monthly stipend','Internship drives · ₹ per month',offers(true),n=>'₹'+(n*1000).toLocaleString('en-IN'),'#f39200')}
 </div>
 {chart('Branch-wise placements','Pune (Nande) · Placed / total students by primary specialization',branches,(n,t)=>n+' / '+t,'#00685e')}
 </>
}
