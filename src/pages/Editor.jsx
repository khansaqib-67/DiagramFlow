
import { useState, useEffect } from "react";
import { useParams } from "react-router";

import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  Controls,
  MiniMap,
  Handle,
  Position,
  addEdge,
  useNodesState,
  useEdgesState,
  useReactFlow,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

// Initial shapes
const initialNodes = [
  {
    id: "1",
    type: "diagramNode",
    position: { x: 100, y: 120 },
    data: { label: "Start", shapeType: "oval" },
  },
  {
    id: "2",
    type: "diagramNode",
    position: { x: 350, y: 120 },
    data: { label: "Process", shapeType: "rectangle" },
  },
];

const initialEdges = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    animated: true,
  },
];
// Basic Flowchart Template
const basicFlowchartNodes = [
  {
    id: "1",
    type: "diagramNode",
    position: { x: 100, y: 100 },
    data: { label: "Start", shapeType: "oval" },
  },
  {
    id: "2",
    type: "diagramNode",
    position: { x: 350, y: 100 },
    data: { label: "Process", shapeType: "rectangle" },
  },
  {
    id: "3",
    type: "diagramNode",
    position: { x: 600, y: 90 },
    data: { label: "Decision?", shapeType: "diamond" },
  },
  {
    id: "4",
    type: "diagramNode",
    position: { x: 850, y: 100 },
    data: { label: "End", shapeType: "oval" },
  },
];

const basicFlowchartEdges = [
  { id: "e1-2", source: "1", target: "2", animated: true },
  { id: "e2-3", source: "2", target: "3", animated: true },
  { id: "e3-4", source: "3", target: "4", animated: true },
];

// System Architecture Template
const architectureNodes = [
  {
    id: "1",
    type: "diagramNode",
    position: { x: 100, y: 150 },
    data: { label: "Frontend", shapeType: "rectangle" },
  },
  {
    id: "2",
    type: "diagramNode",
    position: { x: 400, y: 150 },
    data: { label: "Backend", shapeType: "rectangle" },
  },
  {
    id: "3",
    type: "diagramNode",
    position: { x: 700, y: 150 },
    data: { label: "Database", shapeType: "database" },
  },
];

const architectureEdges = [
  { id: "e1-2", source: "1", target: "2", animated: true },
  { id: "e2-3", source: "2", target: "3", animated: true },
];

// Database ER Diagram Template
const erdNodes = [
  {
    id: "1",
    type: "diagramNode",
    position: { x: 100, y: 150 },
    data: { label: "Customer", shapeType: "database" },
  },
  {
    id: "2",
    type: "diagramNode",
    position: { x: 400, y: 150 },
    data: { label: "Order", shapeType: "database" },
  },
  {
    id: "3",
    type: "diagramNode",
    position: { x: 700, y: 150 },
    data: { label: "Product", shapeType: "database" },
  },
];

const erdEdges = [
  { id: "e1-2", source: "1", target: "2", animated: true },
  { id: "e2-3", source: "2", target: "3", animated: true },
];

