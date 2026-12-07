
import { useState, useEffect } from "react";
import { Clock, Plus, Edit, Trash2 } from "lucide-react";

function RecentActivity() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const savedActivities = JSON.parse(
      localStorage.getItem("activities") || "[]"
    );

    setActivities(savedActivities);
  }, []);

  const getActivityIcon = (action) => {
    if (action === "Created") return Plus;
    if (action === "Updated") return Edit;
    return Trash2;
  };

  const getActivityColor = (action) => {
    if (action === "Created") return "text-green-600 bg-green-50";
    if (action === "Updated") return "text-blue-600 bg-blue-50";
    return "text-red-600 bg-red-50";
  };

  return (
    <div className="w-full space-y-8">

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text">
          Recent Activity
        </h1>

        <p className="text-muted mt-2">
          Track your recent diagram actions.
        </p>
      </div>

      <div className="bg-white border border-border rounded-2xl p-5">

        {activities.length === 0 ? (
          <div className="text-center py-12">
            <Clock size={40} className="mx-auto text-muted mb-3" />

            <p className="text-text font-medium">
              No activity yet
            </p>

            <p className="text-sm text-muted mt-1">
              Your diagram activities will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">

            {activities.map((activity) => {
              const ActivityIcon = getActivityIcon(activity.action);

              return (
                <div
                  key={activity.id}
                  className="flex items-center gap-4 border-b border-border last:border-0 pb-4 last:pb-0"
                >
                  <div
                    className={`p-3 rounded-xl ${getActivityColor(activity.action)}`}
                  >
                    <ActivityIcon size={20} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-text">
                      {activity.action} diagram
                    </p>

                    <p className="text-sm text-muted truncate">
                      {activity.diagramTitle}
                    </p>
                  </div>

                  <p className="text-xs text-muted whitespace-nowrap">
                    {activity.time}
                  </p>
                </div>
              );
            })}

          </div>
        )}

      </div>

    </div>
  );
}

export default RecentActivity;
