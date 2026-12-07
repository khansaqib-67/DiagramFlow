
import { useNavigate } from "react-router";
import {
  Workflow,
  Network,
  Database,
  ArrowRight,
} from "lucide-react";

function Templates() {
  const navigate = useNavigate();
  const templates = [
    {
      id: 1,
      title: "Basic Flowchart",
      description: "Visualize processes and step-by-step workflows.",
      type: "Flowchart",
      icon: Workflow,
    },
    {
      id: 2,
      title: "System Architecture",
      description: "Show how different parts of a system connect.",
      type: "System Architecture",
      icon: Network,
    },
    {
      id: 3,
      title: "Database ER Diagram",
      description: "Visualize database entities and relationships.",
      type: "ER Diagram",
      icon: Database,
    },
  ];

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-heading">
          Templates
        </h1>
        <p className="text-muted mt-1">
          Start your next diagram with a ready-made template.
        </p>
      </div>

      {/* Template Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

        {templates.map((template) => {
          const Icon = template.icon;

          return (
            <div
              key={template.id}
              className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition"
            >
              <div className="bg-primary/10 text-primary w-12 h-12 rounded-xl flex items-center justify-center">
                <Icon size={25} />
              </div>

              <h2 className="text-lg font-semibold text-heading mt-5">
                {template.title}
              </h2>

              <p className="text-sm text-muted mt-2 min-h-10">
                {template.description}
              </p>

              <button
  onClick={() => {
    localStorage.removeItem("myDiagram");
localStorage.setItem("selectedTemplate", template.title);

    const routeType =
      template.type === "Flowchart"
        ? "flowchart"
        : template.type === "ER Diagram"
        ? "erd"
        : "flowchart";

    navigate(`/editor/${routeType}`);
  }}
  className="flex items-center gap-2 text-primary font-medium text-sm mt-6 hover:gap-3 transition-all"
>
                Use Template
                <ArrowRight size={17} />
              </button>
            </div>
          );
        })}

      </div>

    </div>
  );
}

export default Templates;
