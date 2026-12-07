
import { useNavigate } from "react-router";
import { useState } from "react";

import activities from "../data/activities";
import defaultDiagrams from "../data/diagrams";

import {
  FileText,
  Star,
  Clock,
  Workflow,
  Network,
  Database,
  ArrowUpRight,
} from "lucide-react";

function Dashboard({profileName}) {
  const navigate = useNavigate();

  // Load diagrams from LocalStorage
  const [diagrams] = useState(() => {
    const savedDiagrams = localStorage.getItem("diagramList");

    return savedDiagrams
      ? JSON.parse(savedDiagrams)
      : defaultDiagrams;
  });

  // Load activities from LocalStorage

  const [activityList] = useState(() => {
  const savedActivities = localStorage.getItem("activities");

  const currentActivities = savedActivities
    ? JSON.parse(savedActivities)
    : activities;

  const savedDiagrams = localStorage.getItem("diagramList");

  const currentDiagrams = savedDiagrams
    ? JSON.parse(savedDiagrams)
    : defaultDiagrams;

 return currentActivities.filter((activity) =>
  activity.action === "Deleted" ||
  currentDiagrams.some(
    (diagram) => diagram.id === activity.diagramId
  )
);
});

  // Dashboard statistics
  const totalDiagrams = diagrams.length;

  const favoriteCount = diagrams.filter(
    (diagram) => diagram.favorite
  ).length;

  const totalActivities = activityList.length;

  return (
    <div className="w-full max-w-full space-y-8">

      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text">
          Welcome back, {profileName}!
        </h1>

        <p className="text-muted mt-2 text-sm sm:text-base">
          Manage your diagrams and bring your ideas to life.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">

        {/* Total Diagrams */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-border">
          <div className="flex items-center justify-between gap-2">
            <p className="text-muted">Total Diagrams</p>
            <FileText className="text-primary shrink-0" size={24} />
          </div>

          <h2 className="text-3xl font-bold text-text mt-4">
            {totalDiagrams}
          </h2>
        </div>

        {/* Favorites */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-border">
          <div className="flex items-center justify-between gap-2">
            <p className="text-muted">Favorites</p>
            <Star className="text-yellow-500 shrink-0" size={24} />
          </div>

          <h2 className="text-3xl font-bold text-text mt-4">
            {favoriteCount}
          </h2>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-border">
          <div className="flex items-center justify-between gap-2">
            <p className="text-muted">Recent Activity</p>
            <Clock className="text-primary shrink-0" size={24} />
          </div>

          <h2 className="text-3xl font-bold text-text mt-4">
            {totalActivities}
          </h2>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="space-y-5">

        <h2 className="text-xl font-bold text-text">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">

          {/* Flowchart */}
          <button
            type="button"
            onClick={() => navigate("/editor/flowchart")}
            className="w-full text-left bg-white p-5 sm:p-6 rounded-2xl border border-border hover:shadow-md cursor-pointer"
          >
            <Workflow size={28} className="text-primary" />

            <h3 className="font-semibold mt-4">
              Flowchart
            </h3>

            <p className="text-sm text-muted mt-2">
              Create a process diagram.
            </p>
          </button>

          {/* Mind Map */}
          <button
            type="button"
            onClick={() => navigate("/editor/mindmap")}
            className="w-full text-left bg-white p-5 sm:p-6 rounded-2xl border border-border hover:shadow-md cursor-pointer"
          >
            <Network size={28} className="text-primary" />

            <h3 className="font-semibold mt-4">
              Mind Map
            </h3>

            <p className="text-sm text-muted mt-2">
              Organize your ideas.
            </p>
          </button>

          {/* ER Diagram */}
          <button
            type="button"
            onClick={() => navigate("/editor/erd")}
            className="w-full text-left bg-white p-5 sm:p-6 rounded-2xl border border-border hover:shadow-md cursor-pointer"
          >
            <Database size={28} className="text-primary" />

            <h3 className="font-semibold mt-4">
              ER Diagram
            </h3>

            <p className="text-sm text-muted mt-2">
              Design database structures.
            </p>
          </button>

        </div>
      </div>

      {/* Recent Diagrams */}
      <div className="space-y-5">

        <div className="flex flex-wrap items-center justify-between gap-3">

          <h2 className="text-xl font-bold text-text">
            Recent Diagrams
          </h2>

          <button
            onClick={() => navigate("/my-diagrams")}
            className="text-primary text-sm font-medium"
          >
            View All
          </button>

        </div>

        {/* Dynamic Diagram Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">

          {diagrams.map((diagram) => {

            const DiagramIcon =
              diagram.type === "Flowchart"
                ? Workflow
                : diagram.type === "ER Diagram"
                ? Database
                : Network;

            const iconBackground =
              diagram.type === "Flowchart"
                ? "bg-indigo-50"
                : diagram.type === "ER Diagram"
                ? "bg-emerald-50"
                : "bg-purple-50";

            const iconColor =
              diagram.type === "Flowchart"
                ? "text-primary"
                : diagram.type === "ER Diagram"
                ? "text-emerald-600"
                : "text-purple-600";

            return (
              <div
                key={diagram.id}
                className="min-w-0 bg-white p-5 rounded-2xl border border-border hover:shadow-md"
              >

                {/* Diagram Preview */}
                <div
                  className={`h-32 ${iconBackground} rounded-xl flex items-center justify-center`}
                >
                  <DiagramIcon
                    size={45}
                    className={iconColor}
                  />
                </div>

                {/* Diagram Title */}
                <div className="flex items-center justify-between gap-2 mt-4">

                  <h3 className="font-semibold text-text min-w-0 break-words">
                    {diagram.title}
                  </h3>

                  <ArrowUpRight
                    size={18}
                    className="text-muted shrink-0"
                  />

                </div>

                {/* Updated Time */}
                <p className="text-sm text-muted mt-2">
                  Updated {diagram.updatedAt}
                </p>

              </div>
            );
          })}

        </div>
      </div>

      {/* Recent Activity History */}
      <div className="space-y-5">

        <h2 className="text-xl font-bold text-text">
          Recent Activity History
        </h2>

        <div className="bg-white rounded-2xl border border-border divide-y divide-border">

          {activityList.map((activity) => {

           const relatedDiagram = diagrams.find(
  (diagram) => diagram.id === activity.diagramId
);
            return (
              <div
                key={activity.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-5"
              >

                <div className="flex items-start gap-3">

                  <div className="bg-indigo-50 p-2 rounded-lg">
                    <Clock size={20} className="text-primary" />
                  </div>

                  <div>
                    <p className="font-medium text-text">
                      {activity.action}{" "}
                      <span className="text-primary">
                        {relatedDiagram?.title || activity.diagramTitle}
                      </span>
                    </p>

                    <p className="text-sm text-muted mt-1">
                      {activity.time}
                    </p>
                  </div>

                </div>

              </div>
            );
          })}

          {activityList.length === 0 && (
            <p className="text-sm text-muted text-center p-6">
              No recent activities yet.
            </p>
          )}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
