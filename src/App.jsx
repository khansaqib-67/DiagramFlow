
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

import Sidebar from "./components/common/Sidebar";
import Topbar from "./components/common/Topbar";

import Dashboard from "./pages/Dashboard";
import Editor from "./pages/Editor";
import MyDiagrams from "./pages/MyDiagrams";
import Templates from "./pages/Templates";
import RecentActivity from "./pages/RecentActivity";
import Settings from "./pages/Settings";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [profileName, setProfileName] = useState(() => {
  return localStorage.getItem("profileName") || "Saqib Zia";
});

  return (
    <BrowserRouter>
      <div className="flex h-screen overflow-hidden">

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          />
        )}

        {/* Sidebar */}
        <div
          className={`
            fixed inset-y-0 left-0 z-50
            w-64 transition-transform duration-300
            lg:static lg:translate-x-0
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          <Sidebar onClose={() => setSidebarOpen(false)} />
        </div>

        {/* Main Application */}
        <div className="flex-1 flex flex-col min-w-0">

          {/* Topbar */}
         <Topbar
  onMenuClick={() => setSidebarOpen(true)}
  search={search}
  setSearch={setSearch}
  profileName={profileName}
/>

          {/* Page Content */}
          <main className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-background">

            <Routes>
              <Route
  path="/"
  element={<Dashboard profileName={profileName} />}
/>

              <Route path="/editor/:type" element={<Editor />} />

              <Route
                path="/my-diagrams"
                element={<MyDiagrams search={search} />}
              />
              <Route
  path="/favorites"
  element={<MyDiagrams search={search} favoritesOnly={true} />}
/>

<Route
  path="/recent-activity"
  element={<RecentActivity />}
/>

<Route
  path="/settings"
  element={
    <Settings
      profileName={profileName}
      setProfileName={setProfileName}
    />
  }
/>

              <Route path="/templates" element={<Templates />} />
            </Routes>

          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
