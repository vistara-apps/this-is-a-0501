import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { mockProjects } from '../data/mockData';
import { Camera, Upload, Globe } from 'lucide-react';

interface NewFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateFromUrl: (url: string, projectId: string) => void;
}

const NewFeedbackModal: React.FC<NewFeedbackModalProps> = ({
  isOpen,
  onClose,
  onCreateFromUrl
}) => {
  const [url, setUrl] = useState('');
  const [selectedProject, setSelectedProject] = useState('');

  const handleSubmit = () => {
    if (url && selectedProject) {
      onCreateFromUrl(url, selectedProject);
      setUrl('');
      setSelectedProject('');
      onClose();
    }
  };

  const sampleUrls = [
    'https://www.google.com',
    'https://www.github.com',
    'https://www.figma.com',
    'https://www.notion.so'
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Feedback</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Website URL</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="https://example.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Project</label>
              <Select value={selectedProject} onValueChange={setSelectedProject}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a project" />
                </SelectTrigger>
                <SelectContent>
                  {mockProjects.map(project => (
                    <SelectItem key={project.projectId} value={project.projectId}>
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <div className="text-sm font-medium mb-2">Quick Options</div>
            <div className="grid grid-cols-2 gap-2">
              {sampleUrls.map(sampleUrl => (
                <Button
                  key={sampleUrl}
                  variant="outline"
                  size="sm"
                  onClick={() => setUrl(sampleUrl)}
                  className="text-xs justify-start"
                >
                  {sampleUrl.replace('https://www.', '').replace('https://', '')}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit} 
              disabled={!url || !selectedProject}
              className="flex-1"
            >
              <Camera className="w-4 h-4 mr-2" />
              Capture & Annotate
            </Button>
          </div>

          <div className="text-xs text-muted-foreground text-center">
            * Browser extension coming soon for seamless in-page capture
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NewFeedbackModal;