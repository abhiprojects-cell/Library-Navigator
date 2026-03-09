import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  Mail,
  Star,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Books", path: "/admin/books", icon: BookOpen },
  { name: "Bookings", path: "/admin/bookings", icon: ClipboardList },
  { name: "Contact Messages", path: "/admin/messages", icon: Mail },
  { name: "Important", path: "/admin/important", icon: Star },
  {name: "creative" , path:"/admin/creative" , icon:Star},
];

export default function Sidebar() {
  return (
    <aside className="w-[260px] bg-white border-r border-slate-200 flex flex-col">
      {/* Logo */}
      <div className="h-[64px] px-6 flex items-center border-b border-slate-200">
        <h1 className="text-xl font-bold text-blue-800">LibAdmin</h1>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition
                ${
                  isActive
                    ? "bg-blue-50 text-blue-800"
                    : "text-slate-600 hover:bg-slate-100"
                }`
              }
            >
              <Icon size={18} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-slate-200 text-xs text-slate-500">
        <p className="font-medium text-slate-700">Admin User</p>
        <p>Version 1.0.0</p>
      </div>
    </aside>
  );
}
