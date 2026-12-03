// ============================================================
// FlowOps — Centralized Mock Data
// All dashboard data flows from this single source of truth.
// ============================================================

// ---- Types ----

export interface KPI {
  id: string;
  label: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  secondaryLabel?: string;
  icon: string; // Lucide icon name
  accentColor: string;
}

export interface Booking {
  id: string;
  customer: string;
  service: string;
  scheduledDate: string;
  amount: string;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
}

export interface Task {
  id: string;
  name: string;
  assignee: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'In Progress' | 'Pending' | 'Completed';
  time: string;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
}

export interface BookingStatusData {
  name: string;
  value: number;
  color: string;
}

// ---- KPI Data ----

export const kpiData: KPI[] = [
  {
    id: 'total-customers',
    label: 'Total Customers',
    value: '248',
    change: '+12.8%',
    changeType: 'positive',
    secondaryLabel: 'from last month',
    icon: 'Users',
    accentColor: '#4D47C8',
  },
  {
    id: 'total-bookings',
    label: 'Total Bookings',
    value: '86',
    change: '+8.2%',
    changeType: 'positive',
    secondaryLabel: 'from last month',
    icon: 'CalendarCheck',
    accentColor: '#169B77',
  },
  {
    id: 'monthly-revenue',
    label: 'Monthly Revenue',
    value: 'PKR 684,500',
    change: '+15.3%',
    changeType: 'positive',
    secondaryLabel: 'from last month',
    icon: 'TrendingUp',
    accentColor: '#E9A23B',
  },
  {
    id: 'pending-tasks',
    label: 'Pending Tasks',
    value: '14',
    change: '5 high priority',
    changeType: 'neutral',
    icon: 'ClipboardList',
    accentColor: '#E87972',
  },
];

// ---- Revenue Chart Data (multiple periods) ----

export const revenueDataYearly: RevenueDataPoint[] = [
  { month: 'Jan', revenue: 420000 },
  { month: 'Feb', revenue: 385000 },
  { month: 'Mar', revenue: 510000 },
  { month: 'Apr', revenue: 478000 },
  { month: 'May', revenue: 560000 },
  { month: 'Jun', revenue: 620000 },
  { month: 'Jul', revenue: 585000 },
  { month: 'Aug', revenue: 640000 },
  { month: 'Sep', revenue: 598000 },
  { month: 'Oct', revenue: 710000 },
  { month: 'Nov', revenue: 665000 },
  { month: 'Dec', revenue: 684500 },
];

export const revenueData30Days: RevenueDataPoint[] = [
  { month: 'Week 1', revenue: 158000 },
  { month: 'Week 2', revenue: 172000 },
  { month: 'Week 3', revenue: 165000 },
  { month: 'Week 4', revenue: 189500 },
];

export const revenueData7Days: RevenueDataPoint[] = [
  { month: 'Mon', revenue: 24500 },
  { month: 'Tue', revenue: 31200 },
  { month: 'Wed', revenue: 28800 },
  { month: 'Thu', revenue: 35600 },
  { month: 'Fri', revenue: 42100 },
  { month: 'Sat', revenue: 18900 },
  { month: 'Sun', revenue: 12400 },
];

// ---- Booking Status Data ----

export const bookingStatusData: BookingStatusData[] = [
  { name: 'Completed', value: 48, color: '#169B77' },
  { name: 'Confirmed', value: 24, color: '#4D47C8' },
  { name: 'Pending', value: 10, color: '#E9A23B' },
  { name: 'Cancelled', value: 4, color: '#E87972' },
];

// ---- Recent Bookings ----

export const recentBookings: Booking[] = [
  {
    id: 'BK-1042',
    customer: 'Ahmed Raza',
    service: 'AC Repair',
    scheduledDate: '2026-10-22',
    amount: 'PKR 8,500',
    status: 'Confirmed',
  },
  {
    id: 'BK-1041',
    customer: 'Fatima Noor',
    service: 'Deep Home Cleaning',
    scheduledDate: '2026-10-22',
    amount: 'PKR 12,000',
    status: 'Pending',
  },
  {
    id: 'BK-1040',
    customer: 'Hassan Ali',
    service: 'Plumbing Inspection',
    scheduledDate: '2026-10-21',
    amount: 'PKR 4,200',
    status: 'Completed',
  },
  {
    id: 'BK-1039',
    customer: 'Ayesha Malik',
    service: 'Electrical Maintenance',
    scheduledDate: '2026-10-21',
    amount: 'PKR 6,800',
    status: 'Confirmed',
  },
  {
    id: 'BK-1038',
    customer: 'Usman Tariq',
    service: 'Water Heater Repair',
    scheduledDate: '2026-10-20',
    amount: 'PKR 9,500',
    status: 'Completed',
  },
  {
    id: 'BK-1037',
    customer: 'Sana Javed',
    service: 'AC Repair',
    scheduledDate: '2026-10-20',
    amount: 'PKR 7,200',
    status: 'Cancelled',
  },
  {
    id: 'BK-1036',
    customer: 'Bilal Hussain',
    service: 'Deep Home Cleaning',
    scheduledDate: '2026-10-19',
    amount: 'PKR 14,500',
    status: 'Completed',
  },
  {
    id: 'BK-1035',
    customer: 'Maryam Sheikh',
    service: 'Plumbing Inspection',
    scheduledDate: '2026-10-19',
    amount: 'PKR 3,800',
    status: 'Pending',
  },
];

// ---- Today's Tasks ----

export const todayTasks: Task[] = [
  {
    id: 'TSK-301',
    name: 'AC servicing — DHA Phase 5',
    assignee: 'Hamza Malik',
    priority: 'High',
    status: 'In Progress',
    time: '10:00 AM',
  },
  {
    id: 'TSK-302',
    name: 'Plumbing fix — Gulberg III',
    assignee: 'Ali Hassan',
    priority: 'Medium',
    status: 'Pending',
    time: '11:30 AM',
  },
  {
    id: 'TSK-303',
    name: 'Deep clean — Model Town',
    assignee: 'Zara Iqbal',
    priority: 'High',
    status: 'In Progress',
    time: '1:00 PM',
  },
  {
    id: 'TSK-304',
    name: 'Electrical inspection — Johar Town',
    assignee: 'Farhan Ahmed',
    priority: 'Low',
    status: 'Pending',
    time: '2:30 PM',
  },
  {
    id: 'TSK-305',
    name: 'Water heater install — Bahria Town',
    assignee: 'Usman Khan',
    priority: 'Medium',
    status: 'Pending',
    time: '4:00 PM',
  },
];

// ---- Navigation Items ----

export interface NavItem {
  label: string;
  icon: string;
  href: string;
  active?: boolean;
}

export const navigationItems: NavItem[] = [
  { label: 'Dashboard', icon: 'LayoutDashboard', href: '/dashboard', active: true },
  { label: 'Customers', icon: 'Users', href: '/customers' },
  { label: 'Services', icon: 'Wrench', href: '/services' },
  { label: 'Bookings', icon: 'CalendarDays', href: '/bookings' },
  { label: 'Employees', icon: 'UserCog', href: '/employees' },
  { label: 'Tasks', icon: 'CheckSquare', href: '/tasks' },
  { label: 'Payments & Reviews', icon: 'CreditCard', href: '/payments' },
];