// Custom Shape Component
function DiagramNode({ id, data }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(data.label);

  const { updateNodeData } = useReactFlow();

  useEffect(() => {
    setValue(data.label);
  }, [data.label]);

  const saveText = () => {
    updateNodeData(id, {
      label: value.trim() || "Untitled",
    });
    setEditing(false);
  };

  const shapeStyles = {
    rectangle: {
      width: 150,
      height: 65,
      borderRadius: "10px",
      background: "#dbeafe",
      border: "2px solid #3b82f6",
    },
    oval: {
      width: 150,
      height: 65,
      borderRadius: "50px",
      background: "#dcfce7",
      border: "2px solid #22c55e",
    },
    diamond: {
      width: 110,
      height: 90,
      background: "#fef3c7",
      border: "2px solid #d97706",
      clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
    },
    database: {
      width: 150,
      height: 75,
      borderRadius: "50% / 20%",
      background: "#ede9fe",
      border: "2px solid #8b5cf6",
    },
  };

  const style =
    shapeStyles[data.shapeType] || shapeStyles.rectangle;

  return (
    <>
      <Handle type="target" position={Position.Top} />
      <Handle type="target" position={Position.Left} />

      <div
        onDoubleClick={(event) => {
          event.stopPropagation();
          setEditing(true);
        }}
        style={{
          ...style,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: "600",
          color: "#1f2937",
          padding: "8px",
          textAlign: "center",
          boxSizing: "border-box",
          cursor: "pointer",
        }}
      >
        {editing ? (
          <input
            autoFocus
            value={value}
            onChange={(event) =>
              setValue(event.target.value)
            }
            onBlur={saveText}
            onKeyDown={(event) => {
              if (event.key === "Enter") saveText();

              if (event.key === "Escape") {
                setValue(data.label);
                setEditing(false);
              }
            }}
            onClick={(event) => event.stopPropagation()}
            className="w-full min-w-0 bg-white/80 text-center outline-none rounded px-1 text-sm"
          />
        ) : (
          <span>{data.label}</span>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} />
      <Handle type="source" position={Position.Right} />
    </>
  );
}

const nodeTypes = {
  diagramNode: DiagramNode,
};

// Actual Editor Workspace
function EditorCanvas({ formattedType }) {

  // Get the saved diagram
  const savedDiagram = JSON.parse(
    localStorage.getItem("myDiagram") || "null"
  );

  // Get the selected template
const selectedTemplate = localStorage.getItem("selectedTemplate");
useEffect(() => {
  localStorage.removeItem("selectedTemplate");
}, []);

// Choose template shapes
const templateNodes =
  selectedTemplate === "Basic Flowchart"
    ? basicFlowchartNodes
    : selectedTemplate === "System Architecture"
    ? architectureNodes
    : selectedTemplate === "Database ER Diagram"
    ? erdNodes
    : initialNodes;

// Choose template connections
const templateEdges =
  selectedTemplate === "Basic Flowchart"
    ? basicFlowchartEdges
    : selectedTemplate === "System Architecture"
    ? architectureEdges
    : selectedTemplate === "Database ER Diagram"
    ? erdEdges
    : initialEdges;

  // Diagram ID
  const [diagramId] = useState(() => {
    return savedDiagram?.id || Date.now();
  });

  // Diagram Name
  const [diagramName, setDiagramName] = useState(() => {
    return savedDiagram?.name || "Untitled Diagram";
  });

  // Diagram Shapes
  const [nodes, setNodes, onNodesChange] =
    useNodesState(
      Array.isArray(savedDiagram?.nodes)
        ? savedDiagram.nodes
         : templateNodes
    );

  // Diagram Connections
  const [edges, setEdges, onEdgesChange] =
    useEdgesState(
      Array.isArray(savedDiagram?.edges)
        ? savedDiagram.edges
         : templateEdges
    );

  const addShape = (shapeType, label) => {
    const newNode = {
      id: `${Date.now()}-${Math.random()}`,
      type: "diagramNode",
      position: {
        x: 150 + Math.random() * 250,
        y: 150 + Math.random() * 250,
      },
      data: {
        label,
        shapeType,
      },
    };

    setNodes((previousNodes) => [
      ...previousNodes,
      newNode,
    ]);
  };

  const onConnect = (connection) => {
    setEdges((previousEdges) =>
      addEdge(connection, previousEdges)
    );
  };

  return (
    <div className="space-y-4">

      {/* Editor Header */}
      {/* Editor Header */}
<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

  <div>
    <h1 className="text-2xl font-bold text-heading">
      {formattedType} Editor
    </h1>
    <input
  type="text"
  value={diagramName}
  onChange={(event) => setDiagramName(event.target.value)}
  placeholder="Enter diagram name"
  className="mt-3 w-full max-w-sm border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500"
/>

    <p className="text-sm text-muted mt-1">
      Choose shapes, add them to your canvas and connect them.
    </p>
  </div>

  <button
    onClick={() => {
      const selectedNodes = nodes.filter(
        (node) => node.selected
      );

      if (selectedNodes.length === 0) {
        alert("Please select a shape first.");
        return;
      }

      const selectedIds = selectedNodes.map(
        (node) => node.id
      );

      setNodes((previousNodes) =>
        previousNodes.filter(
          (node) => !selectedIds.includes(node.id)
        )
      );

      setEdges((previousEdges) =>
        previousEdges.filter(
          (edge) =>
            !selectedIds.includes(edge.source) &&
            !selectedIds.includes(edge.target)
        )
      );
    }}
    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2.5 rounded-lg transition"
  >
    Delete Selected
  </button>

  <button
  onClick={() => {
 const diagramData = {
  id: diagramId,
  title: diagramName,
  name: diagramName,
  type: formattedType,
  nodes: nodes,
  edges: edges,
  favorite: false,
  updatedAt: new Date().toLocaleString(),
};

const savedDiagrams = JSON.parse(
  localStorage.getItem("diagramList") || "[]"
);

const existingIndex = savedDiagrams.findIndex(
  (diagram) => diagram.id === diagramId
);
// Record diagram activity
const savedActivities = JSON.parse(
  localStorage.getItem("activities") || "[]"
);

const newActivity = {
  id: Date.now(),
  action: existingIndex !== -1 ? "Updated" : "Created",
  diagramTitle: diagramName,
  diagramId: diagramId,
  time: "Just now",
};

localStorage.setItem(
  "activities",
  JSON.stringify([newActivity, ...savedActivities])
);

let updatedDiagrams;

if (existingIndex !== -1) {
  updatedDiagrams = savedDiagrams.map((diagram) =>
    diagram.id === diagramId
      ? { ...diagram, ...diagramData }
      : diagram
  );
} else {
  updatedDiagrams = [...savedDiagrams, diagramData];
}

localStorage.setItem(
  "diagramList",
  JSON.stringify(updatedDiagrams)
);

localStorage.setItem(
  "myDiagram",
  JSON.stringify(diagramData)
);

alert("Diagram saved successfully!");

}}
  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg transition"
>
  Save Diagram
</button>

</div>

  
      {/* Editor Workspace */}
<div className="flex flex-col lg:flex-row gap-4 w-full min-w-0">

        {/* Shape Library */}
        <aside className="w-full lg:w-52 shrink-0 bg-card border border-border rounded-xl p-4">

          <h2 className="font-semibold text-heading mb-4">
            Shape Library
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">

            <button
              onClick={() =>
                addShape("rectangle", "Process")
              }
              className="border border-border rounded-lg p-3 hover:bg-blue-50 transition text-sm"
            >
              <div className="bg-blue-100 border-2 border-blue-500 rounded-lg h-9 mb-2" />
              Rectangle
            </button>

            <button
              onClick={() =>
                addShape("oval", "Start / End")
              }
              className="border border-border rounded-lg p-3 hover:bg-green-50 transition text-sm"
            >
              <div className="bg-green-100 border-2 border-green-500 rounded-full h-9 mb-2" />
              Oval
            </button>

            <button
              onClick={() =>
                addShape("diamond", "Decision")
              }
              className="border border-border rounded-lg p-3 hover:bg-amber-50 transition text-sm"
            >
              <div className="flex justify-center mb-2">
                <div
                  className="w-9 h-9 bg-amber-100 border-2 border-amber-500"
                  style={{
                    clipPath:
                      "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                  }}
                />
              </div>
              Diamond
            </button>

            <button
              onClick={() =>
                addShape("database", "Database")
              }
              className="border border-border rounded-lg p-3 hover:bg-purple-50 transition text-sm"
            >
              <div className="bg-purple-100 border-2 border-purple-500 rounded-[50%/20%] h-9 mb-2" />
              Database
            </button>

          </div>
        </aside>

      
      {/* Drawing Canvas */}
<div
  className="relative w-full lg:flex-1 bg-white border border-border rounded-xl overflow-hidden"
  style={{
    height: "650px",
    minHeight: "500px",
    width: "100%",
  }}
>
        <ReactFlow
  className="w-full h-full"
  nodes={nodes}
  edges={edges}
  nodeTypes={nodeTypes}
  onNodesChange={onNodesChange}
  onEdgesChange={onEdgesChange}
  onConnect={onConnect}
 defaultViewport={{ x: 0, y: 0, zoom: 0.7 }}
>
            <Background color="#d1d5db" gap={20} />
            <Controls />
            <MiniMap />
          </ReactFlow>
        </div>

      </div>
    </div>
  );
}

// Main Editor
function Editor() {
  const { type } = useParams();

  const editorTitles = {
    flowchart: "Flowchart",
    mindmap: "Mind Map",
    erd: "ER Diagram",
  };

  const formattedType =
    editorTitles[type] || "Diagram";

  return (
    <ReactFlowProvider>
      <EditorCanvas formattedType={formattedType} />
    </ReactFlowProvider>
  );
}

export default Editor;
