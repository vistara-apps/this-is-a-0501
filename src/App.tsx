import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import FeedbackDashboard from './components/FeedbackDashboard';
import TaskManager from './components/TaskManager';
import AnnotationCanvas from './components/AnnotationCanvas';
import NewFeedbackModal from './components/NewFeedbackModal';
import CreateTaskModal from './components/CreateTaskModal';
import { FeedbackItem, Task } from './data/mockData';

function App() {
  const [activeTab, setActiveTab] = useState('feedback');
  const [showNewFeedbackModal, setShowNewFeedbackModal] = useState(false);
  const [showCreateTaskModal, setShowCreateTaskModal] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState<FeedbackItem | null>(null);
  const [isAnnotating, setIsAnnotating] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');
  const [currentProjectId, setCurrentProjectId] = useState('');

  const handleNewFeedback = () => {
    setShowNewFeedbackModal(true);
  };

  const handleCreateFromUrl = (url: string, projectId: string) => {
    setCurrentUrl(url);
    setCurrentProjectId(projectId);
    setIsAnnotating(true);
  };

  const handleViewFeedback = (feedback: FeedbackItem) => {
    setSelectedFeedback(feedback);
    setIsAnnotating(true);
  };

  const handleCreateTask = (feedback: FeedbackItem) => {
    setSelectedFeedback(feedback);
    setShowCreateTaskModal(true);
  };

  const handleCreateTaskSubmit = (taskData: any) => {
    console.log('Created task:', taskData);
    // In a real app, this would save to the backend
  };

  const handleSaveAnnotation = (pins: any[], comment: string) => {
    console.log('Saved annotation:', { pins, comment, url: currentUrl });
    // In a real app, this would save to the backend
    setIsAnnotating(false);
    setSelectedFeedback(null);
    setCurrentUrl('');
  };

  const handleCancelAnnotation = () => {
    setIsAnnotating(false);
    setSelectedFeedback(null);
    setCurrentUrl('');
  };

  const handleViewTask = (task: Task) => {
    console.log('View task:', task);
    // In a real app, this would open a task detail modal
  };

  // Generate a mock screenshot URL based on the URL
  const getMockScreenshot = (url: string) => {
    const screenshots = [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1200&h=800&fit=crop'
    ];
    return screenshots[Math.floor(Math.random() * screenshots.length)];
  };

  if (isAnnotating) {
    const imageUrl = selectedFeedback 
      ? selectedFeedback.screenshotUrl 
      : getMockScreenshot(currentUrl);
    
    const initialPins = selectedFeedback?.annotationData?.pins || [];

    return (
      <div className="h-screen">
        <AnnotationCanvas
          imageUrl={imageUrl}
          initialPins={initialPins}
          onSave={handleSaveAnnotation}
          onCancel={handleCancelAnnotation}
        />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onNewFeedback={handleNewFeedback}
      />
      
      <main className="flex-1 overflow-auto">
        {activeTab === 'feedback' && (
          <FeedbackDashboard
            onViewFeedback={handleViewFeedback}
            onCreateTask={handleCreateTask}
          />
        )}
        
        {activeTab === 'tasks' && (
          <TaskManager onViewTask={handleViewTask} />
        )}
        
        {activeTab === 'dashboard' && (
          <div className="p-6">
            <h1 className="text-3xl font-semibold text-foreground mb-4">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-medium mb-2">Recent Activity</h3>
                <p className="text-muted-foreground">Latest feedback and tasks will appear here.</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-medium mb-2">Team Performance</h3>
                <p className="text-muted-foreground">Team metrics and progress tracking.</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-medium mb-2">Project Overview</h3>
                <p className="text-muted-foreground">High-level project status and insights.</p>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'projects' && (
          <div className="p-6">
            <h1 className="text-3xl font-semibold text-foreground mb-4">Projects</h1>
            <p className="text-muted-foreground">Project management features coming soon.</p>
          </div>
        )}
        
        {activeTab === 'team' && (
          <div className="p-6">
            <h1 className="text-3xl font-semibold text-foreground mb-4">Team</h1>
            <p className="text-muted-foreground">Team management features coming soon.</p>
          </div>
        )}
        
        {activeTab === 'settings' && (
          <div className="p-6">
            <h1 className="text-3xl font-semibold text-foreground mb-4">Settings</h1>
            <p className="text-muted-foreground">Application settings and preferences.</p>
          </div>
        )}
      </main>

      <NewFeedbackModal
        isOpen={showNewFeedbackModal}
        onClose={() => setShowNewFeedbackModal(false)}
        onCreateFromUrl={handleCreateFromUrl}
      />

      <CreateTaskModal
        isOpen={showCreateTaskModal}
        onClose={() => setShowCreateTaskModal(false)}
        feedback={selectedFeedback}
        onCreateTask={handleCreateTaskSubmit}
      />
    </div>
  );
}

export default App;