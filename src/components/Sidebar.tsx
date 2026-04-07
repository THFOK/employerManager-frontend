import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, Settings } from 'lucide-react';

export const Sidebar = () => {
  const linkClass = 'px-4 py-2 rounded-lg transition-all duration-200';

  return (
    <aside className="w-64 bg-slate-900 text-white p-6">
      <h2 className="text-xl font-bold mb-10">HR MANAGER</h2>

      <nav className="flex flex-col gap-3">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `${linkClass} flex items-center gap-2 ${isActive ? 'bg-blue-500' : 'hover:bg-slate-700'}`
          }
        >
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink
          to="/dashboard/employees/create"
          className={({ isActive }) =>
            `${linkClass} flex items-center gap-2 ${isActive ? 'bg-blue-500' : 'hover:bg-slate-700'}`
          }
        >
          <UserPlus size={18} />
          Create Employee
        </NavLink>
        <NavLink
          to="/dashboard/employees"
          className={({ isActive }) =>
            `${linkClass} flex items-center gap-2 ${isActive ? 'bg-blue-500' : 'hover:bg-slate-700'}`
          }
        >
          <Users size={18} />
          Employees
        </NavLink>
        <NavLink
          to="/dashboard/settings"
          className={({ isActive }) =>
            `${linkClass} flex items-center gap-2 ${
              isActive ? 'bg-blue-500' : 'hover:bg-slate-700'
            }`
          }
        >
          <Settings size={18} /> Settings
        </NavLink>
      </nav>
    </aside>
  );
};
