import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { api } from '@/App';
import { toast } from 'sonner';
import { Calendar, User, Filter } from 'lucide-react';
import { format } from 'date-fns';

export default function TicketList({ user, onLogout }) {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  useEffect(() => {
    fetchTickets();
  }, [statusFilter, priorityFilter]);

  const fetchTickets = async () => {
    try {
      const params = {};
      if (statusFilter !== 'all') params.status = statusFilter;
      if (priorityFilter !== 'all') params.priority = priorityFilter;

      const response = await api.get('/tickets', { params });
      setTickets(response.data);
    } catch (error) {
      toast.error('Failed to load tickets');
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    const classes = {
      open: 'status-open',
      in_progress: 'status-in_progress',
      resolved: 'status-resolved',
      closed: 'status-closed'
    };
    return classes[status] || 'status-open';
  };

  const getPriorityClass = (priority) => {
    const classes = {
      low: 'priority-low',
      medium: 'priority-medium',
      high: 'priority-high',
      critical: 'priority-critical'
    };
    return classes[priority] || 'priority-medium';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50" data-testid="ticket-list-page">
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Support Tickets</h1>
            <p className="text-slate-600">Manage and track your support requests</p>
          </div>
          <Link to="/tickets/new">
            <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 btn-hover-lift" data-testid="create-new-ticket-button">
              Create New Ticket
            </Button>
          </Link>
        </div>

        <Card className="mb-6 bg-white/80 backdrop-blur-sm border-slate-200 animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-700 mb-2 block">Status</label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger data-testid="status-filter-select" className="bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 mb-2 block">Priority</label>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger data-testid="priority-filter-select" className="bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-slate-600">Loading tickets...</div>
          </div>
        ) : tickets.length === 0 ? (
          <Card className="bg-white/80 backdrop-blur-sm border-slate-200">
            <CardContent className="flex flex-col items-center justify-center py-16">
              <p className="text-slate-600 text-lg mb-4">No tickets found</p>
              <Link to="/tickets/new">
                <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
                  Create Your First Ticket
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4" data-testid="tickets-container">
            {tickets.map((ticket, index) => (
              <Link key={ticket.id} to={`/tickets/${ticket.id}`}>
                <Card
                  className="card-hover bg-white/80 backdrop-blur-sm border-slate-200 animate-fade-in cursor-pointer"
                  style={{ animationDelay: `${index * 0.05}s` }}
                  data-testid={`ticket-card-${ticket.id}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className={`status-badge ${getStatusClass(ticket.status)}`} data-testid={`ticket-status-${ticket.id}`}>
                            {ticket.status.replace('_', ' ')}
                          </span>
                          <span className={`status-badge ${getPriorityClass(ticket.priority)}`} data-testid={`ticket-priority-${ticket.id}`}>
                            {ticket.priority}
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-2" data-testid={`ticket-title-${ticket.id}`}>
                          {ticket.title}
                        </h3>
                        <p className="text-slate-600 mb-4 line-clamp-2" data-testid={`ticket-description-${ticket.id}`}>
                          {ticket.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span data-testid={`ticket-creator-${ticket.id}`}>{ticket.created_by_name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span data-testid={`ticket-date-${ticket.id}`}>{format(new Date(ticket.created_at), 'MMM dd, yyyy')}</span>
                          </div>
                          {ticket.assigned_to_name && (
                            <div className="flex items-center gap-2">
                              <span className="text-slate-400">Assigned to:</span>
                              <span className="font-medium" data-testid={`ticket-assignee-${ticket.id}`}>{ticket.assigned_to_name}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
