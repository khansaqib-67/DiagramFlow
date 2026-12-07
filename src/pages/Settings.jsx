
import { User, Save, Info, FolderOpen } from "lucide-react";

function Settings({ profileName, setProfileName }) {
 

  const handleSave = () => {
    localStorage.setItem("profileName", profileName.trim());
    alert("Settings saved successfully!");
  };

  const totalDiagrams = JSON.parse(
    localStorage.getItem("diagramList") || "[]"
  ).length;

  return (
    <div className="w-full max-w-4xl space-y-8">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text">
          Settings
        </h1>

        <p className="text-muted mt-2">
          Manage your DiagramFlow workspace.
        </p>
      </div>

      {/* Profile Settings */}
      <section className="bg-white border border-border rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-3">
          <User size={22} className="text-primary" />

          <h2 className="text-lg font-semibold text-text">
            Profile Settings
          </h2>
        </div>

        <div>
          <label className="block text-sm font-medium text-text mb-2">
            Your Name
          </label>

          <input
            type="text"
            value={profileName}
            onChange={(event) => setProfileName(event.target.value)}
            className="w-full sm:max-w-md border border-border rounded-lg px-4 py-3 outline-none focus:border-primary"
            placeholder="Enter your name"
          />
        </div>

        <button
          onClick={handleSave}
          disabled={!profileName.trim()}
          className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
        >
          <Save size={18} />
          Save Settings
        </button>
      </section>

      {/* Workspace Information */}
      <section className="bg-white border border-border rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <FolderOpen size={22} className="text-primary" />

          <h2 className="text-lg font-semibold text-text">
            Workspace Information
          </h2>
        </div>

        <div className="flex justify-between items-center">
          <p className="text-muted">Total Saved Diagrams</p>
          <p className="font-semibold text-text">{totalDiagrams}</p>
        </div>
      </section>

      {/* About Application */}
      <section className="bg-white border border-border rounded-2xl p-6 space-y-3">
        <div className="flex items-center gap-3">
          <Info size={22} className="text-primary" />

          <h2 className="text-lg font-semibold text-text">
            About DiagramFlow
          </h2>
        </div>

        <p className="text-sm text-muted">
          DiagramFlow is a visual workspace for creating,
          editing, organizing, and managing diagrams.
        </p>

        <p className="text-sm text-muted">
          Version 1.0.0
        </p>
      </section>

    </div>
  );
}

export default Settings;
