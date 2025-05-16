import ReactFlow, { Background } from 'reactflow';

import '@xyflow/react/dist/style.css';

import { nodes, edges } from './initialElements';

/**
 * This example demonstrates how you can remove the attribution from the React Flow renderer.
 */

const proOptions = { hideAttribution: true };

function ReactFlowPro() {
  return (
    <ReactFlow
      proOptions={proOptions}
      defaultNodes={nodes}
      defaultEdges={edges}
      fitView
    >
      <Background />
    </ReactFlow>
  );
}

export default ReactFlowPro;
