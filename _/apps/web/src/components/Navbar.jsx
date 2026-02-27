import { Menu, LogOut, User } from "lucide-react";
import { useState } from "react";

export default function Navbar({ user, onMenuClick }) {
  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3 md:px-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu size={24} className="text-gray-700" />
          </button>
          <h1 className="text-lg md:text-xl font-bold text-gray-800">
            Maintenance System
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
            <User size={18} className="text-gray-600" />
            <div className="text-sm">
              <p className="font-medium text-gray-800">
                {user?.name || user?.email}
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {user?.role || "Employee"}
              </p>
            </div>
          </div>

          <a
            href="/account/logout"
            className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
            title="Sign Out"
          >
            <LogOut
              size={20}
              className="text-gray-600 group-hover:text-red-600"
            />
          </a>
        </div>
      </div>
    </nav>
  );
}
