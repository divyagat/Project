'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Card } from '@/components/ui/card';

interface CustomNodeData {
  title: string;
  note: string;
}

function CustomNode({ data, selected }: NodeProps<CustomNodeData>) {
  return (
    <>
      <Handle type="target" position={Position.Top} />
      <Card
        className={`px-4 py-3 min-w-[180px] max-w-[220px] cursor-pointer transition-all duration-200 ${
          selected
            ? 'ring-2 ring-primary shadow-lg scale-105'
            : 'hover:shadow-md'
        }`}
      >
        <div className="font-semibold text-sm text-foreground truncate">
          {data.title}
        </div>
        {data.note && (
          <div className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {data.note}
          </div>
        )}
      </Card>
      <Handle type="source" position={Position.Bottom} />
    </>
  );
}

export default memo(CustomNode);
