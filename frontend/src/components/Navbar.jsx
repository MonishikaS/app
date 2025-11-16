import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Cloud, LayoutDashboard, Ticket, LogOut, Plus, Info } from 'lucide-react';

export default function Navbar({ user, onLogout }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/dashboard" className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-lg">
                <Ticket className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">CloudTicket</span>
            </Link>

            <div className="hidden md:flex items-center gap-2">
              <Link to="/dashboard">
                <Button
                  variant={isActive('/dashboard') ? 'default' : 'ghost'}
                  data-testid="nav-dashboard-link"
                  className={isActive('/dashboard') ? 'bg-blue-500 hover:bg-blue-600' : ''}
                >
                  <LayoutDashboard className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
              </Link>
              <Link to="/tickets">
                <Button
                  variant={isActive('/tickets') ? 'default' : 'ghost'}
                  data-testid="nav-tickets-link"
                  className={isActive('/tickets') ? 'bg-blue-500 hover:bg-blue-600' : ''}
                >
                  <Ticket className="w-4 h-4 mr-2" />
                  Tickets
                </Button>
              </Link>
              <Link to="/tickets/new">
                <Button
                  variant={isActive('/tickets/new') ? 'default' : 'ghost'}
                  data-testid="nav-create-ticket-link"
                  className={isActive('/tickets/new') ? 'bg-blue-500 hover:bg-blue-600' : ''}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New Ticket
                </Button>
              </Link>
              <Link to="/aws-info">
                <Button
                  variant={isActive('/aws-info') ? 'default' : 'ghost'}
                  data-testid="nav-aws-info-link"
                  className={isActive('/aws-info') ? 'bg-blue-500 hover:bg-blue-600' : ''}
                >
                  <Cloud className="w-4 h-4 mr-2" />
                  AWS Info
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm font-medium text-slate-900" data-testid="user-name">{user.full_name}</div>
              <div className="text-xs text-slate-500 capitalize" data-testid="user-role">{user.role}</div>
            </div>
            <Button variant="outline" onClick={onLogout} data-testid="logout-button" className="btn-hover-lift">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
