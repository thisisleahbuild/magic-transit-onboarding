import { useCallback, useMemo, useEffect } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { onboardingSteps as magicTransitSteps, stepConnections as magicTransitConnections, stepGroups as magicTransitGroups } from '../../data/onboarding-steps';
import { onboardingSteps as magicWanSteps, stepConnections as magicWanConnections, stepGroups as magicWanGroups } from '../../data/magic-wan-steps';
import { useApp } from '../../contexts/AppContext';
import StepNode from './StepNode';

// Group header component
const GroupHeader = ({ data }) => (
  <div className="bg-cf-gray-900 rounded px-4 py-2 flex items-center justify-between gap-4" style={{ width: data.panelWidth, pointerEvents: 'none' }}>
    <div className="text-sm font-semibold text-white tracking-wide">
      {data.title}
    </div>
    <div className="text-xs text-white/80">{data.description}</div>
  </div>
);

const nodeTypes = {
  custom: StepNode,
  groupHeader: GroupHeader,
};

// Shared layout constants
const PANEL_CONFIG = {
  padding: 30,
  bottomPadding: 50,
  headerHeight: 80,
  nodeWidth: 380,
  collapsedNodeHeight: 150,
};

// Calculate expanded height based on dependencies
const calculateExpandedHeight = (stepId, steps) => {
  const step = steps.find(s => s.id === stepId);
  if (!step || !step.dependencies) return PANEL_CONFIG.collapsedNodeHeight;
  
  const baseHeight = 150;
  const expandedSection = 50;
  const depsHeader = 50;
  const depItem = 60;
  const itemGap = 8;
  const groupWrapper = 80;
  
  let totalDeps = 0;
  let groups = 0;
  
  step.dependencies.forEach(dep => {
    if (dep.type === 'group' && dep.items) {
      totalDeps += dep.items.length;
      groups += 1;
    } else {
      totalDeps += 1;
    }
  });
  
  const gaps = Math.max(0, totalDeps - 1);
  return baseHeight + expandedSection + depsHeader + (totalDeps * depItem) + (gaps * itemGap) + (groups * groupWrapper);
};

