
import {
  Search,
  Bell,
  ChevronDown,
  User,
  Menu,
} from "lucide-react";

function Topbar({ onMenuClick, search, setSearch, profileName }) {
  return (
    <header className="h-20 shrink-0 bg-white border-b border-border flex items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">

      {/* Left Side */}
      <div className="flex items-center gap-3 flex-1 min-w-0">

        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden text-muted hover:text-primary p-2 rounded-lg hover:bg-background shrink-0"
          aria-label="Open sidebar"
        >
          <Menu size={23} />
        </button>

        {/* Search Bar */}
        <div className="flex items-center gap-3 bg-background border border-border rounded-xl px-3 sm:px-4 py-3 w-full max-w-96">
          <Search size={20} className="text-muted shrink-0" />

          <input
  type="text"
  placeholder="Search diagrams..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="bg-transparent outline-none w-full min-w-0 text-sm"
/>
        </div>

      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3 sm:gap-6 shrink-0">

        {/* Notifications */}
        <button className="relative text-muted hover:text-primary">
          <Bell size={22} />

          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 sm:gap-3 cursor-pointer">

          <div className="w-9 h-9 sm:w-10 sm:h-10 bg-indigo-100 text-primary rounded-full flex items-center justify-center shrink-0">
            <User size={22} />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-text">
            {profileName}
            </p>

            <p className="text-xs text-muted">
              Workspace Owner
            </p>
          </div>

          <ChevronDown size={18} className="text-muted hidden sm:block" />

        </div>

      </div>

    </header>
  );
}

export default Topbar;
