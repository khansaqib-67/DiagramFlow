
import { useState, useEffect } from "react";
import diagrams from "../data/diagrams";
import activities from "../data/activities";
import { useNavigate } from "react-router";

import {
  Workflow,
  Network,
  Database,
  MoreVertical,
} from "lucide-react";

function MyDiagrams({ search, favoritesOnly = false }) {
  const navigate = useNavigate();

const [diagramList, setDiagramList] = useState(() => {
  const savedDiagrams = localStorage.getItem("diagramList");

  return savedDiagrams
    ? JSON.parse(savedDiagrams)
    : diagrams;
});

const [openMenuId, setOpenMenuId] = useState(null);
const [editingId, setEditingId] = useState(null);
const [newTitle, setNewTitle] = useState("");

useEffect(() => {
  localStorage.setItem("diagramList", JSON.stringify(diagramList));
}, [diagramList]);

const handleRename = (id) => {
  if (!newTitle.trim()) return;

  setDiagramList((previousDiagrams) =>
    previousDiagrams.map((diagram) =>
      diagram.id === id
        ? { ...diagram, title: newTitle.trim() }
        : diagram
    )
  );

  setEditingId(null);
  setNewTitle("");
};


const handleFavorite = (id) => {
  setDiagramList((previousDiagrams) =>
    previousDiagrams.map((diagram) =>
      diagram.id === id
        ? { ...diagram, favorite: !diagram.favorite }
        : diagram
    )
  );

  setOpenMenuId(null);
};


const handleDelete = (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this diagram?"
  );

  if (!confirmDelete) return;

  // Find the diagram before deleting it
  const deletedDiagram = diagramList.find(
    (diagram) => diagram.id === id
  );

  if (!deletedDiagram) return;

  // Remove the diagram from the list
  setDiagramList((previousDiagrams) =>
    previousDiagrams.filter(
      (diagram) => diagram.id !== id
    )
  );

  // Get existing activities
  const savedActivities = JSON.parse(
    localStorage.getItem("activities") || "[]"
  );

  // Create a deletion activity
  const newActivity = {
    id: Date.now(),
    action: "Deleted",
    diagramTitle: deletedDiagram.title,
    diagramId: id,
    time: "Just now",
  };

  // Save the new activity
  localStorage.setItem(
    "activities",
    JSON.stringify([newActivity, ...savedActivities])
  );

  setOpenMenuId(null);
};



   const filteredDiagrams = diagramList.filter((diagram) => {
  const matchesSearch = diagram.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesFavorite = favoritesOnly
    ? diagram.favorite === true
    : true;

  return matchesSearch && matchesFavorite;
});

  return (
    <div className="w-full max-w-full space-y-8">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text">
          My Diagrams
        </h1>

        <p className="text-muted mt-2">
          Manage, organize, and explore all your diagrams.
        </p>
      </div>

     

      {/* Diagram Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">

        
            {filteredDiagrams.map((diagram) => {
          const DiagramIcon =
            diagram.type === "Flowchart"
              ? Workflow
              : diagram.type === "ER Diagram"
              ? Database
              : Network;

          return (
            <div
              key={diagram.id}
            className="bg-white p-5 rounded-2xl border border-border hover:shadow-md relative"
            >

              {/* Preview */}
              <div className="h-32 bg-indigo-50 rounded-xl flex items-center justify-center">
                <DiagramIcon
                  size={45}
                  className="text-primary"
                />
              </div>
{/* Title and Action Menu */}
<div className="flex items-center justify-between gap-2 mt-4">

{editingId === diagram.id ? (
  <input
    type="text"
    value={newTitle}
    onChange={(e) => setNewTitle(e.target.value)}
    className="w-full min-w-0 border border-border rounded-lg px-2 py-1 text-sm outline-none focus:border-primary"
    autoFocus
  />
) : (
  <h3 className="font-semibold text-text">
    {diagram.title}
  </h3>
)}


{editingId === diagram.id && (
  <div className="flex items-center gap-2 mt-2">

    <button
      onClick={() => handleRename(diagram.id)}
      className="text-xs bg-primary text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700"
    >
      Save
    </button>

    <button
      onClick={() => {
        setEditingId(null);
        setNewTitle("");
      }}
      className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-200"
    >
      Cancel
    </button>

  </div>
)}


<button
  onClick={() =>
    setOpenMenuId(openMenuId === diagram.id ? null : diagram.id)
  }
  className="text-muted hover:text-primary p-2 rounded-lg hover:bg-background"
>
  <MoreVertical size={20} />
</button>

{openMenuId === diagram.id && (
  <div className="absolute right-4 top-14 bg-white border border-border rounded-xl shadow-lg w-40 z-10 p-2">

<button
  onClick={() => {
    setEditingId(diagram.id);
    setNewTitle(diagram.title);
    setOpenMenuId(null);
  }}
  className="w-full text-left px-3 py-2 text-sm hover:bg-background rounded-lg"
>
  Rename
</button>

   <button
  onClick={() => handleFavorite(diagram.id)}
  className="w-full text-left px-3 py-2 text-sm hover:bg-background rounded-lg"
>
  {diagram.favorite ? "Remove from Favorites" : "Add to Favorites"}
</button>

    <button
  onClick={() => handleDelete(diagram.id)}
  className="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg"
>
  Delete
</button>

  </div>
)}

</div>
              {/* Type */}
              <p className="text-sm text-muted mt-2">
                {diagram.type}
              </p>

              {/* Updated Time */}
              <p className="text-xs text-muted mt-3">
                Updated {diagram.updatedAt}
              </p>
              {/* Open Diagram Button */}
<button
  onClick={() => {
    const routeType =
      diagram.type === "Flowchart"
        ? "flowchart"
        : diagram.type === "Mind Map"
        ? "mindmap"
        : "erd";

    const diagramToOpen = {
      ...diagram,
      name: diagram.title,
    };

    localStorage.setItem(
      "myDiagram",
      JSON.stringify(diagramToOpen)
    );

    navigate(`/editor/${routeType}`);
  }}
  className="mt-4 w-full bg-primary text-white py-2 rounded-lg hover:bg-indigo-700 transition"
>
  Open Diagram
</button>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default MyDiagrams;