const OnboardingFlow = ({ product = 'magic-transit' }) => {
  const { expandedSteps, highlightedSteps } = useApp();

  // Select data based on product
  const onboardingSteps = product === 'magic-wan' ? magicWanSteps : magicTransitSteps;
  const stepConnections = product === 'magic-wan' ? magicWanConnections : magicTransitConnections;
  const stepGroups = product === 'magic-wan' ? magicWanGroups : magicTransitGroups;

  // Convert steps to nodes with group headers
  const initialNodes = useMemo(
    () => {
      const stepNodes = onboardingSteps.map((step) => ({
        id: step.id,
        type: 'custom',
        position: step.position,
        data: { ...step },
      }));

      // Add group header nodes and background panels
      const groupNodes = stepGroups.flatMap((group) => {
        // Find all steps in this group
        const groupSteps = group.steps.map(stepId => 
          onboardingSteps.find(s => s.id === stepId)
        ).filter(Boolean);
        
        if (groupSteps.length === 0) return [];
        
        const { padding, bottomPadding, headerHeight, nodeWidth, collapsedNodeHeight } = PANEL_CONFIG;
        
        // Calculate bounds using min/max of all positions (supports vertically stacked groups)
        const xPositions = groupSteps.map(s => s.position.x);
        const yPositions = groupSteps.map(s => s.position.y);
        const minX = Math.min(...xPositions);
        const maxX = Math.max(...xPositions);
        const minY = Math.min(...yPositions);
        const maxY = Math.max(...yPositions);
        const baseVerticalSpan = maxY - minY;
        
        const panelX = minX - padding;
        const panelY = minY - headerHeight - padding;
        const panelWidth = (maxX - minX) + nodeWidth + (padding * 2);
        const panelHeight = headerHeight + padding + baseVerticalSpan + collapsedNodeHeight + bottomPadding;
        
        return [
          // Group background panel - rendered first so it's behind
          {
            id: `group-panel-${group.id}`,
            type: 'default',
            position: { x: panelX, y: panelY },
            style: {
              width: panelWidth,
              height: panelHeight,
              backgroundColor: 'rgba(26, 26, 26, 0.3)',
              border: '1px solid #404040',
              borderRadius: '0px',
            },
            draggable: false,
            selectable: false,
            data: { label: '' },
          },
          // Group header
          {
            id: `group-${group.id}`,
            type: 'groupHeader',
            position: { 
              x: panelX, 
              y: panelY
            },
            draggable: false,
            selectable: false,
            data: { ...group, panelWidth },
          }
        ];
      });

      // Return group nodes first (rendered behind), then step nodes (rendered on top)
      return [...groupNodes, ...stepNodes];
    },
    [onboardingSteps, stepGroups]
  );

  // Convert connections to edges with highlighting
  const initialEdges = useMemo(
    () =>
      stepConnections.map((conn, idx) => {
        const isHighlighted = 
          highlightedSteps.includes(conn.source) || 
          highlightedSteps.includes(conn.target);
        
        const isExpandedPath = 
          expandedSteps.includes(conn.source) || 
          expandedSteps.includes(conn.target);

        const isAnimated = conn.animated || isHighlighted;
        
        return {
          id: `e${idx}`,
          source: conn.source,
          target: conn.target,
          sourceHandle: conn.sourceHandle,
          targetHandle: conn.targetHandle,
          type: 'smoothstep',
          animated: isAnimated,
          style: {
            stroke: isHighlighted 
              ? '#000000'
              : isExpandedPath
              ? '#7a7a7a'
              : '#5A5A5A',
            strokeWidth: isHighlighted || isExpandedPath ? 3 : 2,
            strokeDasharray: isAnimated ? '5,5' : 'none',
          },
          markerEnd: {
            type: 'arrowclosed',
            color: isHighlighted 
              ? '#000000' 
              : isExpandedPath
              ? '7a7a7a'
              : '#5A5A5A',
          },
        };
      }),
    [stepConnections, highlightedSteps, expandedSteps]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update group panel heights and adjust node positions to prevent collisions
  const updateGroupPanelHeights = useCallback(() => {
    setNodes((currentNodes) => {
      // First, adjust step node positions to prevent collisions
      const adjustedNodes = currentNodes.map((node) => {
        // Only adjust step nodes (not group panels or headers)
        if (!node.id.startsWith('group-') && node.type === 'custom') {
          const step = onboardingSteps.find(s => s.id === node.id);
          if (!step) return node;

          // Find all nodes in the same column (same X position)
          const sameColumnNodes = onboardingSteps.filter(s => 
            s.position.x === step.position.x && s.id !== step.id
          );

          // Find nodes directly above this one
          const nodesAbove = sameColumnNodes.filter(s => 
            s.position.y < step.position.y
          ).sort((a, b) => b.position.y - a.position.y); // Closest first

          if (nodesAbove.length === 0) {
            // No nodes above, use original position
            return {
              ...node,
              position: { ...step.position }
            };
          }

          // Check the closest node above
          const nodeAbove = nodesAbove[0];
          const isAboveExpanded = expandedSteps.includes(nodeAbove.id);
          
          if (isAboveExpanded) {
            const expandedHeight = calculateExpandedHeight(nodeAbove.id, onboardingSteps);
            const minGap = 20;
            const newY = nodeAbove.position.y + expandedHeight + minGap;
            
            if (newY > step.position.y) {
              return {
                ...node,
                position: { x: step.position.x, y: newY }
              };
            }
          }
          
          // No collision, use original position
          return {
            ...node,
            position: { ...step.position }
          };
        }
        return node;
      });

      // Then update group panel heights
      return adjustedNodes.map((node) => {
        if (!node.id.startsWith('group-panel-')) return node;
        
        const groupId = node.id.replace('group-panel-', '');
        const group = stepGroups.find(g => g.id === groupId);
        if (!group) return node;

        const groupSteps = group.steps.map(stepId => 
          onboardingSteps.find(s => s.id === stepId)
        ).filter(Boolean);
        if (groupSteps.length === 0) return node;

        const { padding, bottomPadding, headerHeight, collapsedNodeHeight } = PANEL_CONFIG;

        // Get original and adjusted positions
        const originalYPositions = groupSteps.map(s => s.position.y);
        const originalMinY = Math.min(...originalYPositions);
        const originalMaxY = Math.max(...originalYPositions);
        
        const adjustedGroupNodes = adjustedNodes.filter(n => 
          group.steps.includes(n.id) && n.type === 'custom'
        );
        const adjustedYPositions = adjustedGroupNodes.map(n => n.position.y);
        const adjustedMaxY = Math.max(...adjustedYPositions);

        // Calculate deltas from baseline
        const bottomShift = adjustedMaxY - originalMaxY;
        const bottomNode = adjustedGroupNodes.find(n => n.position.y === adjustedMaxY);
        const bottomCardDelta = bottomNode && expandedSteps.includes(bottomNode.id)
          ? calculateExpandedHeight(bottomNode.id, onboardingSteps) - collapsedNodeHeight
          : 0;

        // Base height + deltas (maintains constant padding)
        const baseVerticalSpan = originalMaxY - originalMinY;
        const baseHeight = headerHeight + padding + baseVerticalSpan + collapsedNodeHeight + bottomPadding;
        const panelHeight = baseHeight + bottomShift + bottomCardDelta;

        return {
          ...node,
          style: { ...node.style, height: panelHeight }
        };
      });
    });
  }, [expandedSteps, setNodes, onboardingSteps, stepGroups]);

  // Update panel heights when expanded steps change
  useEffect(() => {
    updateGroupPanelHeights();
  }, [expandedSteps, updateGroupPanelHeights]);

  // Update edges when highlights change
  useMemo(() => {
    setEdges(initialEdges);
  }, [initialEdges, setEdges]);

  const onInit = useCallback((reactFlowInstance) => {
    reactFlowInstance.fitView({ padding: 0.2 });
  }, []);

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onInit={onInit}
        nodeTypes={nodeTypes}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={true}
        fitView
        minZoom={0.5}
        maxZoom={1.5}
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#2A2A2A" gap={16} />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            if (node.data.type === 'start') return '#FFFFFF';
            if (node.data.type === 'end') return '#FFFFFF';
            if (highlightedSteps.includes(node.id)) return '#A0A0A0';
            if (expandedSteps.includes(node.id)) return '#FFFFFF';
            return '#404040';
          }}
          maskColor="rgba(0, 0, 0, 0.6)"
        />
      </ReactFlow>
    </div>
  );
};

export default OnboardingFlow;
