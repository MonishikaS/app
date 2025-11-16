import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { api } from '@/App';
import { Ticket, AlertCircle, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

export default function Dashboard({ user, onLogout }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/dashboard/stats');
      setStats(response.data);
    } catch (error) {
      toast.error('Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Navbar user={user} onLogout={onLogout} />
        <div className="flex items-center justify-center h-96">
          <div className="text-slate-600">Loading...</div>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Tickets',
      value: stats?.total_tickets || 0,
      icon: Ticket,
      color: 'from-blue-500 to-cyan-500',
      testid: 'stat-total-tickets'
    },
    {
      title: 'Open Tickets',
      value: stats?.open_tickets || 0,
      icon: AlertCircle,
      color: 'from-amber-500 to-orange-500',
      testid: 'stat-open-tickets'
    },
    {
      title: 'In Progress',
      value: stats?.in_progress_tickets || 0,
      icon: Clock,
      color: 'from-purple-500 to-pink-500',
      testid: 'stat-in-progress-tickets'
    },
    {
      title: 'Resolved',
      value: stats?.resolved_tickets || 0,
      icon: CheckCircle,
      color: 'from-green-500 to-emerald-500',
      testid: 'stat-resolved-tickets'
    },
    {
      title: 'Closed',
      value: stats?.closed_tickets || 0,
      icon: CheckCircle,
      color: 'from-slate-500 to-gray-500',
      testid: 'stat-closed-tickets'
    },
    {
      title: 'Critical Priority',
      value: stats?.critical_tickets || 0,
      icon: TrendingUp,
      color: 'from-red-500 to-rose-500',
      testid: 'stat-critical-tickets'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50" data-testid="dashboard-page">
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Welcome back, {user.full_name}!</h1>
          <p className="text-slate-600">Here's an overview of your support tickets</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="card-hover bg-white/80 backdrop-blur-sm border-slate-200 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.color}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900" data-testid={stat.testid}>
                    {stat.value}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="mt-8 bg-white/80 backdrop-blur-sm border-slate-200 animate-fade-in">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks to manage your tickets</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a
                href="/tickets/new"
                className="p-4 border border-slate-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all card-hover bg-white"
                data-testid="quick-action-new-ticket"
              >
                <Ticket className="w-6 h-6 text-blue-500 mb-2" />
                <h3 className="font-semibold text-slate-900">Create New Ticket</h3>
                <p className="text-sm text-slate-600 mt-1">Submit a new support request</p>
              </a>
              <a
                href="/tickets"
                className="p-4 border border-slate-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all card-hover bg-white"
                data-testid="quick-action-view-tickets"
              >
                <AlertCircle className="w-6 h-6 text-amber-500 mb-2" />
                <h3 className="font-semibold text-slate-900">View All Tickets</h3>
                <p className="text-sm text-slate-600 mt-1">Browse and manage tickets</p>
              </a>
              <a
                href="/aws-info"
                className="p-4 border border-slate-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all card-hover bg-white"
                data-testid="quick-action-aws-info"
              >
                <TrendingUp className="w-6 h-6 text-green-500 mb-2" />
                <h3 className="font-semibold text-slate-900">AWS Deployment</h3>
                <p className="text-sm text-slate-600 mt-1">View deployment architecture</p>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
