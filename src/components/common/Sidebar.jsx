import { Link } from "react-router";
import {
  Workflow,
  LayoutDashboard,
  FolderOpen,
  Shapes,
  Star,
  Clock,
  Settings,
  Plus,
  X,
} from "lucide-react";

function Sidebar({ onClose }) {
  return (
    <aside className="w-64 h-screen shrink-0 bg-sidebar text-white flex flex-col p-5 overflow-y-auto">

      {/* Logo */}
      <div className="flex items-center justify-between gap-3 mb-10">

        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-xl">
            <Workflow size={24} />
          </div>

          <div>
            <h1 className="text-xl font-bold">DiagramFlow</h1>
            <p className="text-xs text-gray-400">
              Visual Workspace
            </p>
          </div>
        </div>

        {/* Mobile Close Button */}
        <button
          onClick={onClose}
          className="lg:hidden text-gray-400 hover:text-white p-2 rounded-lg hover:bg-white/10"
          aria-label="Close sidebar"
        >
          <X size={22} />
        </button>

      </div>

      {/* Create Button */}
      {/* Create Button */}
<Link
  to="/editor/flowchart"
  onClick={() => {
    localStorage.removeItem("myDiagram");
    localStorage.removeItem("selectedTemplate");
    onClose?.();
  }}
  className="flex items-center justify-center gap-2 bg-primary hover:bg-indigo-700 py-3 rounded-xl font-medium mb-8"
>
  <Plus size={20} />
  Create New
</Link>
      {/* Navigation */}
      <nav className="flex-1 space-y-2">

        <p className="text-xs text-gray-400 uppercase mb-3">
          Workspace
        </p>

        <Link
  to="/"
  className="flex items-center gap-3 bg-white/10 text-white p-3 rounded-lg"
>
  <LayoutDashboard size={20} />
  Dashboard
</Link>

      <Link
  to="/my-diagrams"
  className="flex items-center gap-3 text-gray-400 hover:bg-white/10 hover:text-white p-3 rounded-lg"
>
  <FolderOpen size={20} />
  My Diagrams
</Link>

      <Link
  to="/templates"
  onClick={onClose}
  className="flex items-center gap-3 text-gray-400 hover:bg-white/10 hover:text-white p-3 rounded-lg"
>
  <Shapes size={20} />
  Templates
</Link>
        <Link
  to="/favorites"
  onClick={onClose}
  className="flex items-center gap-3 text-gray-400 hover:bg-white/10 hover:text-white p-3 rounded-lg"
>
  <Star size={20} />
  Favorites
</Link>
       
<Link
  to="/recent-activity"
  onClick={onClose}
  className="flex items-center gap-3 text-gray-400 hover:bg-white/10 hover:text-white p-3 rounded-lg"
>
  <Clock size={20} />
  Recent Activity
</Link>

      </nav>

      {/* Settings */}
      <div className="border-t border-white/10 pt-5">
       <Link
  to="/settings"
  onClick={onClose}
  className="flex items-center gap-3 text-gray-400 hover:text-white p-3 rounded-lg"
>
  <Settings size={20} />
  Settings
</Link>
      </div>

    </aside>
  );
}

export default Sidebar;
