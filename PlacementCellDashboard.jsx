import React, { useState, useMemo, useRef, useEffect } from 'react';
import placementCss from './placement.css?inline';
import {
  LayoutDashboard,
  Users,
  Building2,
  GitBranch,
  Search,
  Plus,
  X,
  CheckCircle2,
  GraduationCap,
  Briefcase,
  MapPin,
  Calendar,
  Award,
  ArrowRight,
  Menu,
  UserCheck,
  IndianRupee,
  ShieldCheck,
  Send,
  FileCheck2,
  Filter,
  Camera,
  Upload,
  RotateCcw,
  Trash2,
  Download,
  FileText,
  Layers,
  ArrowUpDown,
  Eye,
  Sparkles,
  BookOpen,
  UserX,
  AlertTriangle,
  BarChart3,
  PieChart as PieChartIcon,
  Mic
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';

// ============================================================================
// OFFICIAL ISB&M COLOR PALETTE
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
  canvas: '#F7F9F9',
  white: '#FFFFFF',
};

const CHART_PALETTE = [
  COLORS.deepTeal,
  COLORS.orange,
  COLORS.turquoise,
  COLORS.limeGreen,
  COLORS.lightBronze,
  COLORS.forestGreen,
  COLORS.darkBrown,
  COLORS.charcoal,
];

// ============================================================================
// OFFICIAL ISB&M TAXONOMY (4 CAMPUSES, 6 DOMAINS, 8 SECTORS, CTC SLABS)
// ============================================================================
const CAMPUSES = ['Pune (Nande)', 'Pune (Mulshi)', 'Kolkata', 'Bangalore'];

const TRACK_FILTERS = [
  'All Tracks',
  '2nd Year (Final Placement)',
  '1st Year (Summer Internship)',
];

const BATCHES = ['All Batches', 'Batch 2025-27', 'Batch 2024-26', 'Batch 2026-28 (SIP)'];

const SPECIALIZATIONS = [
  'Marketing',
  'Finance',
  'Human Resources',
  'Logistics & SCM',
  'Media & Comm',
  'Business Analytics',
];

const MAJOR_SPECS = [
  'Marketing',
  'Finance',
  'Human Resources',
  'Logistics & SCM',
  'Media & Comm',
];

const SECTORS = [
  'BFSI & Fintech',
  'Consulting & Advisory',
  'IT & ITES',
  'E-Commerce & Retail',
  'FMCG & FMCD',
  'Media & Communication',
  'Engineering & Logistics',
  'Conglomerate & Others',
];

const STAGES = ['Applied', 'Shortlisted', 'Interview', 'Offer Extended', 'Placed'];

// Official Prospectus 2027 CTC Slabs (Page 7, 8 & 16)
const CTC_SLABS = [
  { id: '20+', label: '20 LPA & Above', min: 20, max: Infinity, sharePct: 5, color: COLORS.forestGreen },
  { id: '15-20', label: '15 - 20 LPA', min: 15, max: 20, sharePct: 8, color: COLORS.deepTeal },
  { id: '12-15', label: '12 - 15 LPA', min: 12, max: 15, sharePct: 18, color: COLORS.turquoise },
  { id: '10-12', label: '10 - 12 LPA', min: 10, max: 12, sharePct: 48, color: COLORS.orange },
  { id: '8-10', label: '8 - 10 LPA', min: 8, max: 10, sharePct: 15, color: COLORS.limeGreen },
  { id: '6-8', label: '6 - 8 LPA', min: 6, max: 8, sharePct: 6, color: COLORS.lightBronze },
];

// Summer Internship Stipend Slabs (Monthly equivalent ₹0 - ₹1L+)
const STIPEND_SLABS = [
  { id: '0-10k', label: '₹0 - 10k/mo', min: 0, max: 10 },
  { id: '10-25k', label: '₹10k - 25k/mo', min: 10, max: 25 },
  { id: '25-50k', label: '₹25k - 50k/mo', min: 25, max: 50 },
  { id: '50-75k', label: '₹50k - 75k/mo', min: 50, max: 75 },
  { id: '75k-1L+', label: '₹75k - 1L+/mo', min: 75, max: Infinity },
];

// Official 16-Year Compensation Growth (Prospectus 2027, Page 13)
const HISTORICAL_COMPENSATION = [
  { batch: '2009-11', Average: 5.7, Highest: 11.0 },
  { batch: '2010-12', Average: 5.9, Highest: 14.2 },
  { batch: '2011-13', Average: 6.0, Highest: 13.0 },
  { batch: '2012-14', Average: 6.2, Highest: 21.0 },
  { batch: '2013-15', Average: 6.75, Highest: 18.0 },
  { batch: '2014-16', Average: 7.0, Highest: 16.0 },
  { batch: '2015-17', Average: 7.4, Highest: 16.0 },
  { batch: '2016-18', Average: 7.6, Highest: 16.0 },
  { batch: '2017-19', Average: 7.4, Highest: 14.0 },
  { batch: '2018-20', Average: 7.62, Highest: 16.0 },
  { batch: '2019-21', Average: 8.5, Highest: 21.0 },
  { batch: '2020-22', Average: 8.8, Highest: 18.0 },
  { batch: '2021-23', Average: 10.8, Highest: 18.0 },
  { batch: '2022-24', Average: 11.2, Highest: 20.0 },
  { batch: '2023-25', Average: 11.4, Highest: 20.4 },
  { batch: '2024-26', Average: 11.4, Highest: 20.56 },
];

// Official Major Recruitment Sector Share (Prospectus 2027, Page 16)
const OFFICIAL_SECTOR_SHARE = [
  { sector: 'BFSI & Fintech', share: 24.0 },
  { sector: 'Consulting & Advisory', share: 23.0 },
  { sector: 'IT & ITES', share: 20.0 },
  { sector: 'E-Commerce & Retail', share: 12.0 },
  { sector: 'FMCG & FMCD', share: 8.5 },
  { sector: 'Media & Communication', share: 4.8 },
  { sector: 'Engineering & Logistics', share: 4.7 },
  { sector: 'Conglomerate & Others', share: 3.0 },
];

// Official Batch Profiles (Placement Brochure 2026-27, Pages 28-31)
const OFFICIAL_BATCH_PROFILES = {
  'Batch 2025-27': {
    total: 483,
    male: 280,
    female: 203,
    workEx: 108,
    freshers: 375,
    campuses: [
      { campus: 'Pune (Nande)', count: 342 },
      { campus: 'Pune (Mulshi)', count: 50 },
      { campus: 'Kolkata', count: 48 },
      { campus: 'Bangalore', count: 43 },
    ],
    majorMix: [
      { name: 'Marketing', value: 55 },
      { name: 'Finance', value: 25 },
      { name: 'Human Resources', value: 11 },
      { name: 'Logistics & SCM', value: 5 },
      { name: 'Media & Comm', value: 4 },
    ],
    minorMix: [
      { name: 'Marketing', value: 37 },
      { name: 'Business Analytics', value: 21 },
      { name: 'Finance', value: 20 },
      { name: 'Media & Comm', value: 11 },
      { name: 'Logistics & SCM', value: 7 },
      { name: 'Human Resources', value: 4 },
    ],
  },
  'Batch 2026-28 (SIP)': {
    total: 282,
    male: 170,
    female: 112,
    workEx: 70,
    freshers: 212,
    campuses: [
      { campus: 'Pune (Nande)', count: 208 },
      { campus: 'Pune (Mulshi)', count: 26 },
      { campus: 'Kolkata', count: 19 },
      { campus: 'Bangalore', count: 28 },
    ],
    majorMix: [
      { name: 'Marketing', value: 54 },
      { name: 'Finance', value: 22 },
      { name: 'Human Resources', value: 14 },
      { name: 'Logistics & SCM', value: 6 },
      { name: 'Media & Comm', value: 4 },
    ],
    minorMix: [
      { name: 'Marketing', value: 32 },
      { name: 'Finance', value: 23 },
      { name: 'Business Analytics', value: 20 },
      { name: 'Human Resources', value: 15 },
      { name: 'Logistics & SCM', value: 6 },
      { name: 'Media & Comm', value: 4 },
    ],
  },
};

// Official Recruiters Taxonomy (from isbm.ac.in/nande/our-recruiters & media/placement/recruiters.php)
const OFFICIAL_RECRUITER_DIRECTORY = {
  business: [
    {
      sector: 'BFSI & Fintech',
      companies: [
        'BNY (Bank of New York)', 'TresVista', 'ICICI Bank', 'HDFC Bank', 'IDFC FIRST Bank',
        'Bajaj Finserv', 'Bajaj Allianz General Insurance', 'Bajaj Housing Finance', 'Aditya Birla Capital',
        'Motilal Oswal Financial Services', 'SBI Funds Management', 'ICICI Prudential Life',
        'ICICI Securities', 'ICICI Lombard', 'Axis Mutual Fund', 'HDFC Mutual Fund',
        'AllianceBernstein', 'Northern Arc Capital', 'Interactive Brokers', 'South Indian Bank',
        'Federal Bank', 'Berkadia', 'F2 Fintech', 'Mintifi', 'Equirus Raghnall', 'Anand Rathi',
      ],
    },
    {
      sector: 'Consulting & Advisory',
      companies: [
        'Deloitte', 'Deloitte Taxation', 'PwC', 'EY (Ernst & Young)', 'KPMG',
        'L.E.K. Consulting', 'GEP Worldwide', 'Orane Consulting', 'PeopleStrong', 'Korn Ferry',
        'Frost & Sullivan', 'MarketsandMarkets', 'NielsenIQ', 'eClerx', 'Protiviti',
        'The Adecco Group', 'Randstad', 'SG Analytics', 'Acuite Ratings', 'Linedata', 'ZoomRx',
      ],
    },
    {
      sector: 'IT & ITES',
      companies: [
        'Hewlett Packard Enterprise (HPE)', 'Sutherland Global', 'Trinamix Inc', 'Dun & Bradstreet',
        'Wipro', 'HCL Tech', 'Infosys', 'TCS', 'Accenture', 'Capgemini', 'Hexaware Technologies',
        'Newgen Software', 'KPIT', 'Zycus', 'AMD', 'Whatfix', 'Hitachi Solutions', 'WNS',
        'Persistent Systems', 'TATA Elxsi', 'HurixDigital', 'Techeon IT', 'Strada',
      ],
    },
    {
      sector: 'FMCG & FMCD',
      companies: [
        'Hindustan Unilever (HUL)', 'ITC Limited', 'Colgate-Palmolive', 'L\'Oréal', 'Asian Paints',
        'Nivea', 'JSW Paints', 'Kansai Nerolac', 'Berger Paints', 'Hector Beverages', 'RSPL',
        'Adani Wilmar', 'Reliance Consumer', 'Britannia', 'Usha International', 'Havells India',
        'LG Electronics', 'Schneider Electric', 'Beardo', 'Colorbar Cosmetics', 'Bira',
      ],
    },
    {
      sector: 'E-Commerce & Retail',
      companies: [
        'Starbucks', 'Mensa Brands', 'Livspace', 'The Souled Store', 'FirstCry.com', 'Purplle.com',
        'Third Wave Coffee', 'Truemeds', 'BlueStone', 'HungerBox', 'MyGate', 'Zepto',
        'Big Basket', 'PhonePe', 'Meesho', 'Reliance Retail', 'Bata Group', 'Headout', 'Anchanto',
      ],
    },
    {
      sector: 'Engineering & Logistics',
      companies: [
        'Volvo Eicher Commercial Vehicles', 'The Timken Company', 'Schlumberger', 'Atlas Copco',
        'Godrej & Boyce', 'Greaves Cotton', 'Polycab India', 'Bosch India', 'Thermax',
        'ASSA ABLOY Group', 'MRF', 'Apollo Tyres', 'Grasim Industries', 'Jaquar & Company',
        'DHL Supply Chain', 'Kuehne+Nagel', 'AP Moller Maersk', '20Cube Logistics', 'Blue Dart',
        'CBRE', 'JLL India', 'Shapoorji Pallonji', 'Godrej Properties', 'Homesfy Realty',
      ],
    },
    {
      sector: 'Media & Communication',
      companies: [
        'Warner Music Group', 'PVR Limited', 'ABP Network', 'Bennett Coleman & Co. (TOI)',
        'Madison World', 'JioHotstar', 'Zee Entertainment', 'Sony Entertainment', 'Times Internet',
        'GroupM', 'Adfactors PR', 'Radio Mirchi', 'Big FM', 'Radio City', 'IPLIX Media',
      ],
    },
    {
      sector: 'Conglomerate & Others',
      companies: [
        'Trident Group India', 'Optum', 'GIA', 'Emcure Pharmaceuticals', 'Cadila Pharmaceuticals',
        'Deepak Fertilisers', 'UFLEX Limited', 'Everest Industries', 'Thyrocare Technologies',
        'Siemens Healthineers', 'Repos Energy', 'Tata Power', 'Jio-BP',
      ],
    },
  ],
  media: [
    {
      sector: 'Advertising',
      companies: [
        'Ogilvy & Mather', 'GroupM', 'Madison World', 'Dentsu', 'JWT', 'Leo Burnett',
        'McCann Erickson', 'Publicis India', 'TBWA India', 'Mudra Communication',
        'Contract Advertising', 'RK Swamy BBDO', 'Rediffusion DY&R', 'Zenith Optimedia',
      ],
    },
    {
      sector: 'Public Relations & Corp Comm',
      companies: [
        'Adfactors PR', 'Weber Shandwick', 'Genesis Burson-Marsteller', 'Ogilvy PR',
        'LinOpinion', 'Hanmer MS&L', 'Vaishnavi Corp. Comm.', 'Brodeur PR (TBWA)', 'PR Hub',
      ],
    },
    {
      sector: 'Production (TV, OTT & Films)',
      companies: [
        'JioHotstar', 'Yash Raj Films', 'Zee Network', 'Sony SET India', 'Network18',
        'Balaji Telefilms', 'Endemol', 'Discovery Channel', 'TV Today', 'NDTV India',
        'Times Now', 'UTV Motion Pictures', 'MTV India', 'ABP Network',
      ],
    },
    {
      sector: 'Print Media & Publishing',
      companies: [
        'Times of India (BCCL)', 'Hindustan Times', 'India Today Group', 'Indian Express',
        'Financial Express', 'Jagran Publications', 'Dainik Bhaskar', 'DNA', 'Sakal',
      ],
    },
    {
      sector: 'Radio & Audio',
      companies: ['Radio Mirchi', 'BIG FM', 'Radio City', 'Radio One', 'Synergy Media'],
    },
    {
      sector: 'Events & Media Research',
      companies: [
        'Wizcraft International', 'Encompass', 'Shobiz Experiential', 'TAM Media Research',
        'IMRB', 'MRUC', 'Avalon Business Intelligence',
      ],
    },
  ],
};

