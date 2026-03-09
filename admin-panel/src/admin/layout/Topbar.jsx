import { Search, Bell } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-[64px] bg-white border-b border-slate-200 px-8 flex items-center justify-between">
      {/* Page Title */}
      <h2 className="text-lg font-semibold text-slate-800">Admin Panel</h2>

      {/* Right Actions */}
      <div className="flex items-center gap-6">
        {/* Search */}
        

        {/* Notification */}
        <Bell size={18} className="text-slate-600 cursor-pointer" />

        {/* Admin */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-blue-700 text-white flex items-center justify-center text-sm font-semibold">
            A
          </div>
          <div className="text-sm leading-tight">
            <p className="font-medium text-slate-800">Admin</p>
            <p className="text-xs text-slate-500">Chief Librarian</p>
          </div>
        </div>
      </div>
    </header>
  );
}
