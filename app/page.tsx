'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  MarkerType,
  NodeChange,
  EdgeChange,
  Panel,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Trash2, RotateCcw } from 'lucide-react';
import CustomNode from '@/components/custom-node';
import NodeDetailPanel from '@/components/node-detail-panel';
import AddNodeDialog from '@/components/add-node-dialog';
import AddEdgeDialog from '@/components/add-edge-dialog';
import { Button } from '@/components/ui/button';
import { KnowledgeNode, KnowledgeEdge } from '@/lib/types';
import { seedNodes, seedEdges } from '@/lib/seed-data';
import { saveGraphData, loadGraphData, clearGraphData } from '@/lib/storage';
import { applyForceDirectedLayout } from '@/lib/layout';

const nodeTypes = {
  custom: CustomNode,
};

export default function Home() {
  const [knowledgeNodes, setKnowledgeNodes] = useState<KnowledgeNode[]>([]);
  const [knowledgeEdges, setKnowledgeEdges] = useState<KnowledgeEdge[]>([]);
  const [selectedNode, setSelectedNode] = useState<KnowledgeNode | null>(null);
  const [initialized, setInitialized] = useState(false);

  const convertToFlowNodes = useCallback((nodes: KnowledgeNode[]): Node[] => {
    return nodes.map((node) => ({
      id: node.id,
      type: 'custom',
      position: node.position || { x: 0, y: 0 },
      data: {
        title: node.title,
        note: node.note,
      },
    }));
  }, []);

  const convertToFlowEdges = useCallback((edges: KnowledgeEdge[]): Edge[] => {
    return edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      label: edge.label,
      animated: true,
      style: { stroke: '#94a3b8', strokeWidth: 2 },
      labelStyle: { fill: '#64748b', fontSize: 12, fontWeight: 500 },
      labelBgStyle: { fill: '#ffffff', fillOpacity: 0.9 },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#94a3b8',
      },
    }));
  }, []);

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  useEffect(() => {
    const stored = loadGraphData();
    let initialNodes: KnowledgeNode[];
    let initialEdges: KnowledgeEdge[];

    if (stored && stored.nodes.length > 0) {
      initialNodes = stored.nodes;
      initialEdges = stored.edges;
    } else {
      initialNodes = applyForceDirectedLayout(seedNodes);
      initialEdges = seedEdges;
    }

    setKnowledgeNodes(initialNodes);
    setKnowledgeEdges(initialEdges);
    setNodes(convertToFlowNodes(initialNodes));
    setEdges(convertToFlowEdges(initialEdges));
    setInitialized(true);
  }, [convertToFlowNodes, convertToFlowEdges, setNodes, setEdges]);

  useEffect(() => {
    if (initialized) {
      saveGraphData({
        nodes: knowledgeNodes,
        edges: knowledgeEdges,
      });
    }
  }, [knowledgeNodes, knowledgeEdges, initialized]);

  const handleNodesChange = useCallback(
    (changes: NodeChange[]) => {
      onNodesChange(changes);

      changes.forEach((change) => {
        if (change.type === 'position' && change.position) {
          setKnowledgeNodes((prev) =>
            prev.map((node) =>
              node.id === change.id
                ? { ...node, position: change.position }
                : node
            )
          );
        }
      });
    },
    [onNodesChange]
  );

  const onConnect = useCallback(
    (connection: Connection) => {
      if (connection.source && connection.target) {
        const newEdge: KnowledgeEdge = {
          id: `e${connection.source}-${connection.target}-${Date.now()}`,
          source: connection.source,
          target: connection.target,
          label: 'relates to',
        };
        setKnowledgeEdges((prev) => [...prev, newEdge]);
        setEdges((prev) => [...prev, ...convertToFlowEdges([newEdge])]);
      }
    },
    [setEdges, convertToFlowEdges]
  );

  const handleNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      const knowledgeNode = knowledgeNodes.find((n) => n.id === node.id);
      if (knowledgeNode) {
        setSelectedNode(knowledgeNode);
      }
    },
    [knowledgeNodes]
  );

  const handleUpdateNode = useCallback(
    (id: string, title: string, note: string) => {
      setKnowledgeNodes((prev) =>
        prev.map((node) => (node.id === id ? { ...node, title, note } : node))
      );
      setNodes((prev) =>
        prev.map((node) =>
          node.id === id ? { ...node, data: { title, note } } : node
        )
      );
      setSelectedNode((prev) =>
        prev && prev.id === id ? { ...prev, title, note } : prev
      );
    },
    [setNodes]
  );

  const handleDeleteNode = useCallback(
    (id: string) => {
      setKnowledgeNodes((prev) => prev.filter((node) => node.id !== id));
      setKnowledgeEdges((prev) =>
        prev.filter((edge) => edge.source !== id && edge.target !== id)
      );
      setNodes((prev) => prev.filter((node) => node.id !== id));
      setEdges((prev) =>
        prev.filter((edge) => edge.source !== id && edge.target !== id)
      );
    },
    [setNodes, setEdges]
  );

  const handleAddNode = useCallback(
    (title: string, note: string) => {
      const newNode: KnowledgeNode = {
        id: String(Date.now()),
        title,
        note,
        position: {
          x: Math.random() * 400 + 200,
          y: Math.random() * 300 + 150,
        },
      };
      setKnowledgeNodes((prev) => [...prev, newNode]);
      setNodes((prev) => [...prev, ...convertToFlowNodes([newNode])]);
    },
    [convertToFlowNodes, setNodes]
  );

  const handleAddEdge = useCallback(
    (source: string, target: string, label: string) => {
      const newEdge: KnowledgeEdge = {
        id: `e${source}-${target}-${Date.now()}`,
        source,
        target,
        label,
      };
      setKnowledgeEdges((prev) => [...prev, newEdge]);
      setEdges((prev) => [...prev, ...convertToFlowEdges([newEdge])]);
    },
    [convertToFlowEdges, setEdges]
  );

  const handleEdgeClick = useCallback(
    (_event: React.MouseEvent, edge: Edge) => {
      if (confirm('Delete this edge?')) {
        setKnowledgeEdges((prev) => prev.filter((e) => e.id !== edge.id));
        setEdges((prev) => prev.filter((e) => e.id !== edge.id));
      }
    },
    [setEdges]
  );

  const handleReset = useCallback(() => {
    if (
      confirm(
        'Reset to seed data? This will delete all your custom nodes and edges.'
      )
    ) {
      clearGraphData();
      const initialNodes = applyForceDirectedLayout(seedNodes);
      const initialEdges = seedEdges;
      setKnowledgeNodes(initialNodes);
      setKnowledgeEdges(initialEdges);
      setNodes(convertToFlowNodes(initialNodes));
      setEdges(convertToFlowEdges(initialEdges));
      setSelectedNode(null);
    }
  }, [convertToFlowNodes, convertToFlowEdges, setNodes, setEdges]);

  const highlightedNodes = useMemo(() => {
    if (!selectedNode) return new Set<string>();

    const connected = new Set<string>([selectedNode.id]);
    knowledgeEdges.forEach((edge) => {
      if (edge.source === selectedNode.id) connected.add(edge.target);
      if (edge.target === selectedNode.id) connected.add(edge.source);
    });
    return connected;
  }, [selectedNode, knowledgeEdges]);

  const styledNodes = useMemo(() => {
    return nodes.map((node) => ({
      ...node,
      style: {
        opacity: selectedNode && !highlightedNodes.has(node.id) ? 0.3 : 1,
        transition: 'opacity 0.3s ease',
      },
    }));
  }, [nodes, selectedNode, highlightedNodes]);

  const styledEdges = useMemo(() => {
    return edges.map((edge) => ({
      ...edge,
      style: {
        ...edge.style,
        opacity:
          selectedNode &&
          edge.source !== selectedNode.id &&
          edge.target !== selectedNode.id
            ? 0.2
            : 1,
        transition: 'opacity 0.3s ease',
      },
    }));
  }, [edges, selectedNode]);

  return (
    <div className="w-full h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <ReactFlow
        nodes={styledNodes}
        edges={styledEdges}
        onNodesChange={handleNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={handleNodeClick}
        onEdgeClick={handleEdgeClick}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
      >
        <Background color="#cbd5e1" gap={16} />
        <Controls />
        <Panel position="top-left" className="bg-transparent space-y-2">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-4 space-y-3">
            <h1 className="text-xl font-bold text-slate-900">
              Knowledge Base Graph
            </h1>
            <div className="flex gap-2">
              <AddNodeDialog onAdd={handleAddNode} />
              <AddEdgeDialog nodes={knowledgeNodes} onAdd={handleAddEdge} />
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              className="w-full gap-2"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset to Seed Data
            </Button>
            <div className="text-xs text-slate-600 pt-2 border-t">
              <div>Nodes: {knowledgeNodes.length}</div>
              <div>Edges: {knowledgeEdges.length}</div>
            </div>
          </div>
        </Panel>
      </ReactFlow>

      <NodeDetailPanel
        node={selectedNode}
        onClose={() => setSelectedNode(null)}
        onUpdate={handleUpdateNode}
        onDelete={handleDeleteNode}
      />
    </div>
  );
}