// ============================================================================
// REAL ISB&M PLACEMENT RECORDS (SOURCED FROM final-placement-sheet & PROSPECTUS)
// ============================================================================
const INITIAL_STUDENTS = [
  // Batch 2025-27 (Final Placement — 2nd Year)
  { id: 'S001', rollNo: 'ISBM25-001', name: 'Aarush Basu Biswas', hometown: 'Bilaspur', campus: 'Pune (Nande)', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Finance', minor: 'Business Analytics', cgpa: 5.4, offerType: 'PPO', status: 'Placed', placedCompany: 'BNY (Bank of New York)', placedSector: 'BFSI & Fintech', packageVal: 14.5, skills: ['Corporate Finance', 'Risk Analytics', 'SQL', 'Excel'] },
  { id: 'S002', rollNo: 'ISBM25-002', name: 'Aditi Tyagi', hometown: 'Roorkee', campus: 'Pune (Nande)', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Finance', minor: 'Marketing', cgpa: 5.3, offerType: 'PPO', status: 'Placed', placedCompany: 'BNY (Bank of New York)', placedSector: 'BFSI & Fintech', packageVal: 14.5, skills: ['Investment Operations', 'Bloomberg', 'Financial Modeling'] },
  { id: 'S003', rollNo: 'ISBM25-003', name: 'Swarnadipta Nath', hometown: 'Tripura', campus: 'Pune (Nande)', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Logistics & SCM', minor: 'Business Analytics', cgpa: 5.5, offerType: 'Final Campus', status: 'Placed', placedCompany: 'Trinamix Inc', placedSector: 'IT & ITES', packageVal: 18.0, skills: ['Oracle SCM', 'Supply Chain Analytics', 'ERP', 'SQL'] },
  { id: 'S004', rollNo: 'ISBM25-004', name: 'Vikrant Shandilya', hometown: 'Muzaffarpur', campus: 'Pune (Nande)', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Media & Comm', minor: 'Marketing', cgpa: 5.1, offerType: 'PPO', status: 'Placed', placedCompany: 'ABP Network', placedSector: 'Media & Communication', packageVal: 11.2, skills: ['Media Sales', 'Brand Strategy', 'Digital Campaigns'] },
  { id: 'S005', rollNo: 'ISBM25-005', name: 'Deergha Jain', hometown: 'Pune', campus: 'Pune (Nande)', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Finance', minor: 'Business Analytics', cgpa: 5.6, offerType: 'PPO', status: 'Placed', placedCompany: 'AllianceBernstein', placedSector: 'BFSI & Fintech', packageVal: 20.56, skills: ['Equity Research', 'Portfolio Mgmt', 'Python', 'Valuation'] },
  { id: 'S006', rollNo: 'ISBM25-006', name: 'Shreyansh Gangwar', hometown: 'Bareilly', campus: 'Pune (Nande)', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Finance', minor: 'Business Analytics', cgpa: 5.2, offerType: 'Final Campus', status: 'Placed', placedCompany: 'Deloitte', placedSector: 'Consulting & Advisory', packageVal: 11.4, skills: ['Taxation', 'Financial Advisory', 'Power BI'] },
  { id: 'S007', rollNo: 'ISBM25-007', name: 'Aman Singh', hometown: 'Jhansi', campus: 'Pune (Nande)', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Marketing', minor: 'Business Analytics', cgpa: 5.1, offerType: 'Final Campus', status: 'Placed', placedCompany: 'Hewlett Packard Enterprise (HPE)', placedSector: 'IT & ITES', packageVal: 13.5, skills: ['Enterprise Sales', 'B2B Marketing', 'CRM'] },
  { id: 'S008', rollNo: 'ISBM25-008', name: 'Architra Patra', hometown: 'Kolkata', campus: 'Kolkata', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Marketing', minor: 'Finance', cgpa: 5.2, offerType: 'Final Campus', status: 'Placed', placedCompany: 'Hewlett Packard Enterprise (HPE)', placedSector: 'IT & ITES', packageVal: 13.5, skills: ['Inside Sales', 'Account Management', 'Excel'] },
  { id: 'S009', rollNo: 'ISBM25-009', name: 'Akshata Deshpande', hometown: 'Pune', campus: 'Pune (Nande)', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Finance', minor: 'Business Analytics', cgpa: 5.3, offerType: 'Final Campus', status: 'Placed', placedCompany: 'PwC', placedSector: 'Consulting & Advisory', packageVal: 12.2, skills: ['Advisory', 'Audit', 'Financial Statements'] },
  { id: 'S010', rollNo: 'ISBM25-010', name: 'Tushar Saini', hometown: 'Muzaffarnagar', campus: 'Pune (Mulshi)', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Logistics & SCM', minor: 'Business Analytics', cgpa: 4.9, offerType: 'Final Campus', status: 'Placed', placedCompany: 'GEP Worldwide', placedSector: 'Consulting & Advisory', packageVal: 9.8, skills: ['Procurement', 'Spend Analytics', 'SAP MM'] },
  { id: 'S011', rollNo: 'ISBM25-011', name: 'Vedant Vinod Patil', hometown: 'Sangli', campus: 'Pune (Mulshi)', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Marketing', minor: 'Finance', cgpa: 4.8, offerType: 'Final Campus', status: 'Placed', placedCompany: 'IDFC FIRST Bank', placedSector: 'BFSI & Fintech', packageVal: 9.5, skills: ['Retail Banking', 'Relationship Mgmt', 'Credit'] },
  { id: 'S012', rollNo: 'ISBM25-012', name: 'Rashi Sahu', hometown: 'Bhilai', campus: 'Bangalore', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Marketing', minor: 'Finance', cgpa: 4.9, offerType: 'Final Campus', status: 'Placed', placedCompany: 'ICICI Bank', placedSector: 'BFSI & Fintech', packageVal: 9.2, skills: ['Wealth Advisory', 'Client Acquisition', 'BFSI Sales'] },
  { id: 'S013', rollNo: 'ISBM25-013', name: 'Sagnik Chakraborty', hometown: 'Kolkata', campus: 'Kolkata', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Marketing', minor: 'Logistics & SCM', cgpa: 5.2, offerType: 'Final Campus', status: 'Placed', placedCompany: 'Trident Group India', placedSector: 'Conglomerate & Others', packageVal: 16.5, skills: ['Key Account Mgmt', 'Export Marketing', 'Strategy'] },
  { id: 'S014', rollNo: 'ISBM25-014', name: 'Stuti Sharma', hometown: 'Jaipur', campus: 'Pune (Nande)', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Media & Comm', minor: 'Marketing', cgpa: 4.8, offerType: 'Final Campus', status: 'Placed', placedCompany: 'Madison World', placedSector: 'Media & Communication', packageVal: 7.8, skills: ['Media Planning', 'Brand Comm', 'Advertising'] },
  { id: 'S015', rollNo: 'ISBM25-015', name: 'Mrugraj Bhave', hometown: 'Pune', campus: 'Pune (Nande)', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Marketing', minor: 'Logistics & SCM', cgpa: 5.0, offerType: 'Final Campus', status: 'Placed', placedCompany: 'Volvo Eicher Commercial Vehicles', placedSector: 'Engineering & Logistics', packageVal: 10.8, skills: ['Channel Sales', 'Dealer Network', 'B2B Auto'] },
  { id: 'S016', rollNo: 'ISBM25-016', name: 'Aarav Kulkarni', hometown: 'Pune', campus: 'Pune (Nande)', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Marketing', minor: 'Business Analytics', cgpa: 5.1, offerType: 'Final Campus', status: 'Interviewing', placedCompany: null, placedSector: null, packageVal: null, skills: ['Power BI', 'Python', 'SQL', 'Digital Marketing'] },
  { id: 'S017', rollNo: 'ISBM25-017', name: 'Neha Sharma', hometown: 'Kolkata', campus: 'Kolkata', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Human Resources', minor: 'Business Analytics', cgpa: 4.5, offerType: 'Final Campus', status: 'Unplaced', placedCompany: null, placedSector: null, packageVal: null, skills: ['HR Analytics', 'Talent Acquisition', 'HRIS'] },
  { id: 'S018', rollNo: 'ISBM25-018', name: 'Devansh Patel', hometown: 'Indore', campus: 'Pune (Mulshi)', batch: 'Batch 2025-27', year: '2nd Year (Final Placement)', specialization: 'Media & Comm', minor: 'Marketing', cgpa: 4.3, offerType: 'Final Campus', status: 'Unplaced', placedCompany: null, placedSector: null, packageVal: null, skills: ['OTT Branding', 'PR Strategy', 'Content'] },

  // Batch 2024-26 (Final Placement — Reference Sheet)
  { id: 'S019', rollNo: 'ISBM24-001', name: 'Angel Dua', hometown: 'Delhi', campus: 'Pune (Nande)', batch: 'Batch 2024-26', year: '2nd Year (Final Placement)', specialization: 'Marketing', minor: 'Business Analytics', cgpa: 5.7, offerType: 'PPO', status: 'Placed', placedCompany: 'L.E.K. Consulting', placedSector: 'Consulting & Advisory', packageVal: 19.5, skills: ['Strategy Consulting', 'Market Sizing', 'Excel'] },
  { id: 'S020', rollNo: 'ISBM24-002', name: 'Tushar Singh', hometown: 'Delhi', campus: 'Pune (Nande)', batch: 'Batch 2024-26', year: '2nd Year (Final Placement)', specialization: 'Media & Comm', minor: 'Marketing', cgpa: 5.0, offerType: 'Final Campus', status: 'Placed', placedCompany: 'PVR Limited', placedSector: 'Media & Communication', packageVal: 10.5, skills: ['Partnerships', 'Brand Marketing', 'Media Sales'] },
  { id: 'S021', rollNo: 'ISBM24-003', name: 'Kanika Goel', hometown: 'Bathinda', campus: 'Bangalore', batch: 'Batch 2024-26', year: '2nd Year (Final Placement)', specialization: 'Human Resources', minor: 'Marketing', cgpa: 5.2, offerType: 'PPO', status: 'Placed', placedCompany: 'Bajaj Allianz General Insurance', placedSector: 'BFSI & Fintech', packageVal: 11.0, skills: ['HRBP', 'Talent Management', 'Compensation'] },
  { id: 'S022', rollNo: 'ISBM24-004', name: 'Pranav Deshmukh', hometown: 'Mumbai', campus: 'Pune (Nande)', batch: 'Batch 2024-26', year: '2nd Year (Final Placement)', specialization: 'Marketing', minor: 'Business Analytics', cgpa: 5.8, offerType: 'Final Campus', status: 'Placed', placedCompany: 'Orane Consulting', placedSector: 'Consulting & Advisory', packageVal: 25.0, skills: ['SAP Consulting', 'Enterprise Strategy', 'Analytics'] },
  { id: 'S023', rollNo: 'ISBM24-005', name: 'Jaie Thakare', hometown: 'Nashik', campus: 'Pune (Nande)', batch: 'Batch 2024-26', year: '2nd Year (Final Placement)', specialization: 'Finance', minor: 'Marketing', cgpa: 4.9, offerType: 'Final Campus', status: 'Placed', placedCompany: 'Motilal Oswal Financial Services', placedSector: 'BFSI & Fintech', packageVal: 8.8, skills: ['Wealth Mgmt', 'Equity Advisory', 'Mutual Funds'] },
  { id: 'S024', rollNo: 'ISBM24-006', name: 'Siddhant Mahapatra', hometown: 'Sambalpur', campus: 'Bangalore', batch: 'Batch 2024-26', year: '2nd Year (Final Placement)', specialization: 'Human Resources', minor: 'Marketing', cgpa: 5.1, offerType: 'PPO', status: 'Placed', placedCompany: 'Third Wave Coffee', placedSector: 'E-Commerce & Retail', packageVal: 11.5, skills: ['People Operations', 'Retail HR', 'L&D'] },

  // Batch 2026-28 (1st Year — Summer Internship Program)
  { id: 'S025', rollNo: 'ISBM26-101', name: 'Riya Deshmukh', hometown: 'Pune', campus: 'Pune (Mulshi)', batch: 'Batch 2026-28 (SIP)', year: '1st Year (Summer Internship)', specialization: 'Marketing', minor: 'Human Resources', cgpa: 5.2, offerType: 'Summer Internship', status: 'Shortlisted', placedCompany: null, placedSector: null, packageVal: null, skills: ['Market Research', 'Brand Audit', 'Digital Marketing'] },
  { id: 'S026', rollNo: 'ISBM26-102', name: 'Arjun Nair', hometown: 'Kochi', campus: 'Pune (Nande)', batch: 'Batch 2026-28 (SIP)', year: '1st Year (Summer Internship)', specialization: 'Finance', minor: 'Business Analytics', cgpa: 5.6, offerType: 'Summer Internship', status: 'Placed', placedCompany: 'AllianceBernstein', placedSector: 'BFSI & Fintech', packageVal: 95, skills: ['Financial Modeling', 'Python', 'Equity Research'] },
  { id: 'S027', rollNo: 'ISBM26-103', name: 'Divya Krishnan', hometown: 'Chennai', campus: 'Bangalore', batch: 'Batch 2026-28 (SIP)', year: '1st Year (Summer Internship)', specialization: 'Marketing', minor: 'Business Analytics', cgpa: 5.4, offerType: 'Summer Internship', status: 'Placed', placedCompany: 'Hindustan Unilever (HUL)', placedSector: 'FMCG & FMCD', packageVal: 65, skills: ['Consumer Insights', 'Power BI', 'GTM Strategy'] },
  { id: 'S028', rollNo: 'ISBM26-104', name: 'Karan Singh', hometown: 'Lucknow', campus: 'Pune (Mulshi)', batch: 'Batch 2026-28 (SIP)', year: '1st Year (Summer Internship)', specialization: 'Logistics & SCM', minor: 'Business Analytics', cgpa: 4.9, offerType: 'Summer Internship', status: 'Placed', placedCompany: 'DHL Supply Chain', placedSector: 'Engineering & Logistics', packageVal: 35, skills: ['Warehouse Ops', 'Six Sigma', 'Inventory Opt'] },
  { id: 'S029', rollNo: 'ISBM26-105', name: 'Ananya Mohanty', hometown: 'Bhubaneswar', campus: 'Kolkata', batch: 'Batch 2026-28 (SIP)', year: '1st Year (Summer Internship)', specialization: 'Human Resources', minor: 'Marketing', cgpa: 5.0, offerType: 'Summer Internship', status: 'Placed', placedCompany: 'Bajaj Allianz General Insurance', placedSector: 'BFSI & Fintech', packageVal: 20, skills: ['Talent Acquisition', 'HR Ops', 'Employee Engagement'] },
  { id: 'S030', rollNo: 'ISBM26-106', name: 'Sourav Sen', hometown: 'Kolkata', campus: 'Kolkata', batch: 'Batch 2026-28 (SIP)', year: '1st Year (Summer Internship)', specialization: 'Media & Comm', minor: 'Marketing', cgpa: 4.7, offerType: 'Summer Internship', status: 'Placed', placedCompany: 'Ogilvy & Mather', placedSector: 'Media & Communication', packageVal: 9, skills: ['Copywriting', 'Account Planning', 'Social Media'] },
  { id: 'S031', rollNo: 'ISBM26-107', name: 'Pranav Joshi', hometown: 'Nagpur', campus: 'Bangalore', batch: 'Batch 2026-28 (SIP)', year: '1st Year (Summer Internship)', specialization: 'Finance', minor: 'Business Analytics', cgpa: 4.6, offerType: 'Summer Internship', status: 'Unplaced', placedCompany: null, placedSector: null, packageVal: null, skills: ['Credit Risk', 'Banking', 'Accounting'] },
];

// Active Campus Drives (Sourced from Prospectus 2027 Compensation Slabs)
const INITIAL_DRIVES = [
  {
    id: 'D001',
    company: 'Orane Consulting',
    sector: 'Consulting & Advisory',
    tier: 'Dream',
    track: '2nd Year (Final Placement)',
    role: 'SAP & Strategy Consultant',
    packageVal: 25.0,
    minCgpa: 4.5,
    branches: ['Marketing', 'Finance', 'Logistics & SCM', 'Business Analytics'],
    campuses: ['Pune (Nande)', 'Pune (Mulshi)', 'Bangalore', 'Kolkata'],
    date: '2027-01-12',
    applicants: 38,
    jd: 'Lead enterprise SAP transformation, client discovery workshops, and functional advisory engagements across global accounts. Selection: Aptitude + Case Study + 2 Interview Rounds.',
  },
  {
    id: 'D002',
    company: 'BNY (Bank of New York)',
    sector: 'BFSI & Fintech',
    tier: 'Dream',
    track: '2nd Year (Final Placement)',
    role: 'Associate — Global Operations & Finance',
    packageVal: 14.5,
    minCgpa: 4.2,
    branches: ['Finance', 'Business Analytics', 'Marketing'],
    campuses: ['Pune (Nande)', 'Pune (Mulshi)', 'Bangalore', 'Kolkata'],
    date: '2027-01-16',
    applicants: 52,
    jd: 'Manage global asset servicing, risk analytics, and capital market operations. High PPO conversion history at ISB&M Pune. Selection: Online Assessment + Technical + HR Round.',
  },
  {
    id: 'D003',
    company: 'Trinamix Inc',
    sector: 'IT & ITES',
    tier: 'Dream',
    track: '2nd Year (Final Placement)',
    role: 'Associate Business Analyst (SCM & ERP)',
    packageVal: 18.0,
    minCgpa: 4.2,
    branches: ['Logistics & SCM', 'Business Analytics', 'Marketing'],
    campuses: ['Pune (Nande)', 'Bangalore', 'Kolkata'],
    date: '2027-01-19',
    applicants: 34,
    jd: 'Implement Oracle Cloud SCM, supply chain planning models, and industry 4.0 analytics for global manufacturing clients. Selection: Domain Test + Case Interview.',
  },
  {
    id: 'D004',
    company: 'Hewlett Packard Enterprise (HPE)',
    sector: 'IT & ITES',
    tier: 'Tier-1',
    track: '2nd Year (Final Placement)',
    role: 'Sales Consultant & Account Specialist',
    packageVal: 13.5,
    minCgpa: 3.8,
    branches: ['Marketing', 'Business Analytics', 'Finance'],
    campuses: ['Pune (Nande)', 'Pune (Mulshi)', 'Bangalore', 'Kolkata'],
    date: '2027-01-22',
    applicants: 47,
    jd: 'Drive enterprise cloud & edge-to-cloud solutions sales across Indian and APAC territories. Selection: Group Discussion + Sales Pitch + Panel Interview.',
  },
  {
    id: 'D005',
    company: 'Deloitte',
    sector: 'Consulting & Advisory',
    tier: 'Tier-1',
    track: '2nd Year (Final Placement)',
    role: 'Consultant — Tax & Risk Advisory',
    packageVal: 11.4,
    minCgpa: 3.8,
    branches: ['Finance', 'Marketing', 'Human Resources', 'Business Analytics'],
    campuses: ['Pune (Nande)', 'Pune (Mulshi)', 'Bangalore', 'Kolkata'],
    date: '2027-01-25',
    applicants: 64,
    jd: 'Support corporate taxation, M&A diligence, and business risk consulting across Fortune 500 clients. Selection: Aptitude + Case Discussion + Personal Interview.',
  },
  {
    id: 'D006',
    company: 'AllianceBernstein',
    sector: 'BFSI & Fintech',
    tier: 'Dream',
    track: '1st Year (Summer Internship)',
    role: 'Summer Investment Research Intern',
    packageVal: 95,
    minCgpa: 4.5,
    branches: ['Finance', 'Business Analytics'],
    campuses: ['Pune (Nande)', 'Bangalore'],
    date: '2027-01-18',
    applicants: 29,
    jd: '8–10 week paid summer internship in Pune covering equity valuation, fixed income modeling, and portfolio analytics. Strong PPO pathway (₹20+ LPA).',
  },
  {
    id: 'D007',
    company: 'Hindustan Unilever (HUL)',
    sector: 'FMCG & FMCD',
    tier: 'Dream',
    track: '1st Year (Summer Internship)',
    role: 'Summer Brand & GTM Intern',
    packageVal: 65,
    minCgpa: 4.2,
    branches: ['Marketing', 'Media & Comm', 'Business Analytics'],
    campuses: ['Pune (Nande)', 'Pune (Mulshi)', 'Bangalore', 'Kolkata'],
    date: '2027-01-24',
    applicants: 41,
    jd: 'Live consumer research and trade marketing project across West & South India retail channels. Duration: 8–10 weeks.',
  },
  {
    id: 'D008',
    company: 'Bajaj Allianz General Insurance',
    sector: 'BFSI & Fintech',
    tier: 'Tier-1',
    track: '1st Year (Summer Internship)',
    role: 'Management Intern — HR & Distribution',
    packageVal: 20,
    minCgpa: 3.5,
    branches: ['Human Resources', 'Marketing', 'Finance'],
    campuses: ['Pune (Nande)', 'Pune (Mulshi)', 'Bangalore', 'Kolkata'],
    date: '2027-01-29',
    applicants: 55,
    jd: 'High-volume PPO partner of ISB&M. Work on agency distribution analytics, HRBP projects, or bancassurance partnerships.',
  },
  // Crashed / Zero-Hire Drives (0 students selected)
  {
    id: 'D009',
    company: 'Jaro Education',
    sector: 'E-Commerce & Retail',
    tier: 'Tier-2',
    track: '2nd Year (Final Placement)',
    role: 'Business Development Manager',
    packageVal: 8.5,
    minCgpa: 3.0,
    branches: ['Marketing', 'Finance', 'Human Resources'],
    campuses: ['Pune (Nande)', 'Pune (Mulshi)', 'Kolkata'],
    date: '2027-01-14',
    applicants: 26,
    crashReason: 'Hiring freeze — role deferred to next cycle',
    jd: 'Drive consultative B2C enrollments for executive certification programs across West & East India. Selection: Group Discussion + Sales Pitch.',
  },
  {
    id: 'D010',
    company: 'PhonePe',
    sector: 'BFSI & Fintech',
    tier: 'Dream',
    track: '2nd Year (Final Placement)',
    role: 'Product Analyst',
    packageVal: 16.0,
    minCgpa: 4.5,
    branches: ['Finance', 'Business Analytics', 'Marketing'],
    campuses: ['Pune (Nande)', 'Bangalore'],
    date: '2027-01-21',
    applicants: 19,
    crashReason: 'No candidate cleared final case interview bar',
    jd: 'Own payment funnel analytics, merchant retention cohorts, and product experimentation. Selection: SQL Assessment + Case Interview.',
  },
  {
    id: 'D011',
    company: 'Zomato',
    sector: 'E-Commerce & Retail',
    tier: 'Tier-1',
    track: '1st Year (Summer Internship)',
    role: 'Growth Strategy Intern',
    packageVal: 45,
    minCgpa: 4.0,
    branches: ['Marketing', 'Business Analytics', 'Logistics & SCM'],
    campuses: ['Pune (Nande)', 'Bangalore', 'Kolkata'],
    date: '2027-01-27',
    applicants: 31,
    crashReason: 'Requirement withdrawn post-shortlisting',
    jd: '8–10 week summer internship working on hyperlocal demand forecasting and restaurant growth playbooks.',
  },
];

const INITIAL_APPLICATIONS = [
  { id: 'A001', studentId: 'S016', driveId: 'D001', stage: 'Shortlisted', updatedAt: 'Dec 29, 2026' },
  { id: 'A002', studentId: 'S016', driveId: 'D004', stage: 'Interview', updatedAt: 'Dec 30, 2026' },
  { id: 'A003', studentId: 'S025', driveId: 'D007', stage: 'Shortlisted', updatedAt: 'Dec 30, 2026' },
  { id: 'A004', studentId: 'S017', driveId: 'D005', stage: 'Applied', updatedAt: 'Dec 31, 2026' },
  { id: 'A005', studentId: 'S018', driveId: 'D004', stage: 'Offer Extended', updatedAt: 'Dec 31, 2026' },
  { id: 'A006', studentId: 'S031', driveId: 'D006', stage: 'Interview', updatedAt: 'Dec 31, 2026' },
  { id: 'A007', studentId: 'S005', driveId: 'D002', stage: 'Placed', updatedAt: 'Dec 20, 2026' },
  { id: 'A008', studentId: 'S026', driveId: 'D006', stage: 'Placed', updatedAt: 'Dec 22, 2026' },
];

const INITIAL_GUEST_TALKS = [
  { id: 'GT-001', title: 'Careers in Product Analytics', speaker: 'Ananya Rao', organization: 'PhonePe', date: '2027-01-15', time: '11:00 AM', venue: 'Main Auditorium' },
  { id: 'GT-002', title: 'Building a Career in Consulting', speaker: 'Rohit Mehta', organization: 'Deloitte', date: '2027-01-22', time: '02:00 PM', venue: 'Seminar Hall 2' },
  { id: 'GT-003', title: 'The Future of Supply Chain', speaker: 'Kavya Iyer', organization: 'DHL', date: '2027-02-03', time: '10:30 AM', venue: 'Main Auditorium' },
];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================
function getBranchLabel(student) {
  if (!student) return '';
  if (student.minor && student.minor !== 'None' && student.minor !== student.specialization) {
    return `${student.specialization} / ${student.minor}`;
  }
  return student.specialization || '';
}

function exportToCSV(filename, headers, rows) {
  const escapeCell = (val) => {
    const str = val === null || val === undefined ? '' : String(val);
    if (/[",\n\r]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
    return str;
  };
  const csvContent = [headers.map(escapeCell).join(','), ...rows.map((row) => row.map(escapeCell).join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function validateAndReadImage(file, onSuccess, onError) {
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    onError('Please upload a valid image file (PNG, JPG, SVG, or WebP).');
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    onError('Image size must be under 5MB.');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') onSuccess(reader.result);
  };
  reader.onerror = () => onError('Failed to read image file.');
  reader.readAsDataURL(file);
}

// ============================================================================
// REUSABLE BRAND SUB-COMPONENTS
// ============================================================================
function ISBMCrest({ customLogo }) {
  const [imgError, setImgError] = useState(false);
  const src = customLogo || '/logo.jpg';

  useEffect(() => {
    setImgError(false);
  }, [customLogo]);

  return (
    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm shrink-0 overflow-hidden">
      {!imgError ? (
        <img src={src} alt="ISB&M Logo" onError={() => setImgError(true)} className="w-full h-full object-contain p-1" />
      ) : (
        <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 12C6 10.8954 6.89543 10 8 10H18C19.1046 10 20 10.8954 20 12V30C20 28.8954 19.1046 28 18 28H8C6.89543 28 6 28.8954 6 30V12Z" stroke={COLORS.orange} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M34 12C34 10.8954 33.1046 10 32 10H22C20.8954 10 20 10.8954 20 12V30C20 28.8954 20.8954 28 22 28H32C33.1046 28 34 28.8954 34 30V12Z" stroke={COLORS.orange} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="20" cy="6" r="2.5" fill={COLORS.deepTeal} />
          <path d="M10 15H16M10 19H16M24 15H30M24 19H30" stroke={COLORS.deepTeal} strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

function StudentAvatar({ student, size = 'md', lightBg = false }) {
  const initials = (student?.name || 'ST')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
  const sizeMap = {
    xs: 'w-7 h-7 text-[10px]',
    sm: 'w-9 h-9 text-xs',
    md: 'w-11 h-11 text-sm',
    lg: 'w-14 h-14 text-base',
    xl: 'w-16 h-16 text-xl',
  };

  if (student?.photo) {
    return (
      <img
        src={student.photo}
        alt={student.name}
        className={`${sizeMap[size] || sizeMap.md} rounded-full object-cover shrink-0 border-2 border-white shadow-xs`}
      />
    );
  }
  return (
    <div
      className={`${sizeMap[size] || sizeMap.md} rounded-full font-extrabold flex items-center justify-center shrink-0 shadow-xs`}
      style={{
        backgroundColor: lightBg ? COLORS.white : 'rgba(0, 133, 124, 0.14)',
        color: lightBg ? COLORS.forestGreen : COLORS.deepTeal,
      }}
    >
      {initials}
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Placed: { bg: 'rgba(164, 210, 51, 0.28)', color: COLORS.forestGreen, dot: COLORS.limeGreen },
    Shortlisted: { bg: 'rgba(56, 178, 166, 0.18)', color: COLORS.deepTeal, dot: COLORS.turquoise },
    Interviewing: { bg: 'rgba(243, 146, 0, 0.16)', color: COLORS.darkBrown, dot: COLORS.orange },
    Unplaced: { bg: '#f3f4f6', color: '#6b7280', dot: '#9ca3af' },
  };
  const s = styles[status] || styles.Unplaced;
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold" style={{ backgroundColor: s.bg, color: s.color }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.dot }} />
      {status}
    </span>
  );
}

function TrackBadge({ track }) {
  const isIntern = track?.includes('Internship');
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold"
      style={{
        backgroundColor: isIntern ? 'rgba(56, 178, 166, 0.2)' : 'rgba(0, 133, 124, 0.12)',
        color: isIntern ? COLORS.forestGreen : COLORS.deepTeal,
      }}
    >
      {isIntern ? '1st Yr • SIP' : '2nd Yr • Final'}
    </span>
  );
}

function TierBadge({ tier }) {
  if (tier === 'Dream') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-bold text-white shrink-0" style={{ backgroundColor: COLORS.darkBrown }}>
        <Award className="w-3 h-3" style={{ color: COLORS.orange }} /> Dream
      </span>
    );
  }
  if (tier === 'Tier-1') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-[10px] font-bold text-white shrink-0" style={{ backgroundColor: COLORS.lightBronze }}>
        Tier-1
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-[10px] font-bold shrink-0" style={{ backgroundColor: 'rgba(0, 133, 124, 0.14)', color: COLORS.deepTeal }}>
      Tier-2
    </span>
  );
}

// ============================================================================
// MAIN COMPONENT (DIRECT DROP-IN FOR ISBMportal-main/Placement.jsx)
// ============================================================================
export default function Placement({ user = null, initialRole = null, onLogout, studentAccount = null } = {}) {
  const [role, setRole] = useState(() => {
    if (initialRole) return initialRole;
    if (user?.role === 'student') return 'student';
    return 'admin';
  });
  const [activeTab, setActiveTab] = useState(() => (role === 'student' ? 'student-home' : 'dashboard'));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Global Filters (Synced across Analytics, Placement Sheet, Recruiters & Pipeline)
  const [selectedCampus, setSelectedCampus] = useState('All Campuses');
  const [selectedTrack, setSelectedTrack] = useState('All Tracks');
  const [selectedBatch, setSelectedBatch] = useState('All Batches');
  const [selectedSector, setSelectedSector] = useState('All Sectors');
  const [searchQuery, setSearchQuery] = useState('');

  // Analytics Interactive States
  const [selectedCtcSlab, setSelectedCtcSlab] = useState('All');
  const [selectedStipendSlab, setSelectedStipendSlab] = useState('All');
  const [batchProfileKey, setBatchProfileKey] = useState('Batch 2025-27');
  const [dashboardSubTab, setDashboardSubTab] = useState('specializations'); // 'specializations' | 'packages' | 'trends' | 'batch' | 'crashed'
  const [specModal, setSpecModal] = useState(null); // { spec: string, tab: 'All' | 'Placed' | 'Unplaced' }

  // Placement Sheet Sub-Filters
  const [specFilter, setSpecFilter] = useState('All');
  const [offerTypeFilter, setOfferTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [studentSortBy, setStudentSortBy] = useState('package_desc');

  // Recruiters Sub-View
  const [recruiterCatalogMode, setRecruiterCatalogMode] = useState('drives'); // 'drives' | 'business' | 'media'
  const [jdModalDrive, setJdModalDrive] = useState(null);

  // Institute Logo & Student Data (persisted photos)
  const [instituteLogo, setInstituteLogo] = useState(() => {
    try {
      return localStorage.getItem('isbm_institute_logo') || null;
    } catch {
      return null;
    }
  });
  const [logoMenuOpen, setLogoMenuOpen] = useState(false);

  const [students, setStudents] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('isbm_student_photos') || '{}');
      return INITIAL_STUDENTS.map((s) => ({ ...s, photo: saved[s.id] || null }));
    } catch {
      return INITIAL_STUDENTS.map((s) => ({ ...s, photo: null }));
    }
  });
  const [drives, setDrives] = useState(() => {
    try { const saved = JSON.parse(localStorage.getItem('isbm_placement_drives') || 'null'); return Array.isArray(saved) ? saved : INITIAL_DRIVES; }
    catch { return INITIAL_DRIVES; }
  });
  const [applications, setApplications] = useState(() => {
    try { const saved = JSON.parse(localStorage.getItem('isbm_placement_applications') || 'null'); return Array.isArray(saved) ? saved : INITIAL_APPLICATIONS; }
    catch { return INITIAL_APPLICATIONS; }
  });
  const [guestTalks, setGuestTalks] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('isbm_placement_guest_talks') || 'null');
      return Array.isArray(saved) ? saved : INITIAL_GUEST_TALKS;
    } catch {
      return INITIAL_GUEST_TALKS;
    }
  });
  const [newGuestTalk, setNewGuestTalk] = useState({ title: '', speaker: '', organization: '', date: '', time: '', venue: '' });
  const [demoStudentId, setDemoStudentId] = useState(studentAccount?.id || 'S016');

  useEffect(() => { localStorage.setItem('isbm_placement_drives', JSON.stringify(drives)); }, [drives]);
  useEffect(() => { localStorage.setItem('isbm_placement_applications', JSON.stringify(applications)); }, [applications]);

  // Modals & Drawers
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [showAddDrive, setShowAddDrive] = useState(false);
  const [selectedStudentDrawerId, setSelectedStudentDrawerId] = useState(null);
  const [toasts, setToasts] = useState([]);

  // File Input Refs
  const logoInputRef = useRef(null);
  const newStudentPhotoRef = useRef(null);
  const drawerPhotoRef = useRef(null);
  const studentViewPhotoRef = useRef(null);

  // Form States
  const [newStudent, setNewStudent] = useState({
    name: '',
    rollNo: '',
    hometown: 'Pune',
    campus: 'Pune (Nande)',
    batch: 'Batch 2025-27',
    year: '2nd Year (Final Placement)',
    specialization: 'Marketing',
    minor: 'Business Analytics',
    cgpa: '4.8',
    offerType: 'Final Campus',
    status: 'Unplaced',
    placedCompany: '',
    placedSector: 'BFSI & Fintech',
    packageVal: '',
    skills: 'Excel, SQL, Power BI',
    photo: null,
  });

  const [newDrive, setNewDrive] = useState({
    company: '',
    sector: 'Consulting & Advisory',
    role: '',
    tier: 'Dream',
    track: '2nd Year (Final Placement)',
    packageVal: '14.0',
    minCgpa: '3.5',
    campuses: ['Pune (Nande)', 'Pune (Mulshi)', 'Kolkata', 'Bangalore'],
    branches: ['Marketing', 'Finance', 'Business Analytics'],
    date: '2027-02-12',
    jd: 'End-to-end business analysis, client engagement, and strategic delivery. Selection: Aptitude Test + Case Study + Personal Interview.',
  });

  const addToast = (message, tone = 'teal') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3200);
  };

  // ============================================================================
  // IMAGE UPLOAD HANDLERS
  // ============================================================================
  const persistStudentPhoto = (studentId, dataUrl) => {
    try {
      const saved = JSON.parse(localStorage.getItem('isbm_student_photos') || '{}');
      if (dataUrl) saved[studentId] = dataUrl;
      else delete saved[studentId];
      localStorage.setItem('isbm_student_photos', JSON.stringify(saved));
    } catch {
      // Ignore quota errors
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
          // Ignore
        }
        setLogoMenuOpen(false);
        addToast('Institute logo updated!', 'lime');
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
    addToast('Reset to default ISB&M logo.');
  };

  const handleUpdateStudentPhoto = (studentId, e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    validateAndReadImage(
      file,
      (dataUrl) => {
        setStudents((prev) => prev.map((s) => (s.id === studentId ? { ...s, photo: dataUrl } : s)));
        persistStudentPhoto(studentId, dataUrl);
        addToast('Student photo updated!', 'lime');
      },
      (err) => addToast(err, 'orange')
    );
  };

  const handleRemoveStudentPhoto = (studentId) => {
    setStudents((prev) => prev.map((s) => (s.id === studentId ? { ...s, photo: null } : s)));
    persistStudentPhoto(studentId, null);
    addToast('Profile photo removed.');
  };

  // ============================================================================
  // FILTERED DATASETS & LIVE COMPUTATIONS
  // ============================================================================
  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return students.filter((s) => {
      const matchCampus = selectedCampus === 'All Campuses' || s.campus === selectedCampus;
      const matchTrack = selectedTrack === 'All Tracks' || s.year === selectedTrack;
      const matchBatch = selectedBatch === 'All Batches' || s.batch === selectedBatch;
      const matchSector = selectedSector === 'All Sectors' || s.placedSector === selectedSector;
      const matchSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.rollNo.toLowerCase().includes(q) ||
        (s.hometown && s.hometown.toLowerCase().includes(q)) ||
        s.campus.toLowerCase().includes(q) ||
        getBranchLabel(s).toLowerCase().includes(q) ||
        (s.placedCompany && s.placedCompany.toLowerCase().includes(q)) ||
        (s.placedSector && s.placedSector.toLowerCase().includes(q));
      return matchCampus && matchTrack && matchBatch && matchSector && matchSearch;
    });
  }, [students, selectedCampus, selectedTrack, selectedBatch, selectedSector, searchQuery]);

  const sheetStudents = useMemo(() => {
    const list = filteredStudents.filter((s) => {
      const matchSpec =
        specFilter === 'All' ||
        getBranchLabel(s) === specFilter ||
        s.specialization === specFilter ||
        s.minor === specFilter;
      const matchOffer = offerTypeFilter === 'All' || s.offerType === offerTypeFilter;
      const matchStatus =
        statusFilter === 'All' ||
        (statusFilter === 'All Unplaced' ? s.status !== 'Placed' : s.status === statusFilter);
      return matchSpec && matchOffer && matchStatus;
    });
    return [...list].sort((a, b) => {
      if (studentSortBy === 'package_desc') return (Number(b.packageVal) || 0) - (Number(a.packageVal) || 0);
      if (studentSortBy === 'cgpa_desc') return b.cgpa - a.cgpa;
      if (studentSortBy === 'company') return (a.placedCompany || 'zzz').localeCompare(b.placedCompany || 'zzz');
      if (studentSortBy === 'sector') return (a.placedSector || 'zzz').localeCompare(b.placedSector || 'zzz');
      return a.name.localeCompare(b.name);
    });
  }, [filteredStudents, specFilter, offerTypeFilter, statusFilter, studentSortBy]);

  const filteredDrives = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return drives.filter((d) => {
      const matchCampus = selectedCampus === 'All Campuses' || d.campuses.includes(selectedCampus);
      const matchTrack = selectedTrack === 'All Tracks' || d.track === selectedTrack;
      const matchSector = selectedSector === 'All Sectors' || d.sector === selectedSector;
      const matchSearch =
        !q ||
        d.company.toLowerCase().includes(q) ||
        d.sector.toLowerCase().includes(q) ||
        d.role.toLowerCase().includes(q) ||
        (d.jd && d.jd.toLowerCase().includes(q));
      return matchCampus && matchTrack && matchSector && matchSearch;
    });
  }, [drives, selectedCampus, selectedTrack, selectedSector, searchQuery]);

  const filteredApplications = useMemo(() => {
    return applications.filter((a) => {
      const s = students.find((st) => st.id === a.studentId) || (a.studentName ? { campus: a.studentCampus, year: a.studentYear } : null);
      const d = drives.find((dr) => dr.id === a.driveId);
      if (!s || !d) return false;
      const matchCampus = selectedCampus === 'All Campuses' || s.campus === selectedCampus;
      const matchTrack = selectedTrack === 'All Tracks' || s.year === selectedTrack;
      const matchSector = selectedSector === 'All Sectors' || d.sector === selectedSector;
      return matchCampus && matchTrack && matchSector;
    });
  }, [applications, students, drives, selectedCampus, selectedTrack, selectedSector]);

  // Crashed Companies (Onboarded drives with 0 students placed for that company & track)
  const crashedDrives = useMemo(() => {
    return filteredDrives
      .map((d) => {
        const hiredStudents = filteredStudents.filter(
          (s) => s.status === 'Placed' && s.placedCompany === d.company && s.year === d.track
        );
        return { ...d, hiredCount: hiredStudents.length };
      })
      .filter((d) => d.hiredCount === 0);
  }, [filteredDrives, filteredStudents]);

  // Live KPIs
  const kpis = useMemo(() => {
    const total = filteredStudents.length;
    const placed = filteredStudents.filter((s) => s.status === 'Placed');
    const unplacedList = filteredStudents.filter((s) => s.status !== 'Placed');
    const year1Students = filteredStudents.filter((s) => s.year.includes('Internship'));
    const year2Students = filteredStudents.filter((s) => !s.year.includes('Internship'));
    const placedYear1 = year1Students.filter((s) => s.status === 'Placed').length;
    const placedYear2 = year2Students.filter((s) => s.status === 'Placed').length;
    const unplacedYear1 = year1Students.length - placedYear1;
    const unplacedYear2 = year2Students.length - placedYear2;
    const ppoCount = placed.filter((s) => s.offerType === 'PPO').length;
    const rate = total ? Math.round((placed.length / total) * 100) : 0;
    const unplacedRate = total ? Math.round((unplacedList.length / total) * 100) : 0;

    const finalPkgs = placed
      .filter((s) => !s.year.includes('Internship'))
      .map((s) => Number(s.packageVal) || 0)
      .filter((v) => v > 0)
      .sort((a, b) => a - b);

    const internPkgs = placed
      .filter((s) => s.year.includes('Internship'))
      .map((s) => Number(s.packageVal) || 0)
      .filter((v) => v > 0);

    const avgFinal = finalPkgs.length ? (finalPkgs.reduce((a, b) => a + b, 0) / finalPkgs.length).toFixed(1) : '11.4';
    const maxFinal = finalPkgs.length ? Math.max(...finalPkgs).toFixed(2) : '20.56';
    const medianFinal = finalPkgs.length
      ? (finalPkgs.length % 2 === 1
          ? finalPkgs[Math.floor(finalPkgs.length / 2)]
          : (finalPkgs[finalPkgs.length / 2 - 1] + finalPkgs[finalPkgs.length / 2]) / 2
        ).toFixed(1)
      : '9.7';
    const avgIntern = internPkgs.length ? Math.round(internPkgs.reduce((a, b) => a + b, 0) / internPkgs.length) : 0;
    const hiredCompaniesCount = new Set(placed.map((s) => s.placedCompany).filter(Boolean)).size;
    const uniqueCompanies = new Set([
      ...filteredDrives.map((d) => d.company),
      ...placed.map((s) => s.placedCompany).filter(Boolean),
    ]).size;
    const crashedCount = new Set(crashedDrives.map((d) => d.company)).size;

    return {
      total,
      year1Count: year1Students.length,
      year2Count: year2Students.length,
      placedCount: placed.length,
      placedYear1,
      placedYear2,
      unplacedCount: unplacedList.length,
      unplacedYear1,
      unplacedYear2,
      unplacedRate,
      ppoCount,
      rate,
      avgFinal,
      maxFinal,
      medianFinal,
      avgIntern,
      uniqueCompanies,
      hiredCompaniesCount,
      drivesCount: filteredDrives.length,
      crashedCount,
    };
  }, [filteredStudents, filteredDrives, crashedDrives]);

  // Specialization-Wise Breakdown (Total, Placed, Not Placed) across all 6 Specializations
  const specBreakdown = useMemo(() => {
    return SPECIALIZATIONS.map((sp) => {
      const inSpec = filteredStudents.filter(
        (s) => s.specialization === sp || (sp === 'Business Analytics' && s.minor === 'Business Analytics')
      );
      const placed = inSpec.filter((s) => s.status === 'Placed');
      const unplaced = inSpec.filter((s) => s.status !== 'Placed');
      const notPlaced = unplaced.length;
      const pct = inSpec.length ? Math.round((placed.length / inSpec.length) * 100) : 0;
      const finalPkgs = placed
        .filter((s) => !s.year.includes('Internship'))
        .map((s) => Number(s.packageVal) || 0)
        .filter((v) => v > 0);
      const avgCtc = finalPkgs.length ? (finalPkgs.reduce((a, b) => a + b, 0) / finalPkgs.length).toFixed(1) : null;
      return {
        fullSpec: sp,
        short:
          sp === 'Human Resources'
            ? 'HR'
            : sp === 'Logistics & SCM'
            ? 'LSCM'
            : sp === 'Media & Comm'
            ? 'Media'
            : sp === 'Business Analytics'
            ? 'Analytics'
            : sp,
        Total: inSpec.length,
        Placed: placed.length,
        NotPlaced: notPlaced,
        pct,
        avgCtc,
        students: inSpec,
        placedStudents: placed,
        unplacedStudents: unplaced,
        pieData: [
          { name: 'Placed', value: placed.length, fill: COLORS.deepTeal },
          { name: 'Unplaced', value: notPlaced, fill: COLORS.orange },
        ],
      };
    });
  }, [filteredStudents]);

  // CTC Slab Distribution (Prospectus 2027 6 Slabs + Exact Student List)
  const ctcDistribution = useMemo(() => {
    const finals = filteredStudents
      .filter((s) => s.status === 'Placed' && !s.year.includes('Internship') && Number(s.packageVal) > 0)
      .sort((a, b) => Number(b.packageVal) - Number(a.packageVal));
    return CTC_SLABS.map((slab) => {
      const list = finals.filter((s) => {
        const v = Number(s.packageVal);
        return v >= slab.min && v < slab.max;
      });
      return { ...slab, count: list.length, students: list };
    });
  }, [filteredStudents]);

  // Internship Stipend Slab Distribution (₹0-10k to ₹1L+/mo + Exact Intern List)
  const stipendDistribution = useMemo(() => {
    const interns = filteredStudents
      .filter((s) => s.status === 'Placed' && s.year.includes('Internship') && Number(s.packageVal) > 0)
      .sort((a, b) => Number(b.packageVal) - Number(a.packageVal));
    return STIPEND_SLABS.map((slab) => {
      const list = interns.filter((s) => {
        const v = Number(s.packageVal);
        return v >= slab.min && v < slab.max;
      });
      return { ...slab, count: list.length, students: list };
    });
  }, [filteredStudents]);

  // ============================================================================
  // CSV EXPORT HANDLERS
  // ============================================================================
  const handleExportPlacementSheetCSV = () => {
    exportToCSV(
      `ISBM_Placement_Sheet_${selectedCampus.replace(/\s+/g, '_')}.csv`,
      ['Roll No', 'Student Name', 'Home Town', 'Campus', 'Batch', 'Track', 'Major / Minor', 'QPI/CGPA (6-pt)', 'Offer Type', 'Status', 'Company', 'Sector', 'Exact Offer'],
      sheetStudents.map((s) => [
        s.rollNo, s.name, s.hometown || '', s.campus, s.batch, s.year, getBranchLabel(s),
        s.cgpa.toFixed(2), s.offerType, s.status, s.placedCompany || 'N/A', s.placedSector || 'N/A',
        s.packageVal ? (s.year.includes('Internship') ? `Rs ${s.packageVal}k/mo` : `Rs ${s.packageVal} LPA`) : 'N/A',
      ])
    );
    addToast(`Exported ${sheetStudents.length} placement sheet records as CSV!`, 'lime');
  };

  const handleExportCtcCSV = () => {
    const rows = [];
    ctcDistribution
      .filter((b) => selectedCtcSlab === 'All' || b.id === selectedCtcSlab)
      .forEach((b) => {
        b.students.forEach((s) => {
          rows.push([b.label, s.name, s.rollNo, s.campus, s.hometown, getBranchLabel(s), s.placedCompany, s.offerType, `Rs ${Number(s.packageVal).toFixed(2)} LPA`]);
        });
      });
    exportToCSV(`ISBM_CTC_Wise_Students_${selectedCtcSlab}.csv`, ['CTC Slab', 'Student Name', 'Roll No', 'Campus', 'Home Town', 'Major / Minor', 'Company', 'Offer Type', 'Exact CTC'], rows);
    addToast(`Exported ${rows.length} CTC-wise records!`, 'lime');
  };

  const handleExportStipendCSV = () => {
    const rows = [];
    stipendDistribution
      .filter((b) => selectedStipendSlab === 'All' || b.id === selectedStipendSlab)
      .forEach((b) => {
        b.students.forEach((s) => {
          rows.push([b.label, s.name, s.rollNo, s.campus, s.hometown, getBranchLabel(s), s.placedCompany, `Rs ${s.packageVal}k/mo`]);
        });
      });
    exportToCSV(`ISBM_Stipend_Wise_Interns_${selectedStipendSlab}.csv`, ['Stipend Slab', 'Intern Name', 'Roll No', 'Campus', 'Home Town', 'Major / Minor', 'Company', 'Exact Stipend'], rows);
    addToast(`Exported ${rows.length} internship stipend records!`, 'lime');
  };

  const handleExportSpecCSV = () => {
    exportToCSV(
      'ISBM_Specialization_Wise_Placement.csv',
      ['Specialization', 'Total Students', 'Students Placed', 'Not Placed', 'Placement %', 'Avg Final CTC (LPA)'],
      specBreakdown.map((r) => [r.fullSpec, r.Total, r.Placed, r.NotPlaced, `${r.pct}%`, r.avgCtc ? `Rs ${r.avgCtc} LPA` : 'N/A'])
    );
    addToast('Exported Specialization-wise breakdown CSV!', 'lime');
  };

  const handleExportSingleSpecCSV = (specItem, tab) => {
    const list =
      tab === 'Placed' ? specItem.placedStudents : tab === 'Unplaced' ? specItem.unplacedStudents : specItem.students;
    exportToCSV(
      `ISBM_${specItem.short}_${tab}_Students.csv`,
      ['Roll No', 'Student Name', 'Home Town', 'Campus', 'Batch', 'Dual Spec', 'CGPA (6-pt)', 'Status', 'Company', 'Exact Offer'],
      list.map((s) => [
        s.rollNo,
        s.name,
        s.hometown || '',
        s.campus,
        s.batch,
        getBranchLabel(s),
        s.cgpa.toFixed(2),
        s.status,
        s.placedCompany || 'N/A',
        s.packageVal ? (s.year.includes('Internship') ? `Rs ${s.packageVal}k/mo` : `Rs ${s.packageVal} LPA`) : 'N/A',
      ])
    );
    addToast(`Exported ${list.length} ${specItem.fullSpec} (${tab}) students!`, 'lime');
  };

  const handleExportDrivesCSV = () => {
    exportToCSV(
      'ISBM_Recruiters_and_Drives.csv',
      ['Drive ID', 'Company', 'Sector', 'Tier', 'Track', 'Role', 'Offer', 'Min CGPA (6-pt)', 'Eligible Campuses', 'Date', 'Job Description'],
      filteredDrives.map((d) => [
        d.id, d.company, d.sector, d.tier, d.track, d.role,
        d.track.includes('Internship') ? `Rs ${d.packageVal}k/mo` : `Rs ${d.packageVal} LPA`,
        d.minCgpa, d.campuses.join('; '), d.date, d.jd,
      ])
    );
    addToast(`Exported ${filteredDrives.length} active drives & JDs!`, 'lime');
  };

  const handleExportCrashedCSV = () => {
    exportToCSV(
      `ISBM_Crashed_Companies_${selectedCampus.replace(/\s+/g, '_')}.csv`,
      ['Drive ID', 'Company', 'Sector', 'Tier', 'Track', 'Role', 'Offer', 'Applicants', 'Campuses', 'Date', 'Reason / Remarks'],
      crashedDrives.map((d) => [
        d.id,
        d.company,
        d.sector,
        d.tier,
        d.track,
        d.role,
        d.track.includes('Internship') ? `Rs ${d.packageVal}k/mo` : `Rs ${d.packageVal} LPA`,
        d.applicants,
        d.campuses.join('; '),
        d.date,
        d.crashReason || 'No students selected in active filter',
      ])
    );
    addToast(`Exported ${crashedDrives.length} crashed company records!`, 'lime');
  };

  // ============================================================================
  // MUTATION HANDLERS
  // ============================================================================
  const handleAddStudentSubmit = (e) => {
    e.preventDefault();
    const id = 'S' + String(students.length + 1).padStart(3, '0');
    const isPlaced = newStudent.status === 'Placed';
    const created = {
      id,
      rollNo: newStudent.rollNo.trim(),
      name: newStudent.name.trim(),
      hometown: newStudent.hometown.trim() || 'Pune',
      campus: newStudent.campus,
      batch: newStudent.batch,
      year: newStudent.year,
      specialization: newStudent.specialization,
      minor: newStudent.minor,
      cgpa: parseFloat(newStudent.cgpa) || 4.5,
      offerType: newStudent.offerType,
      status: newStudent.status,
      placedCompany: isPlaced ? newStudent.placedCompany.trim() || 'Campus Recruiter' : null,
      placedSector: isPlaced ? newStudent.placedSector : null,
      packageVal: isPlaced ? parseFloat(newStudent.packageVal) || (newStudent.year.includes('Internship') ? 40 : 11.4) : null,
      skills: newStudent.skills.split(',').map((s) => s.trim()).filter(Boolean),
      photo: newStudent.photo || null,
    };
    setStudents((prev) => [created, ...prev]);
    if (created.photo) persistStudentPhoto(id, created.photo);
    setShowAddStudent(false);
    addToast(`${created.name} added to Placement Sheet!`, 'lime');
  };

  const handleAddDriveSubmit = (e) => {
    e.preventDefault();
    if (newDrive.campuses.length === 0) {
      addToast('Select at least one campus.', 'orange');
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
      minCgpa: parseFloat(newDrive.minCgpa) || 3.5,
      campuses: newDrive.campuses,
      branches: newDrive.branches,
      date: newDrive.date,
      jd: newDrive.jd.trim(),
      applicants: 0,
    };
    setDrives((prev) => [created, ...prev]);
    setShowAddDrive(false);
    addToast(`${created.company} drive published!`, 'lime');
  };

  const handleAdvanceStage = (appId) => {
    const app = applications.find((a) => a.id === appId);
    if (!app) return;
    const idx = STAGES.indexOf(app.stage);
    if (idx < 0 || idx >= STAGES.length - 1) return;
    const nextStage = STAGES[idx + 1];

    setApplications((prev) => prev.map((a) => (a.id === appId ? { ...a, stage: nextStage, updatedAt: 'Just now' } : a)));
    const drive = drives.find((d) => d.id === app.driveId);
    const student = students.find((s) => s.id === app.studentId);
    if (student && drive) {
      const mapped = nextStage === 'Interview' ? 'Interviewing' : nextStage === 'Offer Extended' ? 'Shortlisted' : nextStage;
      setStudents((prev) =>
        prev.map((s) =>
          s.id === student.id
            ? {
                ...s,
                status: mapped,
                placedCompany: nextStage === 'Placed' ? drive.company : s.placedCompany,
                placedSector: nextStage === 'Placed' ? drive.sector : s.placedSector,
                packageVal: nextStage === 'Placed' ? drive.packageVal : s.packageVal,
              }
            : s
        )
      );
    }
    addToast(`${student?.name || 'Candidate'} moved to ${nextStage}!`, nextStage === 'Placed' ? 'lime' : 'teal');
  };

  const handleStudentApply = (driveId) => {
    const st = studentAccount || students.find((s) => s.id === demoStudentId);
    const dr = drives.find((d) => d.id === driveId);
    if (!st || !dr) return;
    if (applications.some((a) => a.studentId === st.id && a.driveId === dr.id)) return;
    setApplications((prev) => [
      { id: 'A' + String(prev.length + 1).padStart(3, '0'), studentId: st.id, studentName: st.name, studentCampus: st.campus, studentYear: st.year, studentCgpa: st.cgpa, driveId: dr.id, stage: 'Applied', updatedAt: 'Just now' },
      ...prev,
    ]);
    setDrives((prev) => prev.map((d) => (d.id === dr.id ? { ...d, applicants: d.applicants + 1 } : d)));
    addToast(`Applied to ${dr.company}!`, 'lime');
  };

  const handleAddGuestTalk = (event) => {
    event.preventDefault();
    const talk = Object.fromEntries(Object.entries(newGuestTalk).map(([key, value]) => [key, value.trim()]));
    if (Object.values(talk).some((value) => !value)) {
      addToast('Complete all guest talk details before saving.', 'orange');
      return;
    }
    const next = [{ ...talk, id: `GT-${Date.now()}` }, ...guestTalks].sort((a, b) => a.date.localeCompare(b.date));
    setGuestTalks(next);
    localStorage.setItem('isbm_placement_guest_talks', JSON.stringify(next));
    setNewGuestTalk({ title: '', speaker: '', organization: '', date: '', time: '', venue: '' });
    addToast('Guest talk added to the schedule.', 'lime');
  };

  // ============================================================================
  // NAVIGATION & DERIVED REFERENCES
  // ============================================================================
  const navItems =
    role === 'admin'
      ? [
          { id: 'dashboard', label: 'Placement Analytics', icon: LayoutDashboard },
          { id: 'sheet', label: 'Final & SIP Sheet', icon: Users },
          { id: 'recruiters', label: 'Recruiters & Drives', icon: Building2 },
          { id: 'pipeline', label: 'Pipeline & Policy', icon: GitBranch },
          { id: 'guest-talks', label: 'Guest Talks', icon: Mic },
        ]
      : [
          { id: 'student-home', label: 'My Placement Home', icon: LayoutDashboard },
          { id: 'student-drives', label: 'Eligible Drives', icon: Briefcase },
          { id: 'student-apps', label: 'My Applications', icon: FileCheck2 },
        ];

  const currentDemoStudent = studentAccount || students.find((s) => s.id === demoStudentId) || students[15] || students[0];
  const selectedStudentDrawer = students.find((s) => s.id === selectedStudentDrawerId) || null;
  const activeSpecModalItem = specModal ? specBreakdown.find((sp) => sp.fullSpec === specModal.spec) || null : null;
  const activeBatchProfile = OFFICIAL_BATCH_PROFILES[batchProfileKey];
  const hasFilters =
    selectedCampus !== 'All Campuses' ||
    selectedTrack !== 'All Tracks' ||
    selectedBatch !== 'All Batches' ||
    selectedSector !== 'All Sectors';

  return (
    <>
    <style>{placementCss}</style>
    <div className="min-h-screen flex w-full" style={{ backgroundColor: COLORS.canvas, color: COLORS.charcoal }}>
      {/* TOASTS */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto px-4 py-3 rounded-xl shadow-lg text-sm font-semibold text-white flex items-center gap-2.5"
            style={{
              backgroundColor: t.tone === 'orange' ? COLORS.orange : t.tone === 'lime' ? COLORS.forestGreen : COLORS.deepTeal,
              borderLeft: t.tone === 'lime' ? `4px solid ${COLORS.limeGreen}` : undefined,
            }}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      {/* MOBILE BACKDROP */}
      {mobileMenuOpen && <div onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-black/40 z-30 lg:hidden" />}

      {/* ==================== SIDEBAR ==================== */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 text-white flex flex-col justify-between shrink-0 shadow-xl transition-transform duration-300 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        style={{ backgroundColor: COLORS.forestGreen }}
      >
        <div>
          {/* Brand Header */}
          <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between relative">
            <div className="flex items-center gap-3">
              <div className="relative group">
                <ISBMCrest customLogo={instituteLogo} />
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  title="Upload Institute Logo"
                  className="absolute inset-0 rounded-xl bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                >
                  <Camera className="w-4 h-4" />
                </button>
                <input ref={logoInputRef} type="file" accept="image/*" onChange={handleInstituteLogoChange} className="hidden" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h1 className="text-lg font-extrabold tracking-tight leading-none text-white">ISB&amp;M</h1>
                  <button
                    type="button"
                    onClick={() => setLogoMenuOpen((o) => !o)}
                    className="p-1 rounded-md text-white/70 hover:text-white hover:bg-white/10"
                  >
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[10px] font-bold tracking-wider uppercase mt-1" style={{ color: COLORS.turquoise }}>
                  Placement Cell (I-Care)
                </p>
              </div>
            </div>
            <button onClick={() => setMobileMenuOpen(false)} className="lg:hidden text-white/80">
              <X className="w-5 h-5" />
            </button>

            {logoMenuOpen && (
              <div className="absolute left-4 right-4 top-full mt-2 bg-white rounded-xl shadow-xl border border-gray-200 p-2.5 z-50 space-y-1.5" style={{ color: COLORS.charcoal }}>
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold hover:bg-gray-100"
                  style={{ color: COLORS.deepTeal }}
                >
                  <Upload className="w-3.5 h-3.5" /> Upload / Change Logo
                </button>
                {instituteLogo && (
                  <button
                    type="button"
                    onClick={handleResetInstituteLogo}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-100"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset Logo
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Nav Links */}
          <nav className="px-3 py-5 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                    active ? 'text-white font-semibold shadow-sm ring-1 ring-white/15' : 'text-white/80 hover:bg-white/10 hover:text-white font-medium'
                  }`}
                  style={active ? { backgroundColor: COLORS.deepTeal } : undefined}
                >
                  <Icon className="w-4 h-4 shrink-0" style={{ color: active ? COLORS.limeGreen : COLORS.turquoise }} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Season Progress & Official Accreditations */}
        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="bg-white/10 rounded-xl p-3">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-white/85 font-medium">Placement Progress</span>
              <span className="font-bold" style={{ color: COLORS.limeGreen }}>{kpis.rate}%</span>
            </div>
            <div className="w-full h-2 bg-black/25 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-500" style={{ width: `${kpis.rate}%`, backgroundColor: COLORS.limeGreen }} />
            </div>
            <p className="text-[10px] text-white/75 mt-1.5">
              4 Campuses • 260+ Recruiters
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex-1 rounded-lg overflow-hidden bg-white text-center shadow-xs">
              <div className="flex h-1.5">
                <div className="w-1/2" style={{ backgroundColor: COLORS.forestGreen }} />
                <div className="w-1/2" style={{ backgroundColor: COLORS.limeGreen }} />
              </div>
              <div className="py-1 px-1.5">
                <span className="block text-[10px] font-extrabold leading-tight" style={{ color: COLORS.charcoal }}>AACSB</span>
                <span className="block text-[8px] font-bold uppercase text-white rounded-xs px-1 mt-0.5" style={{ backgroundColor: COLORS.turquoise }}>Member</span>
              </div>
            </div>
            <div className="flex-1 rounded-lg overflow-hidden bg-white text-center shadow-xs">
              <div className="flex h-1.5">
                <div className="w-1/2" style={{ backgroundColor: COLORS.lightBronze }} />
                <div className="w-1/2" style={{ backgroundColor: COLORS.darkBrown }} />
              </div>
              <div className="py-1 px-1.5">
                <span className="block text-[10px] font-extrabold leading-tight" style={{ color: COLORS.darkBrown }}>BGA</span>
                <span className="block text-[8px] font-bold uppercase text-white rounded-xs px-1 mt-0.5" style={{ backgroundColor: COLORS.lightBronze }}>Accredited</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* ==================== MAIN CONTENT ==================== */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP HEADER & UNIFIED FILTER BAR */}
        <header className="sticky top-0 z-20 bg-white border-b border-gray-200/80 px-4 sm:px-6 py-3 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-1 min-w-[200px]">
              <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100">
                <Menu className="w-5 h-5" />
              </button>
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search student, company, hometown, sector..."
                  className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none"
                  style={{ backgroundColor: COLORS.canvas }}
                />
              </div>
            </div>

            {/* Admin / Student Switcher */}
            <div className="flex items-center p-1 rounded-xl border border-gray-200" style={{ backgroundColor: COLORS.canvas }}>
              <button
                onClick={() => {
                  setRole('admin');
                  setActiveTab('dashboard');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  role === 'admin' ? 'text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
                }`}
                style={role === 'admin' ? { backgroundColor: COLORS.deepTeal } : undefined}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Placement Cell</span>
              </button>
              <button
                onClick={() => {
                  setRole('student');
                  setActiveTab('student-home');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  role === 'student' ? 'text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
                }`}
                style={role === 'student' ? { backgroundColor: COLORS.deepTeal } : undefined}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Student View</span>
              </button>
            </div>
            {onLogout && <button type="button" onClick={onLogout} className="px-3 py-2 rounded-lg text-sm font-semibold text-white whitespace-nowrap" style={{ backgroundColor: COLORS.forestGreen }}>Sign out</button>}
          </div>

          {/* Global Filters (Admin) */}
          {role === 'admin' && (
            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-gray-100">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" style={{ color: COLORS.deepTeal }} />
                  <select
                    value={selectedCampus}
                    onChange={(e) => setSelectedCampus(e.target.value)}
                    className="px-2.5 py-1.5 text-xs font-semibold rounded-xl border border-gray-200 bg-white focus:outline-none"
                  >
                    <option value="All Campuses">All Campuses (4)</option>
                    {CAMPUSES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" style={{ color: COLORS.lightBronze }} />
                  <select
                    value={selectedBatch}
                    onChange={(e) => setSelectedBatch(e.target.value)}
                    className="px-2.5 py-1.5 text-xs font-semibold rounded-xl border border-gray-200 bg-white focus:outline-none"
                  >
                    {BATCHES.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>

                <div className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" style={{ color: COLORS.orange }} />
                  <select
                    value={selectedSector}
                    onChange={(e) => setSelectedSector(e.target.value)}
                    className="px-2.5 py-1.5 text-xs font-semibold rounded-xl border border-gray-200 bg-white focus:outline-none"
                  >
                    <option value="All Sectors">All Sectors (8)</option>
                    {SECTORS.map((sec) => <option key={sec} value={sec}>{sec}</option>)}
                  </select>
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl border border-gray-200" style={{ backgroundColor: COLORS.canvas }}>
                  {TRACK_FILTERS.map((tr) => {
                    const active = selectedTrack === tr;
                    return (
                      <button
                        key={tr}
                        onClick={() => setSelectedTrack(tr)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                          active ? 'text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
                        }`}
                        style={active ? { backgroundColor: tr.includes('Internship') ? COLORS.turquoise : COLORS.deepTeal } : undefined}
                      >
                        {tr === 'All Tracks' ? 'All Years' : tr.includes('Internship') ? '1st Yr (SIP)' : '2nd Yr (Final)'}
                      </button>
                    );
                  })}
                </div>
              </div>

              {hasFilters && (
                <button
                  onClick={() => {
                    setSelectedCampus('All Campuses');
                    setSelectedTrack('All Tracks');
                    setSelectedBatch('All Batches');
                    setSelectedSector('All Sectors');
                    addToast('Filters reset');
                  }}
                  className="text-xs font-bold hover:underline"
                  style={{ color: COLORS.orange }}
                >
                  Reset Filters
                </button>
              )}
            </div>
          )}
        </header>

        {/* ==================== MAIN VIEWPORT ==================== */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          {/* -------------------- TAB 1: PLACEMENT ANALYTICS (CLEAN TABBED DASHBOARD) -------------------- */}
          {role === 'admin' && activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Clean Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight">Placement Dashboard</h2>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {selectedCampus} • {selectedBatch} • {selectedTrack === 'All Tracks' ? '1st & 2nd Year Combined' : selectedTrack}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleExportPlacementSheetCSV}
                    className="px-3.5 py-2 text-xs sm:text-sm font-semibold bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-1.5"
                    style={{ color: COLORS.deepTeal }}
                  >
                    <Download className="w-4 h-4" /> Export CSV
                  </button>
                  <button
                    onClick={() => setShowAddStudent(true)}
                    className="px-3.5 py-2 text-xs sm:text-sm font-semibold bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-1.5"
                    style={{ color: COLORS.deepTeal }}
                  >
                    <Plus className="w-4 h-4" /> Add Student
                  </button>
                  <button
                    onClick={() => setShowAddDrive(true)}
                    className="px-4 py-2 text-xs sm:text-sm font-semibold text-white rounded-xl shadow-xs flex items-center gap-1.5"
                    style={{ backgroundColor: COLORS.deepTeal }}
                  >
                    <Plus className="w-4 h-4" /> Post Drive
                  </button>
                </div>
              </div>

              {/* 5 Focused KPI Cards: Batch Total (1st/2nd Yr), Placed, Unplaced, Onboarded, Crashed */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {/* 1. Total Batch Students (1st & 2nd Yr) */}
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter('All');
                    setActiveTab('sheet');
                  }}
                  className="text-left bg-white rounded-2xl p-4 border border-gray-200/80 shadow-xs hover:shadow-md hover:border-teal-600/40 transition-all"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Total Students</span>
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(0, 133, 124, 0.12)', color: COLORS.deepTeal }}>
                      <Users className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold mt-2.5" style={{ color: COLORS.charcoal }}>{kpis.total}</p>
                  <div className="flex flex-wrap items-center gap-1.5 mt-2">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold" style={{ backgroundColor: 'rgba(56, 178, 166, 0.16)', color: COLORS.forestGreen }}>
                      1st Yr: {kpis.year1Count}
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold" style={{ backgroundColor: 'rgba(0, 133, 124, 0.12)', color: COLORS.deepTeal }}>
                      2nd Yr: {kpis.year2Count}
                    </span>
                  </div>
                </button>

                {/* 2. Placed Students */}
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter('Placed');
                    setActiveTab('sheet');
                  }}
                  className="text-left bg-white rounded-2xl p-4 border border-gray-200/80 shadow-xs hover:shadow-md hover:border-lime-500/60 transition-all"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Placed</span>
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(164, 210, 51, 0.28)', color: COLORS.forestGreen }}>
                      <UserCheck className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold" style={{ color: COLORS.deepTeal }}>{kpis.placedCount}</span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold" style={{ backgroundColor: 'rgba(164, 210, 51, 0.3)', color: COLORS.forestGreen }}>
                      {kpis.rate}%
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-2">
                    1st Yr: <strong>{kpis.placedYear1}</strong> • 2nd Yr: <strong>{kpis.placedYear2}</strong> ({kpis.ppoCount} PPO)
                  </p>
                </button>

                {/* 3. Unplaced Students */}
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter('All Unplaced');
                    setActiveTab('sheet');
                  }}
                  className="text-left bg-white rounded-2xl p-4 border border-gray-200/80 shadow-xs hover:shadow-md hover:border-amber-500/50 transition-all"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Unplaced</span>
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(243, 146, 0, 0.14)', color: COLORS.orange }}>
                      <UserX className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold" style={{ color: COLORS.orange }}>{kpis.unplacedCount}</span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold" style={{ backgroundColor: 'rgba(243, 146, 0, 0.14)', color: COLORS.darkBrown }}>
                      {kpis.unplacedRate}%
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-2">
                    1st Yr: <strong>{kpis.unplacedYear1}</strong> • 2nd Yr: <strong>{kpis.unplacedYear2}</strong>
                  </p>
                </button>

                {/* 4. Onboarded Companies */}
                <button
                  type="button"
                  onClick={() => setActiveTab('recruiters')}
                  className="text-left bg-white rounded-2xl p-4 border border-gray-200/80 shadow-xs hover:shadow-md hover:border-teal-600/40 transition-all"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Onboarded Cos.</span>
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(166, 124, 82, 0.16)', color: COLORS.darkBrown }}>
                      <Building2 className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold mt-2.5" style={{ color: COLORS.forestGreen }}>{kpis.uniqueCompanies}</p>
                  <p className="text-[11px] text-gray-500 mt-2">
                    <strong>{kpis.hiredCompaniesCount}</strong> Hired • {kpis.drivesCount} Drives Listed
                  </p>
                </button>

                {/* 5. Crashed Companies (0 Students Taken) */}
                <button
                  type="button"
                  onClick={() => setDashboardSubTab('crashed')}
                  className="text-left bg-white rounded-2xl p-4 border shadow-xs hover:shadow-md transition-all"
                  style={{ borderColor: kpis.crashedCount > 0 ? 'rgba(122, 73, 30, 0.35)' : '#e5e7eb' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: COLORS.darkBrown }}>Crashed Cos.</span>
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(122, 73, 30, 0.12)', color: COLORS.darkBrown }}>
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold" style={{ color: COLORS.darkBrown }}>{kpis.crashedCount}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ backgroundColor: 'rgba(122, 73, 30, 0.12)', color: COLORS.darkBrown }}>
                      0 Hired
                    </span>
                  </div>
                  <p className="text-[11px] mt-2 font-semibold" style={{ color: COLORS.orange }}>
                    No student selected → View list
                  </p>
                </button>
              </div>

              {/* Clean Sub-Tab Navigation (Separates Sections So Dashboard Is Never Overcrowded) */}
              <div className="bg-white p-1.5 rounded-2xl border border-gray-200/80 shadow-xs flex flex-wrap gap-1.5">
                {[
                  { id: 'specializations', label: 'Specialization Pie Charts', icon: PieChartIcon },
                  { id: 'packages', label: 'CTC & Stipend Ranges', icon: IndianRupee },
                  { id: 'trends', label: 'Trends & Sector Share', icon: BarChart3 },
                  { id: 'batch', label: 'Batch Profile & Mix', icon: Users },
                  { id: 'crashed', label: `Crashed Companies (${kpis.crashedCount})`, icon: AlertTriangle },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = dashboardSubTab === tab.id;
                  const isCrashedTab = tab.id === 'crashed';
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setDashboardSubTab(tab.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                        active ? 'text-white shadow-xs' : 'text-gray-600 hover:bg-gray-100'
                      }`}
                      style={
                        active
                          ? { backgroundColor: isCrashedTab ? COLORS.darkBrown : COLORS.deepTeal }
                          : undefined
                      }
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* SUB-TAB 1: SPECIALIZATION-WISE SOLID CIRCLE PIE CHART CARDS */}
              {dashboardSubTab === 'specializations' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold">Specialization-Wise Placement Overview</h3>
                      <p className="text-xs text-gray-500">
                        Solid pie charts showing Placed vs Unplaced • Click any card or count row to open the student list popup
                      </p>
                    </div>
                    <button
                      onClick={handleExportSpecCSV}
                      className="px-3 py-1.5 text-xs font-bold bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-1.5"
                      style={{ color: COLORS.deepTeal }}
                    >
                      <Download className="w-3.5 h-3.5" /> Export All Specs CSV
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {specBreakdown.map((sp) => {
                      const chartSlices =
                        sp.Total > 0 ? sp.pieData : [{ name: 'Empty', value: 1, fill: '#e5e7eb' }];
                      return (
                        <div
                          key={sp.fullSpec}
                          onClick={() => setSpecModal({ spec: sp.fullSpec, tab: 'All' })}
                          className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs hover:shadow-md hover:border-teal-600/50 transition-all cursor-pointer flex flex-col justify-between group"
                        >
                          <div className="flex items-start justify-between gap-2 mb-3">
                            <div>
                              <h4 className="text-sm font-extrabold group-hover:underline" style={{ color: COLORS.forestGreen }}>
                                {sp.fullSpec}
                              </h4>
                              <p className="text-[11px] text-gray-500">
                                {sp.avgCtc ? `Avg Final CTC: ₹${sp.avgCtc} LPA` : 'PGDM Specialization Track'}
                              </p>
                            </div>
                            <span
                              className="px-2.5 py-0.5 rounded-full text-xs font-extrabold shrink-0"
                              style={{ backgroundColor: 'rgba(164, 210, 51, 0.28)', color: COLORS.forestGreen }}
                            >
                              {sp.pct}% Placed
                            </span>
                          </div>

                          <div className="grid grid-cols-12 gap-3 items-center my-1">
                            {/* Solid Circle Pie Chart (No Ring / No innerRadius) */}
                            <div className="col-span-5 h-32">
                              <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                  <Pie
                                    data={chartSlices}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={48}
                                    paddingAngle={0}
                                    stroke={sp.Placed > 0 && sp.NotPlaced > 0 ? '#FFFFFF' : 'none'}
                                    strokeWidth={1.5}
                                  >
                                    {chartSlices.map((slice) => (
                                      <Cell key={slice.name} fill={slice.fill} />
                                    ))}
                                  </Pie>
                                  {sp.Total > 0 && (
                                    <Tooltip
                                      formatter={(val, name) => [`${val} Students`, name]}
                                      contentStyle={{ borderRadius: '10px', fontSize: '11px', padding: '4px 8px' }}
                                    />
                                  )}
                                </PieChart>
                              </ResponsiveContainer>
                            </div>

                            {/* Metric Pills: Total / Placed / Unplaced */}
                            <div className="col-span-7 space-y-2">
                              <div
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSpecModal({ spec: sp.fullSpec, tab: 'All' });
                                }}
                                className="flex items-center justify-between px-3 py-1.5 rounded-xl border border-gray-200/80 hover:bg-gray-50"
                                style={{ backgroundColor: COLORS.canvas }}
                              >
                                <span className="text-xs font-semibold text-gray-600">Total</span>
                                <span className="text-sm font-extrabold" style={{ color: COLORS.charcoal }}>{sp.Total}</span>
                              </div>
                              <div
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSpecModal({ spec: sp.fullSpec, tab: 'Placed' });
                                }}
                                className="flex items-center justify-between px-3 py-1.5 rounded-xl border hover:opacity-90"
                                style={{ backgroundColor: 'rgba(0, 133, 124, 0.08)', borderColor: 'rgba(0, 133, 124, 0.25)' }}
                              >
                                <span className="text-xs font-semibold flex items-center gap-1.5" style={{ color: COLORS.deepTeal }}>
                                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.deepTeal }} /> Placed
                                </span>
                                <span className="text-sm font-extrabold" style={{ color: COLORS.deepTeal }}>{sp.Placed}</span>
                              </div>
                              <div
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSpecModal({ spec: sp.fullSpec, tab: 'Unplaced' });
                                }}
                                className="flex items-center justify-between px-3 py-1.5 rounded-xl border hover:opacity-90"
                                style={{ backgroundColor: 'rgba(243, 146, 0, 0.1)', borderColor: 'rgba(243, 146, 0, 0.28)' }}
                              >
                                <span className="text-xs font-semibold flex items-center gap-1.5" style={{ color: COLORS.darkBrown }}>
                                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.orange }} /> Unplaced
                                </span>
                                <span className="text-sm font-extrabold" style={{ color: COLORS.orange }}>{sp.NotPlaced}</span>
                              </div>
                            </div>
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-[11px] font-bold" style={{ color: COLORS.deepTeal }}>
                            <span>Open {sp.short} Student List</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* SUB-TAB 2: FINAL PLACEMENT CTC RANGES + SUMMER INTERNSHIP STIPEND RANGES */}
              {dashboardSubTab === 'packages' && (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {/* Final Placement CTC Slabs */}
                  <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold">Final Placement Package Ranges (CTC in LPA)</h3>
                        <p className="text-xs text-gray-500">Click any range bar or pill to view exact students &amp; CTC</p>
                      </div>
                      <button onClick={handleExportCtcCSV} className="px-3 py-1.5 text-xs font-bold bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-1" style={{ color: COLORS.deepTeal }}>
                        <Download className="w-3.5 h-3.5" /> CSV
                      </button>
                    </div>

                    <div className="h-56 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ctcDistribution} margin={{ top: 5, right: 10, left: -18, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                          <XAxis dataKey="id" tick={{ fontSize: 11, fill: '#555' }} />
                          <YAxis tick={{ fontSize: 11, fill: '#555' }} />
                          <Tooltip
                            formatter={(val, name) => [name === 'sharePct' || name === 'Official Share (%)' ? `${val}% (Prospectus)` : `${val} Students`, name === 'sharePct' ? 'Official Share' : name]}
                            contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                          />
                          <Legend wrapperStyle={{ fontSize: '11px' }} />
                          <Bar
                            dataKey="sharePct"
                            name="Official Share (%)"
                            fill={COLORS.deepTeal}
                            radius={[6, 6, 0, 0]}
                            cursor="pointer"
                            onClick={(data) => {
                              const id = data?.id || data?.payload?.id;
                              if (id) setSelectedCtcSlab((prev) => (prev === id ? 'All' : id));
                            }}
                          />
                          <Bar
                            dataKey="count"
                            name="Students in Sheet"
                            fill={COLORS.limeGreen}
                            radius={[6, 6, 0, 0]}
                            cursor="pointer"
                            onClick={(data) => {
                              const id = data?.id || data?.payload?.id;
                              if (id) setSelectedCtcSlab((prev) => (prev === id ? 'All' : id));
                            }}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button
                        onClick={() => setSelectedCtcSlab('All')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold ${selectedCtcSlab === 'All' ? 'text-white' : 'bg-gray-100 text-gray-600'}`}
                        style={selectedCtcSlab === 'All' ? { backgroundColor: COLORS.deepTeal } : undefined}
                      >
                        All ({ctcDistribution.reduce((a, b) => a + b.count, 0)})
                      </button>
                      {ctcDistribution.map((b) => (
                        <button
                          key={b.id}
                          onClick={() => setSelectedCtcSlab(b.id)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold ${selectedCtcSlab === b.id ? 'text-white' : 'bg-gray-100 text-gray-600'}`}
                          style={selectedCtcSlab === b.id ? { backgroundColor: COLORS.forestGreen } : undefined}
                        >
                          {b.id}L ({b.count})
                        </button>
                      ))}
                    </div>

                    <div className="border border-gray-200/80 rounded-xl overflow-hidden max-h-64 overflow-y-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead className="sticky top-0 z-10">
                          <tr className="border-b border-gray-200 text-[10px] font-bold uppercase text-gray-500" style={{ backgroundColor: COLORS.canvas }}>
                            <th className="py-2 px-3">Student</th>
                            <th className="py-2 px-2">Campus &amp; Spec</th>
                            <th className="py-2 px-2">Company</th>
                            <th className="py-2 px-3 text-right">Exact CTC</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {ctcDistribution
                            .filter((b) => selectedCtcSlab === 'All' || b.id === selectedCtcSlab)
                            .flatMap((b) => b.students)
                            .map((s) => (
                              <tr key={s.id} onClick={() => setSelectedStudentDrawerId(s.id)} className="hover:bg-gray-50 cursor-pointer">
                                <td className="py-2 px-3 font-bold">
                                  {s.name}
                                  <span className="block text-[10px] font-normal text-gray-400">{s.hometown} • {s.offerType}</span>
                                </td>
                                <td className="py-2 px-2 text-gray-600">
                                  {s.campus}
                                  <span className="block text-[10px] text-gray-400">{getBranchLabel(s)}</span>
                                </td>
                                <td className="py-2 px-2 font-semibold">{s.placedCompany}</td>
                                <td className="py-2 px-3 text-right font-extrabold" style={{ color: COLORS.deepTeal }}>
                                  ₹{Number(s.packageVal).toFixed(2)} LPA
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Summer Internship Stipend Slabs */}
                  <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold">Summer Internship Stipend Ranges (₹0 – ₹1L+/mo)</h3>
                        <p className="text-xs text-gray-500">Click any stipend bracket to view interns &amp; exact monthly stipend</p>
                      </div>
                      <button onClick={handleExportStipendCSV} className="px-3 py-1.5 text-xs font-bold bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-1" style={{ color: COLORS.orange }}>
                        <Download className="w-3.5 h-3.5" /> CSV
                      </button>
                    </div>

                    <div className="h-56 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={stipendDistribution} margin={{ top: 5, right: 10, left: -18, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                          <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#555' }} />
                          <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#555' }} />
                          <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                          <Bar
                            dataKey="count"
                            name="Interns Placed"
                            fill={COLORS.orange}
                            radius={[6, 6, 0, 0]}
                            cursor="pointer"
                            onClick={(data) => {
                              const id = data?.id || data?.payload?.id;
                              if (id) setSelectedStipendSlab((prev) => (prev === id ? 'All' : id));
                            }}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button
                        onClick={() => setSelectedStipendSlab('All')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold ${selectedStipendSlab === 'All' ? 'text-white' : 'bg-gray-100 text-gray-600'}`}
                        style={selectedStipendSlab === 'All' ? { backgroundColor: COLORS.orange } : undefined}
                      >
                        All ({stipendDistribution.reduce((a, b) => a + b.count, 0)})
                      </button>
                      {stipendDistribution.map((b) => (
                        <button
                          key={b.id}
                          onClick={() => setSelectedStipendSlab(b.id)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold ${selectedStipendSlab === b.id ? 'text-white' : 'bg-gray-100 text-gray-600'}`}
                          style={selectedStipendSlab === b.id ? { backgroundColor: COLORS.darkBrown } : undefined}
                        >
                          {b.id} ({b.count})
                        </button>
                      ))}
                    </div>

                    <div className="border border-gray-200/80 rounded-xl overflow-hidden max-h-64 overflow-y-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead className="sticky top-0 z-10">
                          <tr className="border-b border-gray-200 text-[10px] font-bold uppercase text-gray-500" style={{ backgroundColor: COLORS.canvas }}>
                            <th className="py-2 px-3">Intern</th>
                            <th className="py-2 px-2">Campus &amp; Spec</th>
                            <th className="py-2 px-2">Company</th>
                            <th className="py-2 px-3 text-right">Exact Stipend</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {stipendDistribution
                            .filter((b) => selectedStipendSlab === 'All' || b.id === selectedStipendSlab)
                            .flatMap((b) => b.students)
                            .map((s) => (
                              <tr key={s.id} onClick={() => setSelectedStudentDrawerId(s.id)} className="hover:bg-gray-50 cursor-pointer">
                                <td className="py-2 px-3 font-bold">
                                  {s.name}
                                  <span className="block text-[10px] font-normal text-gray-400">{s.hometown}</span>
                                </td>
                                <td className="py-2 px-2 text-gray-600">
                                  {s.campus}
                                  <span className="block text-[10px] text-gray-400">{getBranchLabel(s)}</span>
                                </td>
                                <td className="py-2 px-2 font-semibold">{s.placedCompany}</td>
                                <td className="py-2 px-3 text-right font-extrabold" style={{ color: COLORS.orange }}>
                                  ₹{s.packageVal}k / mo
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-TAB 3: 16-YEAR COMPENSATION GROWTH & SECTOR SHARE */}
              {dashboardSubTab === 'trends' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-base font-bold">Compensation Growth on Campus (16-Year Status)</h3>
                        <p className="text-xs text-gray-500">Official Prospectus 2027 Average vs Highest CTC trend (in ₹ LPA)</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg text-xs font-bold" style={{ backgroundColor: 'rgba(0, 133, 124, 0.1)', color: COLORS.deepTeal }}>
                        Up to ₹32 LPA (Work-Ex)
                      </span>
                    </div>
                    <div className="h-72 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={HISTORICAL_COMPENSATION} margin={{ top: 5, right: 12, left: -16, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                          <XAxis dataKey="batch" tick={{ fontSize: 10, fill: '#555' }} />
                          <YAxis tick={{ fontSize: 11, fill: '#555' }} />
                          <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                          <Legend wrapperStyle={{ fontSize: '12px' }} />
                          <Bar dataKey="Average" name="Average CTC (LPA)" fill={COLORS.deepTeal} radius={[4, 4, 0, 0]} />
                          <Bar dataKey="Highest" name="Highest CTC (LPA)" fill={COLORS.orange} radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs">
                    <div className="mb-4">
                      <h3 className="text-base font-bold">Major Recruitment Sector Share (%)</h3>
                      <p className="text-xs text-gray-500">Official ISB&amp;M Prospectus 2027 industry distribution</p>
                    </div>
                    <div className="h-72 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={OFFICIAL_SECTOR_SHARE} layout="vertical" margin={{ top: 2, right: 20, left: 20, bottom: 2 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                          <XAxis type="number" unit="%" tick={{ fontSize: 10, fill: '#555' }} />
                          <YAxis dataKey="sector" type="category" width={120} tick={{ fontSize: 10, fill: '#333' }} />
                          <Tooltip formatter={(v) => [`${v}%`, 'Sector Share']} contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                          <Bar dataKey="share" fill={COLORS.deepTeal} radius={[0, 6, 6, 0]}>
                            {OFFICIAL_SECTOR_SHARE.map((_, idx) => (
                              <Cell key={idx} fill={CHART_PALETTE[idx % CHART_PALETTE.length]} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-TAB 4: BATCH PROFILE & DUAL SPECIALISATION MIX (SOLID CIRCLE PIE CHARTS) */}
              {dashboardSubTab === 'batch' && (
                <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold">Official Batch Profile &amp; Dual Specialisation Mix</h3>
                      <p className="text-xs text-gray-500">From ISB&amp;M Recruiter's Handbook 2026–27 • Business Analytics opted as 2nd specialization</p>
                    </div>
                    <div className="flex items-center gap-1 p-1 rounded-xl border border-gray-200" style={{ backgroundColor: COLORS.canvas }}>
                      {['Batch 2025-27', 'Batch 2026-28 (SIP)'].map((k) => (
                        <button
                          key={k}
                          onClick={() => setBatchProfileKey(k)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${batchProfileKey === k ? 'text-white shadow-xs' : 'text-gray-600'}`}
                          style={batchProfileKey === k ? { backgroundColor: COLORS.deepTeal } : undefined}
                        >
                          {k} ({OFFICIAL_BATCH_PROFILES[k].total})
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                    <div className="space-y-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-400">4-Campus Strength ({activeBatchProfile.total} Students)</p>
                      <div className="grid grid-cols-2 gap-2.5">
                        {activeBatchProfile.campuses.map((c) => (
                          <div key={c.campus} className="p-3 rounded-xl border border-gray-200/80" style={{ backgroundColor: COLORS.canvas }}>
                            <p className="text-[11px] font-semibold text-gray-500">{c.campus}</p>
                            <p className="text-xl font-extrabold mt-0.5" style={{ color: COLORS.deepTeal }}>{c.count}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs p-3 rounded-xl border border-gray-100" style={{ backgroundColor: COLORS.canvas }}>
                        <span>Male: <strong>{activeBatchProfile.male}</strong> • Female: <strong>{activeBatchProfile.female}</strong></span>
                        <span>Work-Ex: <strong>{activeBatchProfile.workEx}</strong> • Freshers: <strong>{activeBatchProfile.freshers}</strong></span>
                      </div>
                    </div>

                    {/* First Specialisation (Major) — Solid Circle Pie Chart */}
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-400 text-center mb-2">First Specialisation (Major %)</p>
                      <div className="h-60 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={activeBatchProfile.majorMix}
                              dataKey="value"
                              nameKey="name"
                              cx="50%"
                              cy="50%"
                              outerRadius={78}
                              paddingAngle={0}
                              stroke="#FFFFFF"
                              strokeWidth={1.5}
                            >
                              {activeBatchProfile.majorMix.map((_, idx) => (
                                <Cell key={idx} fill={CHART_PALETTE[idx % CHART_PALETTE.length]} />
                              ))}
                            </Pie>
                            <Tooltip formatter={(v) => [`${v}%`, 'Major Share']} contentStyle={{ borderRadius: '10px', fontSize: '12px' }} />
                            <Legend wrapperStyle={{ fontSize: '10px' }} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Second Specialisation (Minor) — Solid Circle Pie Chart */}
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-400 text-center mb-2">Second Specialisation (Minor %)</p>
                      <div className="h-60 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={activeBatchProfile.minorMix}
                              dataKey="value"
                              nameKey="name"
                              cx="50%"
                              cy="50%"
                              outerRadius={78}
                              paddingAngle={0}
                              stroke="#FFFFFF"
                              strokeWidth={1.5}
                            >
                              {activeBatchProfile.minorMix.map((_, idx) => (
                                <Cell key={idx} fill={CHART_PALETTE[(idx + 2) % CHART_PALETTE.length]} />
                              ))}
                            </Pie>
                            <Tooltip formatter={(v) => [`${v}%`, 'Minor Share']} contentStyle={{ borderRadius: '10px', fontSize: '12px' }} />
                            <Legend wrapperStyle={{ fontSize: '10px' }} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-TAB 5: CRASHED COMPANIES (0 STUDENTS HIRED) */}
              {dashboardSubTab === 'crashed' && (
                <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
                  <div className="px-5 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3" style={{ backgroundColor: 'rgba(122, 73, 30, 0.05)' }}>
                    <div>
                      <h3 className="text-base font-bold flex items-center gap-2" style={{ color: COLORS.darkBrown }}>
                        <AlertTriangle className="w-4 h-4" style={{ color: COLORS.orange }} />
                        Crashed Companies (Zero Students Placed)
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Onboarded drives that have not selected any student in the current campus/batch/track filter
                      </p>
                    </div>
                    <button
                      onClick={handleExportCrashedCSV}
                      className="px-3.5 py-1.5 text-xs font-bold bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-1.5"
                      style={{ color: COLORS.darkBrown }}
                    >
                      <Download className="w-3.5 h-3.5" /> Export Crashed CSV
                    </button>
                  </div>

                  {crashedDrives.length === 0 ? (
                    <div className="p-10 text-center text-sm text-gray-400">
                      All onboarded companies in the current filter have hired at least one student.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-gray-200 text-[10px] font-bold uppercase tracking-wider text-gray-500" style={{ backgroundColor: COLORS.canvas }}>
                            <th className="py-3 px-5">Company &amp; Role</th>
                            <th className="py-3 px-3">Sector &amp; Track</th>
                            <th className="py-3 px-3">Offered Package</th>
                            <th className="py-3 px-3">Campuses &amp; Applicants</th>
                            <th className="py-3 px-3">Status / Reason</th>
                            <th className="py-3 px-5 text-right">Details</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {crashedDrives.map((d) => (
                            <tr key={d.id} className="hover:bg-gray-50">
                              <td className="py-3.5 px-5">
                                <div className="flex items-center gap-3">
                                  <div
                                    className="w-9 h-9 rounded-xl font-extrabold text-xs flex items-center justify-center shrink-0"
                                    style={{ backgroundColor: 'rgba(122, 73, 30, 0.12)', color: COLORS.darkBrown }}
                                  >
                                    {d.company.substring(0, 2).toUpperCase()}
                                  </div>
                                  <div>
                                    <p className="font-bold text-gray-900">{d.company}</p>
                                    <p className="text-[11px] text-gray-500">{d.role}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3.5 px-3">
                                <p className="text-xs font-semibold text-gray-700">{d.sector}</p>
                                <div className="mt-1"><TrackBadge track={d.track} /></div>
                              </td>
                              <td className="py-3.5 px-3 font-bold" style={{ color: COLORS.darkBrown }}>
                                {d.track.includes('Internship') ? `₹${d.packageVal}k/mo` : `₹${d.packageVal} LPA`}
                                <span className="block text-[10px] font-normal text-gray-400">{d.tier} • {d.date}</span>
                              </td>
                              <td className="py-3.5 px-3 text-xs text-gray-600">
                                <span className="font-semibold">{d.campuses.length} Campus{d.campuses.length > 1 ? 'es' : ''}</span>
                                <span className="block text-[11px] text-gray-400">{d.applicants} Applicants • 0 Selected</span>
                              </td>
                              <td className="py-3.5 px-3">
                                <span
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold"
                                  style={{ backgroundColor: 'rgba(243, 146, 0, 0.14)', color: COLORS.darkBrown }}
                                >
                                  {d.crashReason || '0 Students Selected'}
                                </span>
                              </td>
                              <td className="py-3.5 px-5 text-right">
                                <button
                                  onClick={() => setJdModalDrive(d)}
                                  className="px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-amber-50"
                                  style={{ color: COLORS.orange }}
                                >
                                  View JD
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
            </div>
          )}

          {/* -------------------- TAB 2: FINAL & SUMMER PLACEMENT SHEET -------------------- */}
          {role === 'admin' && activeTab === 'sheet' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight">Final &amp; Summer Placement Sheet</h2>
                  <p className="text-sm text-gray-500 mt-0.5">
                    Showing <strong>{sheetStudents.length}</strong> records • Modeled on isbm.ac.in/nande/final-placement-sheet with PPO, Hometown &amp; Dual-Spec filters
                  </p>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    onClick={handleExportPlacementSheetCSV}
                    className="px-3.5 py-2 text-xs sm:text-sm font-semibold bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-1.5"
                    style={{ color: COLORS.deepTeal }}
                  >
                    <Download className="w-4 h-4" /> Export CSV
                  </button>
                  <button
                    onClick={() => setShowAddStudent(true)}
                    className="px-4 py-2 text-xs sm:text-sm font-semibold text-white rounded-xl shadow-xs flex items-center gap-1.5"
                    style={{ backgroundColor: COLORS.deepTeal }}
                  >
                    <Plus className="w-4 h-4" /> Add Student
                  </button>
                </div>
              </div>

              {/* Filter & Sort Controls */}
              <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                    <Filter className="w-3.5 h-3.5" /> Filters:
                  </span>
                  <select value={specFilter} onChange={(e) => setSpecFilter(e.target.value)} className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-gray-200 bg-white">
                    <option value="All">All Specializations</option>
                    {SPECIALIZATIONS.map((sp) => <option key={sp} value={sp}>{sp}</option>)}
                  </select>
                  <select value={offerTypeFilter} onChange={(e) => setOfferTypeFilter(e.target.value)} className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-gray-200 bg-white">
                    <option value="All">All Offer Types</option>
                    <option value="PPO">PPO (Pre-Placement Offer)</option>
                    <option value="Final Campus">Final Campus</option>
                    <option value="Summer Internship">Summer Internship (SIP)</option>
                  </select>
                  <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-gray-200 bg-white">
                    {['All', 'Placed', 'All Unplaced', 'Shortlisted', 'Interviewing', 'Unplaced'].map((st) => (
                      <option key={st} value={st}>{st === 'All Unplaced' ? 'Unplaced (All Non-Placed)' : st}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
                  <select value={studentSortBy} onChange={(e) => setStudentSortBy(e.target.value)} className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-gray-200 bg-white">
                    <option value="package_desc">Sort: Highest Offer</option>
                    <option value="cgpa_desc">Sort: Highest CGPA</option>
                    <option value="company">Sort: Company (A–Z)</option>
                    <option value="sector">Sort: Sector (A–Z)</option>
                    <option value="name">Sort: Student Name</option>
                  </select>
                </div>
              </div>

              {/* Placement Sheet Table */}
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200 text-[11px] font-bold uppercase tracking-wider text-gray-500" style={{ backgroundColor: COLORS.canvas }}>
                        <th className="py-3.5 px-5">Student &amp; Home Town</th>
                        <th className="py-3.5 px-4">Campus &amp; Batch</th>
                        <th className="py-3.5 px-4">Dual Specialisation</th>
                        <th className="py-3.5 px-4">CGPA (6-pt)</th>
                        <th className="py-3.5 px-4">Status / Offer Type</th>
                        <th className="py-3.5 px-4">Company &amp; Offer</th>
                        <th className="py-3.5 px-5 text-right">Profile</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                      {sheetStudents.map((s) => (
                        <tr key={s.id} onClick={() => setSelectedStudentDrawerId(s.id)} className="hover:bg-gray-50 cursor-pointer">
                          <td className="py-3.5 px-5">
                            <div className="flex items-center gap-3">
                              <StudentAvatar student={s} size="sm" />
                              <div>
                                <p className="font-bold">{s.name}</p>
                                <p className="text-xs text-gray-400">{s.rollNo} • {s.hometown}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <p className="text-xs font-bold">{s.campus}</p>
                            <p className="text-[11px] text-gray-500">{s.batch}</p>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2.5 py-1 rounded-lg text-xs font-bold border border-gray-200 inline-block" style={{ backgroundColor: COLORS.canvas, color: COLORS.forestGreen }}>
                              {getBranchLabel(s)}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-bold">{s.cgpa.toFixed(2)}</td>
                          <td className="py-3.5 px-4">
                            <div className="flex flex-col gap-1 items-start">
                              <StatusBadge status={s.status} />
                              {s.offerType === 'PPO' && (
                                <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold text-white" style={{ backgroundColor: COLORS.orange }}>
                                  PPO Converted
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            {s.placedCompany ? (
                              <div>
                                <p className="text-xs font-bold">{s.placedCompany}</p>
                                <p className="text-[10px] text-gray-500">{s.placedSector}</p>
                                <p className="text-xs font-extrabold" style={{ color: COLORS.deepTeal }}>
                                  {s.year.includes('Internship') ? `₹${s.packageVal}k/mo` : `₹${Number(s.packageVal).toFixed(2)} LPA`}
                                </p>
                              </div>
                            ) : (
                              <span className="text-xs text-gray-400">—</span>
                            )}
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedStudentDrawerId(s.id);
                              }}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-teal-50"
                              style={{ color: COLORS.deepTeal }}
                            >
                              View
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

          {/* -------------------- TAB 3: RECRUITERS & DRIVES DIRECTORY -------------------- */}
          {role === 'admin' && activeTab === 'recruiters' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight">Our Recruiters &amp; Active Campus Drives</h2>
                  <p className="text-sm text-gray-500 mt-0.5">
                    Synced with isbm.ac.in/nande/our-recruiters &amp; Media School Recruiter Directory
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleExportDrivesCSV}
                    className="px-3.5 py-2 text-xs sm:text-sm font-semibold bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center gap-1.5"
                    style={{ color: COLORS.deepTeal }}
                  >
                    <Download className="w-4 h-4" /> Export Drives CSV
                  </button>
                  <button
                    onClick={() => setShowAddDrive(true)}
                    className="px-4 py-2 text-xs sm:text-sm font-semibold text-white rounded-xl shadow-xs flex items-center gap-1.5"
                    style={{ backgroundColor: COLORS.deepTeal }}
                  >
                    <Plus className="w-4 h-4" /> Post Drive
                  </button>
                </div>
              </div>

              {/* Sub-View Switcher */}
              <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-gray-200/80 w-fit">
                {[
                  { id: 'drives', label: `Active Drives & JDs (${filteredDrives.length})` },
                  { id: 'business', label: 'Business Management Recruiters (8 Sectors)' },
                  { id: 'media', label: 'Media Management Recruiters (6 Categories)' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setRecruiterCatalogMode(m.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${recruiterCatalogMode === m.id ? 'text-white shadow-xs' : 'text-gray-600 hover:bg-gray-100'}`}
                    style={recruiterCatalogMode === m.id ? { backgroundColor: COLORS.deepTeal } : undefined}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {recruiterCatalogMode === 'drives' && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredDrives.map((d) => (
                    <div key={d.id} className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl font-extrabold text-sm flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(0, 104, 94, 0.12)', color: COLORS.forestGreen }}>
                              {d.company.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <h3 className="font-bold text-base leading-tight">{d.company}</h3>
                              <p className="text-xs text-gray-500 mt-0.5">{d.role}</p>
                            </div>
                          </div>
                          <TierBadge tier={d.tier} />
                        </div>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          <TrackBadge track={d.track} />
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold" style={{ backgroundColor: 'rgba(243, 146, 0, 0.14)', color: COLORS.darkBrown }}>
                            {d.sector}
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-2 mt-4 p-3 rounded-xl text-center" style={{ backgroundColor: COLORS.canvas }}>
                          <div>
                            <p className="text-[10px] uppercase font-semibold text-gray-400">{d.track.includes('Internship') ? 'Stipend' : 'CTC'}</p>
                            <p className="text-sm font-extrabold" style={{ color: COLORS.deepTeal }}>
                              {d.track.includes('Internship') ? `₹${d.packageVal}k/m` : `₹${d.packageVal}L`}
                            </p>
                          </div>
                          <div className="border-x border-gray-200">
                            <p className="text-[10px] uppercase font-semibold text-gray-400">Min QPI</p>
                            <p className="text-sm font-extrabold">{d.minCgpa}/6</p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase font-semibold text-gray-400">Applicants</p>
                            <p className="text-sm font-extrabold" style={{ color: COLORS.orange }}>{d.applicants}</p>
                          </div>
                        </div>

                        <div className="mt-3.5 p-2.5 rounded-xl border border-gray-100" style={{ backgroundColor: COLORS.canvas }}>
                          <p className="text-[10px] font-bold uppercase text-gray-400 flex items-center gap-1 mb-1">
                            <FileText className="w-3 h-3" style={{ color: COLORS.deepTeal }} /> Job Description
                          </p>
                          <p className="text-xs text-gray-600 line-clamp-2">{d.jd}</p>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                        <button onClick={() => setJdModalDrive(d)} className="font-bold flex items-center gap-1 hover:underline" style={{ color: COLORS.orange }}>
                          <Eye className="w-3.5 h-3.5" /> Full JD
                        </button>
                        <span className="text-gray-500">{d.campuses.length} Campuses • {d.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {(recruiterCatalogMode === 'business' || recruiterCatalogMode === 'media') && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {OFFICIAL_RECRUITER_DIRECTORY[recruiterCatalogMode]
                    .filter((cat) => selectedSector === 'All Sectors' || cat.sector === selectedSector || recruiterCatalogMode === 'media')
                    .map((cat) => {
                      const q = searchQuery.trim().toLowerCase();
                      const filteredList = cat.companies.filter((c) => !q || c.toLowerCase().includes(q) || cat.sector.toLowerCase().includes(q));
                      if (filteredList.length === 0) return null;
                      return (
                        <div key={cat.sector} className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs space-y-3">
                          <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
                            <h3 className="text-sm font-extrabold" style={{ color: COLORS.forestGreen }}>{cat.sector}</h3>
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold" style={{ backgroundColor: 'rgba(0,133,124,0.12)', color: COLORS.deepTeal }}>
                              {filteredList.length} Recruiters
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {filteredList.map((comp) => (
                              <span key={comp} className="px-2.5 py-1 rounded-lg text-xs font-semibold border border-gray-200/80" style={{ backgroundColor: COLORS.canvas }}>
                                {comp}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          )}

          {/* -------------------- TAB 4: PIPELINE & OFFICIAL PLACEMENT POLICY -------------------- */}
          {role === 'admin' && activeTab === 'pipeline' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">Placement Pipeline &amp; Policy</h2>
                <p className="text-sm text-gray-500 mt-0.5">Advance candidates across stages; moving to Placed updates KPIs &amp; CTC charts live.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-start">
                {STAGES.map((stage, sIdx) => {
                  const stageApps = filteredApplications.filter((a) => a.stage === stage);
                  const topColors = ['#94a3b8', COLORS.turquoise, COLORS.orange, COLORS.lightBronze, COLORS.limeGreen];
                  return (
                    <div key={stage} className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden" style={{ borderTop: `4px solid ${topColors[sIdx]}` }}>
                      <div className="p-3.5 border-b border-gray-100 flex items-center justify-between">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider">{stage}</h3>
                        <span className="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center" style={{ backgroundColor: COLORS.canvas, color: COLORS.deepTeal }}>
                          {stageApps.length}
                        </span>
                      </div>
                      <div className="p-3 space-y-3 min-h-[220px]">
                        {stageApps.length === 0 ? (
                          <p className="text-xs text-gray-400 text-center py-8">No candidates</p>
                        ) : (
                          stageApps.map((app) => {
                            const st = students.find((s) => s.id === app.studentId) || (app.studentName ? { id: app.studentId, name: app.studentName, campus: app.studentCampus, cgpa: app.studentCgpa } : null);
                            const dr = drives.find((d) => d.id === app.driveId);
                            if (!st || !dr) return null;
                            return (
                              <div key={app.id} className="p-3 rounded-xl border border-gray-200/80 space-y-2" style={{ backgroundColor: COLORS.canvas }}>
                                <div className="flex items-center gap-2">
                                  <StudentAvatar student={st} size="xs" />
                                  <div className="min-w-0">
                                    <p className="text-xs font-bold truncate">{st.name}</p>
                                    <p className="text-[10px] text-gray-500 truncate">{st.campus} • {st.cgpa}/6 QPI</p>
                                  </div>
                                </div>
                                <div className="pt-1.5 border-t border-gray-200/70">
                                  <p className="text-xs font-bold" style={{ color: COLORS.deepTeal }}>{dr.company}</p>
                                  <p className="text-[11px] text-gray-500 truncate">{dr.role}</p>
                                </div>
                                {sIdx < STAGES.length - 1 ? (
                                  <button
                                    onClick={() => handleAdvanceStage(app.id)}
                                    className="w-full py-1.5 px-2 rounded-lg text-[11px] font-bold text-white flex items-center justify-center gap-1"
                                    style={{ backgroundColor: COLORS.deepTeal }}
                                  >
                                    {STAGES[sIdx + 1]} <ArrowRight className="w-3 h-3" />
                                  </button>
                                ) : (
                                  <div className="w-full py-1.5 rounded-lg text-[11px] font-bold text-center" style={{ backgroundColor: 'rgba(164, 210, 51, 0.3)', color: COLORS.forestGreen }}>
                                    Placed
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

              {/* Official ISB&M Placement Policy Summary (Student Manual Annexure N & Brochure Page 36) */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs space-y-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" style={{ color: COLORS.deepTeal }} />
                  <h3 className="text-base font-bold">Official ISB&amp;M Placement Policy (Annexure N &amp; Recruiter's Handbook)</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-600">
                  <div className="p-3.5 rounded-xl border border-gray-100" style={{ backgroundColor: COLORS.canvas }}>
                    <p className="font-bold text-gray-900 mb-1">Academic Eligibility (6-Point QPI)</p>
                    <p>Minimum <strong>CGPA ≥ 3.0</strong> at the end of 1st year (3 trimesters) with no F grades, mandatory 80% attendance, and Academic Chairperson certification.</p>
                  </div>
                  <div className="p-3.5 rounded-xl border border-gray-100" style={{ backgroundColor: COLORS.canvas }}>
                    <p className="font-bold text-gray-900 mb-1">PPO, Dream Offer &amp; 48-Hr Rule</p>
                    <p>Companies share JDs 48 hrs prior. PPO recipients get 48 hrs to accept/reject. Placed students may apply to <strong>one Dream Company</strong> if not already placed in Dream tier.</p>
                  </div>
                  <div className="p-3.5 rounded-xl border border-gray-100" style={{ backgroundColor: COLORS.canvas }}>
                    <p className="font-bold text-gray-900 mb-1">Centralized 4-Campus Process</p>
                    <p>Unified recruitment across <strong>Pune (Nande), Pune (Mulshi), Kolkata &amp; Bangalore</strong>. SIP duration: 8–10 weeks (Evaluation: 40% Faculty + 60% Industry Mentor).</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {role === 'admin' && activeTab === 'guest-talks' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">Guest Talks</h2>
                <p className="text-sm text-gray-500 mt-1">Schedule industry speakers and keep the Placement Cell talk calendar in one place.</p>
              </div>

              <form onSubmit={handleAddGuestTalk} className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs space-y-4">
                <h3 className="text-base font-bold" style={{ color: COLORS.forestGreen }}>Add a guest talk</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <input aria-label="Talk title" required value={newGuestTalk.title} onChange={(e) => setNewGuestTalk({ ...newGuestTalk, title: e.target.value })} placeholder="Talk title" className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm" />
                  <input aria-label="Speaker name" required value={newGuestTalk.speaker} onChange={(e) => setNewGuestTalk({ ...newGuestTalk, speaker: e.target.value })} placeholder="Speaker name" className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm" />
                  <input aria-label="Organization" required value={newGuestTalk.organization} onChange={(e) => setNewGuestTalk({ ...newGuestTalk, organization: e.target.value })} placeholder="Organization" className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm" />
                  <input aria-label="Date" required type="date" value={newGuestTalk.date} onChange={(e) => setNewGuestTalk({ ...newGuestTalk, date: e.target.value })} className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm" />
                  <input aria-label="Time" required type="text" inputMode="text" value={newGuestTalk.time} onChange={(e) => setNewGuestTalk({ ...newGuestTalk, time: e.target.value })} placeholder="Time (e.g. 11:00 AM)" className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm" />
                  <input aria-label="Venue" required value={newGuestTalk.venue} onChange={(e) => setNewGuestTalk({ ...newGuestTalk, venue: e.target.value })} placeholder="Venue" className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm" />
                </div>
                <button type="submit" className="px-4 py-2.5 rounded-xl text-sm font-bold text-white" style={{ backgroundColor: COLORS.deepTeal }}>Add to talk list</button>
              </form>

              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold">Upcoming talks</h3>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: 'rgba(0,133,124,0.12)', color: COLORS.deepTeal }}>{guestTalks.length} scheduled</span>
                </div>
                {guestTalks.length === 0 ? (
                  <div className="bg-white rounded-2xl p-8 border border-dashed border-gray-300 text-center text-sm text-gray-500">No guest talks scheduled yet.</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {[...guestTalks].sort((a, b) => a.date.localeCompare(b.date)).map((talk) => (
                      <article key={talk.id} className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h4 className="font-bold text-base" style={{ color: COLORS.forestGreen }}>{talk.title}</h4>
                            <p className="text-sm text-gray-600 mt-1">{talk.speaker} · {talk.organization}</p>
                          </div>
                          <Mic className="w-5 h-5 shrink-0" style={{ color: COLORS.orange }} />
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600">
                          <span><strong>Date:</strong> {new Date(`${talk.date}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                          <span><strong>Time:</strong> {talk.time}</span>
                          <span className="sm:col-span-2"><strong>Venue:</strong> {talk.venue}</span>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}

          {/* -------------------- STUDENT VIEW -------------------- */}
          {role === 'student' && (
            <div className="space-y-6">
              {!studentAccount && <div className="bg-white p-3.5 rounded-2xl border border-gray-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-600">
                  <StudentAvatar student={currentDemoStudent} size="xs" />
                  <span>Demo Student Switcher:</span>
                </div>
                <select
                  value={demoStudentId}
                  onChange={(e) => setDemoStudentId(e.target.value)}
                  className="px-3 py-1.5 text-xs font-semibold rounded-xl border border-gray-200 bg-white"
                >
                  <option value="S016">Aarav Kulkarni — 2nd Yr (Final) • Pune (Nande)</option>
                  <option value="S025">Riya Deshmukh — 1st Yr (SIP) • Pune (Mulshi)</option>
                </select>
              </div>}

              {/* Banner with Photo Upload */}
              <div className="rounded-2xl p-6 text-white shadow-md" style={{ backgroundColor: COLORS.forestGreen }}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <StudentAvatar student={currentDemoStudent} size="xl" lightBg />
                      <button
                        type="button"
                        onClick={() => studentViewPhotoRef.current?.click()}
                        className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center text-white border-2 border-white"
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
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-bold mb-1" style={{ backgroundColor: 'rgba(56, 178, 166, 0.25)', color: COLORS.limeGreen }}>
                        {currentDemoStudent.batch} • {currentDemoStudent.year}
                      </span>
                      <h2 className="text-2xl font-extrabold tracking-tight">Welcome, {currentDemoStudent.name}</h2>
                      <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                        {currentDemoStudent.rollNo} • {currentDemoStudent.campus} • {getBranchLabel(currentDemoStudent)}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="bg-white/10 rounded-xl px-4 py-2.5 border border-white/15">
                      <p className="text-[10px] uppercase text-white/70 font-semibold">QPI / CGPA</p>
                      <p className="text-xl font-extrabold">{currentDemoStudent.cgpa}<span className="text-xs font-normal text-white/70"> / 6</span></p>
                    </div>
                    <div className="bg-white/10 rounded-xl px-4 py-2.5 border border-white/15">
                      <p className="text-[10px] uppercase text-white/70 font-semibold">Eligibility</p>
                      <p className="text-sm font-bold mt-1" style={{ color: currentDemoStudent.cgpa >= 3.0 ? COLORS.limeGreen : COLORS.orange }}>
                        {currentDemoStudent.cgpa >= 3.0 ? 'Eligible (≥3.0)' : 'Hold (<3.0)'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* My Applications */}
              {(activeTab === 'student-home' || activeTab === 'student-apps') && (
                <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs space-y-4">
                  <h3 className="text-lg font-bold">My Applications Progress</h3>
                  {applications.filter((a) => a.studentId === currentDemoStudent.id).length === 0 ? (
                    <p className="text-sm text-gray-400 py-4 text-center">No active applications yet.</p>
                  ) : (
                    applications
                      .filter((a) => a.studentId === currentDemoStudent.id)
                      .map((app) => {
                        const d = drives.find((dr) => dr.id === app.driveId);
                        if (!d) return null;
                        const idx = STAGES.indexOf(app.stage);
                        return (
                          <div key={app.id} className="p-4 rounded-xl border border-gray-200/80" style={{ backgroundColor: COLORS.canvas }}>
                            <div className="flex items-center justify-between mb-3">
                              <div>
                                <h4 className="font-bold text-sm">{d.company} • {d.role}</h4>
                                <p className="text-xs text-gray-500">{d.track.includes('Internship') ? `₹${d.packageVal}k/mo` : `₹${d.packageVal} LPA`}</p>
                              </div>
                              <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: 'rgba(0,133,124,0.14)', color: COLORS.deepTeal }}>
                                {app.stage}
                              </span>
                            </div>
                            <div className="grid grid-cols-5 gap-1.5">
                              {STAGES.map((st, i) => (
                                <div key={st}>
                                  <div className="h-1.5 rounded-full" style={{ backgroundColor: i <= idx ? (st === 'Placed' ? COLORS.limeGreen : COLORS.deepTeal) : '#e5e7eb' }} />
                                  <p className="text-[10px] mt-1 font-semibold truncate">{st}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })
                  )}
                </div>
              )}

              {/* Eligible Drives */}
              {(activeTab === 'student-home' || activeTab === 'student-drives') && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {drives.map((d) => {
                    const eligible =
                      d.track === currentDemoStudent.year &&
                      d.campuses.includes(currentDemoStudent.campus) &&
                      currentDemoStudent.cgpa >= d.minCgpa;
                    const applied = applications.some((a) => a.studentId === currentDemoStudent.id && a.driveId === d.id);
                    return (
                      <div key={d.id} className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-bold text-base">{d.company}</h4>
                              <p className="text-xs text-gray-500">{d.role}</p>
                            </div>
                            <TierBadge tier={d.tier} />
                          </div>
                          <div className="mt-2.5 flex items-center gap-2">
                            <TrackBadge track={d.track} />
                            <span className="text-xs font-extrabold" style={{ color: COLORS.deepTeal }}>
                              {d.track.includes('Internship') ? `₹${d.packageVal}k/mo` : `₹${d.packageVal} LPA`}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mt-2.5 line-clamp-2">{d.jd}</p>
                          <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                            <span>Min QPI: <strong>{d.minCgpa}/6</strong> • {d.date}</span>
                            <button onClick={() => setJdModalDrive(d)} className="font-bold hover:underline" style={{ color: COLORS.orange }}>
                              View JD
                            </button>
                          </div>
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-100">
                          {applied ? (
                            <button disabled className="w-full py-2 rounded-xl text-xs font-bold" style={{ backgroundColor: 'rgba(164,210,51,0.25)', color: COLORS.forestGreen }}>
                              Applied
                            </button>
                          ) : eligible ? (
                            <button
                              onClick={() => handleStudentApply(d.id)}
                              className="w-full py-2 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5"
                              style={{ backgroundColor: COLORS.deepTeal }}
                            >
                              Apply Now <Send className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <button disabled className="w-full py-2 rounded-xl text-xs font-semibold bg-gray-100 text-gray-400">
                              Not Eligible
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* ==================== MODAL: ADD STUDENT ==================== */}
      {showAddStudent && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 text-white flex items-center justify-between" style={{ backgroundColor: COLORS.deepTeal }}>
              <h3 className="font-bold text-base">Add Student Placement Record</h3>
              <button onClick={() => setShowAddStudent(false)}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleAddStudentSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="flex items-center gap-4 p-3 rounded-xl border border-gray-200" style={{ backgroundColor: COLORS.canvas }}>
                <StudentAvatar student={{ name: newStudent.name || 'New', photo: newStudent.photo }} size="lg" />
                <div>
                  <p className="text-xs font-bold">Student Profile Photo</p>
                  <button type="button" onClick={() => newStudentPhotoRef.current?.click()} className="mt-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold text-white" style={{ backgroundColor: COLORS.deepTeal }}>
                    Upload Photo
                  </button>
                  <input
                    ref={newStudentPhotoRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      e.target.value = '';
                      validateAndReadImage(f, (url) => setNewStudent((p) => ({ ...p, photo: url })), (err) => addToast(err, 'orange'));
                    }}
                    className="hidden"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input required placeholder="Full Name *" value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl" />
                <input required placeholder="Roll No *" value={newStudent.rollNo} onChange={(e) => setNewStudent({ ...newStudent, rollNo: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl" />
                <input placeholder="Home Town" value={newStudent.hometown} onChange={(e) => setNewStudent({ ...newStudent, hometown: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl" />
                <select value={newStudent.campus} onChange={(e) => setNewStudent({ ...newStudent, campus: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                  {CAMPUSES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <select value={newStudent.specialization} onChange={(e) => setNewStudent({ ...newStudent, specialization: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                  {MAJOR_SPECS.map((sp) => <option key={sp} value={sp}>Major: {sp}</option>)}
                </select>
                <select value={newStudent.minor} onChange={(e) => setNewStudent({ ...newStudent, minor: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                  {SPECIALIZATIONS.map((sp) => <option key={sp} value={sp}>Minor: {sp}</option>)}
                </select>
                <select value={newStudent.year} onChange={(e) => setNewStudent({ ...newStudent, year: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                  <option value="2nd Year (Final Placement)">2nd Year (Final)</option>
                  <option value="1st Year (Summer Internship)">1st Year (SIP)</option>
                </select>
                <select value={newStudent.status} onChange={(e) => setNewStudent({ ...newStudent, status: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                  <option value="Placed">Placed</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Interviewing">Interviewing</option>
                  <option value="Unplaced">Unplaced</option>
                </select>
              </div>
              {newStudent.status === 'Placed' && (
                <div className="grid grid-cols-3 gap-3">
                  <input placeholder="Company Name" value={newStudent.placedCompany} onChange={(e) => setNewStudent({ ...newStudent, placedCompany: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl" />
                  <select value={newStudent.offerType} onChange={(e) => setNewStudent({ ...newStudent, offerType: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                    <option value="Final Campus">Final Campus</option>
                    <option value="PPO">PPO</option>
                    <option value="Summer Internship">SIP</option>
                  </select>
                  <input type="number" step="0.1" placeholder={newStudent.year.includes('Internship') ? 'Stipend (k/mo)' : 'CTC (LPA)'} value={newStudent.packageVal} onChange={(e) => setNewStudent({ ...newStudent, packageVal: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl" />
                </div>
              )}
              <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
                <button type="button" onClick={() => setShowAddStudent(false)} className="px-4 py-2 text-sm font-semibold text-gray-600 rounded-xl">Cancel</button>
                <button type="submit" className="px-5 py-2 text-sm font-semibold text-white rounded-xl" style={{ backgroundColor: COLORS.deepTeal }}>Save Record</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: POST NEW DRIVE ==================== */}
      {showAddDrive && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 text-white flex items-center justify-between" style={{ backgroundColor: COLORS.deepTeal }}>
              <h3 className="font-bold text-base">Post New Campus Drive</h3>
              <button onClick={() => setShowAddDrive(false)}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleAddDriveSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-3">
                <input required placeholder="Company Name *" value={newDrive.company} onChange={(e) => setNewDrive({ ...newDrive, company: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl" />
                <select value={newDrive.sector} onChange={(e) => setNewDrive({ ...newDrive, sector: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                  {SECTORS.map((sec) => <option key={sec} value={sec}>{sec}</option>)}
                </select>
                <input required placeholder="Job Role *" value={newDrive.role} onChange={(e) => setNewDrive({ ...newDrive, role: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl" />
                <select value={newDrive.track} onChange={(e) => setNewDrive({ ...newDrive, track: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white">
                  <option value="2nd Year (Final Placement)">2nd Year (Final)</option>
                  <option value="1st Year (Summer Internship)">1st Year (SIP)</option>
                </select>
                <input required type="number" step="0.5" placeholder={newDrive.track.includes('Internship') ? 'Stipend (k/mo)' : 'CTC (LPA)'} value={newDrive.packageVal} onChange={(e) => setNewDrive({ ...newDrive, packageVal: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl" />
                <input required type="date" value={newDrive.date} onChange={(e) => setNewDrive({ ...newDrive, date: e.target.value })} className="px-3 py-2 text-sm border border-gray-200 rounded-xl" />
              </div>
              <textarea required rows={3} placeholder="Job Description & Selection Process *" value={newDrive.jd} onChange={(e) => setNewDrive({ ...newDrive, jd: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl" />
              <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
                <button type="button" onClick={() => setShowAddDrive(false)} className="px-4 py-2 text-sm font-semibold text-gray-600 rounded-xl">Cancel</button>
                <button type="submit" className="px-5 py-2 text-sm font-semibold text-white rounded-xl" style={{ backgroundColor: COLORS.deepTeal }}>Publish Drive</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: FULL JD ==================== */}
      {jdModalDrive && (
        <div onClick={() => setJdModalDrive(null)} className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 text-white flex items-center justify-between" style={{ backgroundColor: COLORS.forestGreen }}>
              <div>
                <p className="text-[10px] font-bold uppercase" style={{ color: COLORS.limeGreen }}>{jdModalDrive.sector} • {jdModalDrive.tier}</p>
                <h3 className="font-extrabold text-lg">{jdModalDrive.company}</h3>
                <p className="text-xs text-white/80">{jdModalDrive.role}</p>
              </div>
              <button onClick={() => setJdModalDrive(null)}><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-gray-700 leading-relaxed p-4 rounded-xl border border-gray-200" style={{ backgroundColor: COLORS.canvas }}>
                {jdModalDrive.jd}
              </p>
              <p className="text-xs text-gray-500"><strong>Eligible Campuses:</strong> {jdModalDrive.campuses.join(', ')}</p>
              <div className="flex justify-end">
                <button onClick={() => setJdModalDrive(null)} className="px-5 py-2 text-xs font-bold text-white rounded-xl" style={{ backgroundColor: COLORS.deepTeal }}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL: SPECIALIZATION STUDENT LIST POPUP ==================== */}
      {activeSpecModalItem && (
        <div onClick={() => setSpecModal(null)} className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden max-h-[88vh] flex flex-col"
          >
            {/* Popup Header */}
            <div className="px-6 py-4 text-white flex items-center justify-between shrink-0" style={{ backgroundColor: COLORS.forestGreen }}>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: COLORS.limeGreen }}>
                  Specialization Placement List • {selectedCampus}
                </p>
                <h3 className="font-extrabold text-xl">{activeSpecModalItem.fullSpec}</h3>
                <p className="text-xs text-white/80 mt-0.5">
                  Total: <strong>{activeSpecModalItem.Total}</strong> • Placed: <strong>{activeSpecModalItem.Placed}</strong> • Unplaced: <strong>{activeSpecModalItem.NotPlaced}</strong> ({activeSpecModalItem.pct}% Placed)
                </p>
              </div>
              <button onClick={() => setSpecModal(null)} className="p-1.5 rounded-lg hover:bg-white/10">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter Tabs + CSV Export */}
            <div className="px-6 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3 shrink-0" style={{ backgroundColor: COLORS.canvas }}>
              <div className="flex items-center gap-1.5">
                {[
                  { id: 'All', label: `All (${activeSpecModalItem.Total})`, activeBg: COLORS.deepTeal },
                  { id: 'Placed', label: `Placed (${activeSpecModalItem.Placed})`, activeBg: COLORS.forestGreen },
                  { id: 'Unplaced', label: `Unplaced (${activeSpecModalItem.NotPlaced})`, activeBg: COLORS.orange },
                ].map((t) => {
                  const isActive = specModal.tab === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setSpecModal((prev) => ({ ...prev, tab: t.id }))}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        isActive ? 'text-white shadow-xs' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                      }`}
                      style={isActive ? { backgroundColor: t.activeBg } : undefined}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => handleExportSingleSpecCSV(activeSpecModalItem, specModal.tab)}
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white border border-gray-200 hover:bg-gray-50 flex items-center gap-1.5"
                style={{ color: COLORS.deepTeal }}
              >
                <Download className="w-3.5 h-3.5" /> Download {specModal.tab} CSV
              </button>
            </div>

            {/* Student Table */}
            <div className="overflow-y-auto flex-1">
              {(() => {
                const list =
                  specModal.tab === 'Placed'
                    ? activeSpecModalItem.placedStudents
                    : specModal.tab === 'Unplaced'
                    ? activeSpecModalItem.unplacedStudents
                    : activeSpecModalItem.students;

                if (list.length === 0) {
                  return (
                    <div className="p-10 text-center text-sm text-gray-400">
                      No {specModal.tab.toLowerCase()} students found in {activeSpecModalItem.fullSpec} for the active filters.
                    </div>
                  );
                }

                return (
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead className="sticky top-0 z-10 bg-white border-b border-gray-200 text-[10px] font-bold uppercase text-gray-500">
                      <tr>
                        <th className="py-3 px-5">Student</th>
                        <th className="py-3 px-3">Campus &amp; Track</th>
                        <th className="py-3 px-3">Dual Spec</th>
                        <th className="py-3 px-3">QPI</th>
                        <th className="py-3 px-3">Status</th>
                        <th className="py-3 px-5 text-right">Company &amp; Offer</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {list.map((s) => (
                        <tr
                          key={s.id}
                          onClick={() => {
                            setSpecModal(null);
                            setSelectedStudentDrawerId(s.id);
                          }}
                          className="hover:bg-gray-50 cursor-pointer"
                        >
                          <td className="py-3 px-5">
                            <div className="flex items-center gap-2.5">
                              <StudentAvatar student={s} size="sm" />
                              <div>
                                <p className="font-bold text-gray-900">{s.name}</p>
                                <p className="text-[11px] text-gray-400">{s.rollNo} • {s.hometown}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <p className="text-xs font-bold">{s.campus}</p>
                            <TrackBadge track={s.year} />
                          </td>
                          <td className="py-3 px-3 text-xs font-semibold text-gray-700">{getBranchLabel(s)}</td>
                          <td className="py-3 px-3 font-bold">{s.cgpa.toFixed(2)}</td>
                          <td className="py-3 px-3"><StatusBadge status={s.status} /></td>
                          <td className="py-3 px-5 text-right">
                            {s.placedCompany ? (
                              <div>
                                <p className="text-xs font-bold">{s.placedCompany}</p>
                                <p className="text-xs font-extrabold" style={{ color: s.year.includes('Internship') ? COLORS.orange : COLORS.deepTeal }}>
                                  {s.year.includes('Internship') ? `₹${s.packageVal}k/mo` : `₹${Number(s.packageVal).toFixed(2)} LPA`}
                                </p>
                              </div>
                            ) : (
                              <span className="text-xs text-gray-400">—</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* ==================== SLIDE-OVER STUDENT DRAWER ==================== */}
      {selectedStudentDrawer && (
        <div onClick={() => setSelectedStudentDrawerId(null)} className="fixed inset-0 z-50 bg-black/40 flex justify-end">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col overflow-y-auto">
            <div className="p-6 text-white flex items-start justify-between" style={{ backgroundColor: COLORS.forestGreen }}>
              <div className="flex items-center gap-3.5">
                <div className="relative">
                  <StudentAvatar student={selectedStudentDrawer} size="lg" lightBg />
                  <button
                    type="button"
                    onClick={() => drawerPhotoRef.current?.click()}
                    className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full text-white flex items-center justify-center border-2 border-white"
                    style={{ backgroundColor: COLORS.orange }}
                  >
                    <Camera className="w-3 h-3" />
                  </button>
                  <input ref={drawerPhotoRef} type="file" accept="image/*" onChange={(e) => handleUpdateStudentPhoto(selectedStudentDrawer.id, e)} className="hidden" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">{selectedStudentDrawer.name}</h3>
                  <p className="text-xs" style={{ color: COLORS.turquoise }}>{selectedStudentDrawer.rollNo} • {selectedStudentDrawer.campus}</p>
                  <p className="text-xs text-white/75 mt-0.5">Home Town: {selectedStudentDrawer.hometown}</p>
                </div>
              </div>
              <button onClick={() => setSelectedStudentDrawerId(null)}><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex items-center justify-between p-4 rounded-xl border border-gray-200/80" style={{ backgroundColor: COLORS.canvas }}>
                <div>
                  <StatusBadge status={selectedStudentDrawer.status} />
                  <div className="mt-1.5"><TrackBadge track={selectedStudentDrawer.year} /></div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">QPI / CGPA</p>
                  <p className="text-xl font-extrabold" style={{ color: COLORS.deepTeal }}>{selectedStudentDrawer.cgpa.toFixed(2)} / 6</p>
                </div>
              </div>

              {selectedStudentDrawer.placedCompany && (
                <div className="p-4 rounded-xl border flex items-center justify-between" style={{ backgroundColor: 'rgba(164,210,51,0.2)', borderColor: 'rgba(164,210,51,0.5)' }}>
                  <div>
                    <p className="text-xs font-bold uppercase" style={{ color: COLORS.forestGreen }}>{selectedStudentDrawer.offerType}</p>
                    <p className="text-base font-extrabold">{selectedStudentDrawer.placedCompany}</p>
                    <p className="text-xs text-gray-600">{selectedStudentDrawer.placedSector}</p>
                  </div>
                  <span className="px-3 py-1 rounded-xl text-white font-bold text-sm" style={{ backgroundColor: COLORS.forestGreen }}>
                    {selectedStudentDrawer.year.includes('Internship') ? `₹${selectedStudentDrawer.packageVal}k/mo` : `₹${selectedStudentDrawer.packageVal} LPA`}
                  </span>
                </div>
              )}

              <div>
                <h4 className="text-xs font-bold uppercase text-gray-400 mb-2">Dual Specialisation &amp; Skills</h4>
                <p className="text-xs font-bold mb-2" style={{ color: COLORS.deepTeal }}>{getBranchLabel(selectedStudentDrawer)}</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedStudentDrawer.skills.map((sk) => (
                    <span key={sk} className="px-2.5 py-1 rounded-lg text-xs font-semibold border border-gray-200" style={{ backgroundColor: COLORS.canvas }}>{sk}</span>
                  ))}
                </div>
              </div>

              {selectedStudentDrawer.photo && (
                <button
                  onClick={() => handleRemoveStudentPhoto(selectedStudentDrawer.id)}
                  className="text-xs font-semibold text-red-600 flex items-center gap-1 hover:underline"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove Profile Photo
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
