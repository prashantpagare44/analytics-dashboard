import { Users, Activity, DollarSign, TrendingUp } from 'lucide-react';

export const statsData = [
  { 
    id: 1, 
    label: 'Total Users', 
    value: '10,482', 
    change: '+12%', 
    isPositive: true, 
    icon: Users 
  },
  { 
    id: 2, 
    label: 'Active Users', 
    value: '2,845', 
    change: '+5%', 
    isPositive: true, 
    icon: Activity 
  },
  { 
    id: 3, 
    label: 'Revenue', 
    value: '₹4,92,000', 
    change: '+18%', 
    isPositive: true, 
    icon: DollarSign 
  },
  { 
    id: 4, 
    label: 'Conversion Rate', 
    value: '3.2%', 
    change: '-2%', 
    isPositive: false, 
    icon: TrendingUp 
  },
];
export const chartData = [
  { name: 'Jan', users: 4000, revenue: 2400 },
  { name: 'Feb', users: 3000, revenue: 1398 },
  { name: 'Mar', users: 2000, revenue: 9800 },
  { name: 'Apr', users: 2780, revenue: 3908 },
  { name: 'May', users: 1890, revenue: 4800 },
  { name: 'Jun', users: 2390, revenue: 3800 },
];

export const userData = [
  { id: 1, name: 'Prashant Pagare', email: 'prashant@example.com', plan: 'Pro', status: 'Active' },
  { id: 2, name: 'Rahul Sharma', email: 'rahul@test.com', plan: 'Free', status: 'Inactive' },
  { id: 3, name: 'Anjali Singh', email: 'anjali@dev.com', plan: 'Enterprise', status: 'Active' },
  { id: 4, name: 'Vikram Mehra', email: 'vikram@sharma.com', plan: 'Pro', status: 'Active' },
  { id: 5, name: 'Sonal Verma', email: 'sonal@verma.com', plan: 'Free', status: 'Active' },
];

export const activitiesData = [
  { 
    id: 1, 
    text: 'User John Doe signed up', 
    time: '2 mins ago', 
    type: 'signup' 
  },
  { 
    id: 2, 
    text: 'Subscription upgraded to Pro', 
    time: '1 hour ago', 
    type: 'upgrade' 
  },
  { 
    id: 3, 
    text: 'Payment received ₹499', 
    time: '3 hours ago', 
    type: 'payment' 
  },
  { 
    id: 4, 
    text: 'New analytics report generated', 
    time: '5 hours ago', 
    type: 'report' 
  },
];