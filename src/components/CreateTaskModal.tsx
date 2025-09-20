import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { FeedbackItem, mockUsers } from '../data/mockData';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  feedback: FeedbackItem | null;
  onCreateTask: (taskData: any) => void;
}

const CreateTaskModal: React.FC<CreateTaskModalProps> = ({
  isOpen,
  onClose,
  feedback,
  onCreateTask
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignee, setAssignee] = useState('');
  const [dueDate, setDueDate] = useState('');

  React.useEffect(() => {
    if (feedback) {
      setTitle(`Fix: ${feedback.comment.substring(0, 50)}${feedback.comment.length > 50 ? '...' : ''}`);
      setDescription(`Address feedback: ${feedback.comment}\n\nURL: ${feedback.url}`);
    }
  }, [feedback]);

  const handleSubmit = () => {
    if (title && description && assignee && dueDate && feedback) {
      const taskData = {
        taskId: Date.now().toString(),
        projectId: feedback.projectId,
        feedbackItemId: feedback.feedbackItemId,
        assignedToId: assignee,
        title,
        description,
        status: 'todo' as const,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        dueDate: new Date(dueDate).toISOString()
      };

      onCreateTask(taskData);
      
      // Reset form
      setTitle('');
      setDescription('');
      setAssignee('');
      setDueDate('');
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create Task from Feedback</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {feedback && (
            <div className="p-3 bg-muted rounded-lg text-sm">
              <div className="font-medium mb-1">Related Feedback:</div>
              <div className="text-muted-foreground">{feedback.url}</div>
              <div>{feedback.comment}</div>
            </div>
          )}

          <div>
            <label className="text-sm font-medium mb-2 block">Task Title</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title..."
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Description</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what needs to be done..."
              rows={4}
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Assign to</label>
            <Select value={assignee} onValueChange={setAssignee}>
              <SelectTrigger>
                <SelectValue placeholder="Select team member" />
              </SelectTrigger>
              <SelectContent>
                {mockUsers.map(user => (
                  <SelectItem key={user.userId} value={user.userId}>
                    {user.name} ({user.email})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Due Date</label>
            <Input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit} 
              disabled={!title || !description || !assignee || !dueDate}
              className="flex-1"
            >
              Create Task
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateTaskModal;