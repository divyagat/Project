'use client';

import { useState } from 'react';
import { Link as LinkIcon } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { KnowledgeNode } from '@/lib/types';

interface AddEdgeDialogProps {
  nodes: KnowledgeNode[];
  onAdd: (source: string, target: string, label: string) => void;
}

export default function AddEdgeDialog({ nodes, onAdd }: AddEdgeDialogProps) {
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState('');
  const [target, setTarget] = useState('');
  const [label, setLabel] = useState('');

  const handleSubmit = () => {
    if (source && target && source !== target && label.trim()) {
      onAdd(source, target, label.trim());
      setSource('');
      setTarget('');
      setLabel('');
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <LinkIcon className="h-4 w-4" />
          Add Edge
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add New Edge</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div>
            <Label htmlFor="source-node">Source Node</Label>
            <Select value={source} onValueChange={setSource}>
              <SelectTrigger id="source-node" className="mt-1.5">
                <SelectValue placeholder="Select source node" />
              </SelectTrigger>
              <SelectContent>
                {nodes.map((node) => (
                  <SelectItem key={node.id} value={node.id}>
                    {node.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="target-node">Target Node</Label>
            <Select value={target} onValueChange={setTarget}>
              <SelectTrigger id="target-node" className="mt-1.5">
                <SelectValue placeholder="Select target node" />
              </SelectTrigger>
              <SelectContent>
                {nodes
                  .filter((node) => node.id !== source)
                  .map((node) => (
                    <SelectItem key={node.id} value={node.id}>
                      {node.title}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="edge-label">Relationship Label</Label>
            <Input
              id="edge-label"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g., relates to, depends on"
              className="mt-1.5"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!source || !target || source === target || !label.trim()}
          >
            Add Edge
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
