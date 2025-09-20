import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { mockTasks, mockUsers, mockFeedbackItems, Task } from '../data/mockData';
import { CheckSquare, Clock, User, Calendar } from 'lucide-react';

interface TaskManagerProps {
  onViewTask: (task: Task) => void;
}

const TaskManager: React.FC<TaskManagerProps> = ({ onViewTask }) => {
  const [selectedStatus, setSelectedStatus] = useState('all');

  const filteredTasks = mockTasks.filter(task => {
    return selectedStatus === 'all' || task.status === selectedStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo': return 'destructive';
      case 'in-progress': return 'default';
      case 'completed': return 'secondary';
      default: return 'secondary';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const stats = {
    total: mockTasks.length,
    todo: mockTasks.filter(task => task.status === 'todo').length,
    inProgress: mockTasks.filter(task => task.status === 'in-progress').length,
    completed: mockTasks.filter(task => task.status === 'completed').length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Task Management</h1>
        <p className="text-muted-foreground mt-1">
          Track and manage tasks created from feedback
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">To Do</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-red-600">{stats.todo}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-blue-600">{stats.inProgress}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-green-600">{stats.completed}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="todo">To Do</SelectItem>
            <SelectItem value="in-progress">In Progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
        <div className="text-sm text-muted-foreground">
          {filteredTasks.length} of {stats.total} tasks
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {filteredTasks.map(task => {
          const assignee = mockUsers.find(u => u.userId === task.assignedToId);
          const feedback = mockFeedbackItems.find(f => f.feedbackItemId === task.feedbackItemId);
          
          return (
            <Card key={task.taskId} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant={getStatusColor(task.status)}>
                        {task.status.replace('-', ' ')}
                      </Badge>
                      {new Date(task.dueDate) < new Date() && task.status !== 'completed' && (
                        <Badge variant="destructive">Overdue</Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg">{task.title}</CardTitle>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => onViewTask(task)}>
                    View Details
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-muted-foreground mb-4">{task.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span>Assigned to: {assignee?.name || 'Unassigned'}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span>Due: {formatDate(task.dueDate)}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>Created: {formatDate(task.createdAt)}</span>
                  </div>
                </div>

                {feedback && (
                  <div className="mt-4 p-3 bg-muted rounded-lg">
                    <div className="text-sm font-medium mb-1">Related Feedback:</div>
                    <div className="text-sm text-muted-foreground">{feedback.url}</div>
                    <div className="text-sm">{feedback.comment}</div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredTasks.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <CheckSquare className="w-12 h-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No tasks found</h3>
            <p className="text-muted-foreground text-center">
              Create tasks from feedback items to start tracking work.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TaskManager;