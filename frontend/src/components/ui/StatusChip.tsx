import React from 'react';
import { HealthStatus, TaskStatus, TaskPriority } from '../../types';
import { Badge } from './Badge';

interface StatusChipProps {
  status: HealthStatus | TaskStatus | TaskPriority | string;
  type?: 'health' | 'task' | 'priority';
}

export const StatusChip: React.FC<StatusChipProps> = ({ status, type = 'health' }) => {
  if (type === 'health') {
    switch (status) {
      case 'On Track':
        return <Badge variant="success"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5" />On Track</Badge>;
      case 'At Risk':
        return <Badge variant="warning"><span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5 animate-pulse" />At Risk</Badge>;
      case 'Delayed':
        return <Badge variant="danger"><span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5" />Delayed</Badge>;
      case 'Completed':
        return <Badge variant="info"><span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-1.5" />Completed</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  }

  if (type === 'priority') {
    switch (status) {
      case 'Critical':
        return <Badge variant="danger">Critical</Badge>;
      case 'High':
        return <Badge variant="warning">High</Badge>;
      case 'Medium':
        return <Badge variant="primary">Medium</Badge>;
      case 'Low':
        return <Badge variant="default">Low</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  }

  // task status
  switch (status) {
    case 'Completed':
      return <Badge variant="success">Completed</Badge>;
    case 'In Progress':
      return <Badge variant="primary">In Progress</Badge>;
    case 'In Review':
      return <Badge variant="warning">In Review</Badge>;
    case 'To Do':
      return <Badge variant="default">To Do</Badge>;
    default:
      return <Badge variant="default">{status}</Badge>;
  }
};
