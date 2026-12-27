import { useState } from 'react';
import { Link, NavLink, Outlet, Navigate, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  FolderOpen,
  MessageSquare,
  Mail,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products', icon: ShoppingBag },
  { to: '/admin/categories', label: 'Categories', icon: FolderOpen },
  { to: '/admin/reviews', label: 'Reviews', icon: MessageSquare },
  { to: '/admin/enquiries', label: 'Enquiries & Subscribers', icon: Mail },
  { to: '/admin/settings', label: 'Site Content', icon: Settings },
];

export default function AdminLayout() {
  const { adminUser, authLoading, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center text-xs uppercase tracking-[0.2em] text-[#6E625B]">
        Verifying Atelier Session...
      </div>
    );
  }

  if (!adminUser) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#2C221E] text-[#FAF8F5] flex flex-col transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-6 py-6 border-b border-[#FAF8F5]/10 flex items-center justify-between">
          <div>
            <Link to="/" className="font-serif text-2xl tracking-[0.3em] uppercase">
              VEDA
            </Link>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#B89758] mt-1">
              House of Couture
            </p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-[#FAF8F5]/70 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'bg-[#B89758] text-[#FFFFFF]'
                    : 'text-[#FAF8F5]/75 hover:bg-[#FAF8F5]/10 hover:text-[#FAF8F5]'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-[#FAF8F5]/10 space-y-2">
          <Link
            to="/"
            target="_blank"
            className="flex items-center gap-2.5 px-3 py-2 text-xs text-[#FAF8F5]/75 hover:text-[#B89758]"
          >
            <ExternalLink className="w-4 h-4" /> View Storefront
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-[#FAF8F5]/75 hover:text-red-300 cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-[#FFFFFF] border-b border-[#E5DDD3] px-4 sm:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-1.5 text-[#2C221E] cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
          <p className="text-xs uppercase tracking-[0.16em] text-[#6E625B] hidden sm:block">
            Signed in as <span className="text-[#2C221E] font-medium">{adminUser.name}</span>
          </p>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#B89758]">
            Showcase CMS
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
