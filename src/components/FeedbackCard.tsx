import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { FeedbackItem, mockUsers, mockProjects } from '../data/mockData';
import { MessageSquare, ExternalLink, Clock, User } from 'lucide-react';

interface FeedbackCardProps {
  feedback: FeedbackItem;
  onView: (feedback: FeedbackItem) => void;
  onCreateTask: (feedback: FeedbackItem) => void;
}

const FeedbackCard: React.FC<FeedbackCardProps> = ({ feedback, onView, onCreateTask }) => {
  const author = mockUsers.find(u => u.userId === feedback.authorId);
  const project = mockProjects.find(p => p.projectId === feedback.projectId);
  
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'bug': return 'destructive';
      case 'suggestion': return 'secondary';
      case 'ui': return 'default';
      case 'feature': return 'outline';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'destructive';
      case 'in-progress': return 'default';
      case 'resolved': return 'secondary';
      default: return 'secondary';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant={getCategoryColor(feedback.category)}>
                {feedback.category}
              </Badge>
              <Badge variant={getStatusColor(feedback.status)}>
                {feedback.status}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground truncate">{feedback.url}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => window.open(feedback.url, '_blank')}>
            <ExternalLink className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="relative mb-3">
          <img
            src={feedback.screenshotUrl}
            alt="Screenshot"
            className="w-full h-32 object-cover rounded-md border"
          />
          {feedback.annotationData.pins.length > 0 && (
            <div className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
              {feedback.annotationData.pins.length} pin{feedback.annotationData.pins.length !== 1 ? 's' : ''}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-sm text-foreground line-clamp-2">{feedback.comment}</p>
          
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <User className="w-3 h-3" />
              {author?.name}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatDate(feedback.createdAt)}
            </div>
          </div>

          {project && (
            <div className="text-xs text-muted-foreground">
              Project: {project.name}
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-0 gap-2">
        <Button variant="outline" size="sm" onClick={() => onView(feedback)} className="flex-1">
          <MessageSquare className="w-3 h-3 mr-1" />
          View Details
        </Button>
        <Button variant="default" size="sm" onClick={() => onCreateTask(feedback)} className="flex-1">
          Create Task
        </Button>
      </CardFooter>
    </Card>
  );
};

export default FeedbackCard;