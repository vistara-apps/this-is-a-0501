export interface User {
  userId: string;
  email: string;
  name: string;
  teamId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Team {
  teamId: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  projectId: string;
  teamId: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface FeedbackItem {
  feedbackItemId: string;
  projectId: string;
  authorId: string;
  url: string;
  screenshotUrl: string;
  annotationData: any;
  comment: string;
  createdAt: string;
  updatedAt: string;
  status: 'open' | 'in-progress' | 'resolved';
  category: 'bug' | 'suggestion' | 'ui' | 'feature';
}

export interface Task {
  taskId: string;
  projectId: string;
  feedbackItemId: string;
  assignedToId: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'completed';
  createdAt: string;
  updatedAt: string;
  dueDate: string;
}

// Mock Data
export const mockUsers: User[] = [
  {
    userId: '1',
    email: 'john@example.com',
    name: 'John Doe',
    teamId: '1',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    userId: '2',
    email: 'jane@example.com',
    name: 'Jane Smith',
    teamId: '1',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    userId: '3',
    email: 'bob@example.com',
    name: 'Bob Johnson',
    teamId: '1',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

export const mockTeams: Team[] = [
  {
    teamId: '1',
    name: 'Design Team',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

export const mockProjects: Project[] = [
  {
    projectId: '1',
    teamId: '1',
    name: 'Website Redesign',
    description: 'Complete redesign of the company website',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    projectId: '2',
    teamId: '1',
    name: 'Mobile App',
    description: 'New mobile application development',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    projectId: '3',
    teamId: '1',
    name: 'Dashboard UI',
    description: 'Admin dashboard user interface improvements',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

export const mockFeedbackItems: FeedbackItem[] = [
  {
    feedbackItemId: '1',
    projectId: '1',
    authorId: '1',
    url: 'https://example.com/homepage',
    screenshotUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    annotationData: {
      pins: [
        { x: 150, y: 200, text: 'Logo needs more spacing' },
        { x: 400, y: 300, text: 'Button color should be darker' }
      ]
    },
    comment: 'The header section needs some adjustments for better visual hierarchy',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    status: 'open',
    category: 'ui'
  },
  {
    feedbackItemId: '2',
    projectId: '1',
    authorId: '2',
    url: 'https://example.com/contact',
    screenshotUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    annotationData: {
      pins: [
        { x: 200, y: 150, text: 'Form validation missing' }
      ]
    },
    comment: 'Contact form should validate email format before submission',
    createdAt: '2024-01-14T14:20:00Z',
    updatedAt: '2024-01-14T14:20:00Z',
    status: 'in-progress',
    category: 'bug'
  },
  {
    feedbackItemId: '3',
    projectId: '2',
    authorId: '3',
    url: 'https://example.com/dashboard',
    screenshotUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    annotationData: {
      pins: [
        { x: 100, y: 100, text: 'Add dark mode toggle' },
        { x: 300, y: 250, text: 'Charts need better colors' }
      ]
    },
    comment: 'Dashboard needs better accessibility and visual improvements',
    createdAt: '2024-01-13T09:15:00Z',
    updatedAt: '2024-01-13T09:15:00Z',
    status: 'resolved',
    category: 'suggestion'
  },
  {
    feedbackItemId: '4',
    projectId: '3',
    authorId: '1',
    url: 'https://example.com/products',
    screenshotUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    annotationData: {
      pins: [
        { x: 250, y: 180, text: 'Add search functionality' }
      ]
    },
    comment: 'Product listing page needs search and filter capabilities',
    createdAt: '2024-01-12T16:45:00Z',
    updatedAt: '2024-01-12T16:45:00Z',
    status: 'open',
    category: 'feature'
  }
];

export const mockTasks: Task[] = [
  {
    taskId: '1',
    projectId: '1',
    feedbackItemId: '1',
    assignedToId: '2',
    title: 'Fix header spacing and button colors',
    description: 'Adjust logo spacing and make button colors darker as per feedback',
    status: 'todo',
    createdAt: '2024-01-15T11:00:00Z',
    updatedAt: '2024-01-15T11:00:00Z',
    dueDate: '2024-01-20T23:59:59Z'
  },
  {
    taskId: '2',
    projectId: '1',
    feedbackItemId: '2',
    assignedToId: '3',
    title: 'Implement form validation',
    description: 'Add email validation to contact form',
    status: 'in-progress',
    createdAt: '2024-01-14T15:00:00Z',
    updatedAt: '2024-01-14T15:00:00Z',
    dueDate: '2024-01-18T23:59:59Z'
  }
];