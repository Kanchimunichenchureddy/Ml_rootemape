export interface Quiz {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

export interface Project {
  title: string;
  description: string;
  code: string;
  explanation: string[]; // Line-by-line explanation
}

export interface SubTopic {
  id: string;
  title: string;
  description: string;
  content?: string; // Markdown content
  codeExample?: string;
  assignment?: string;
  quiz?: Quiz;
  tasks?: Task[];
  project?: Project;
  completed: boolean;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  subTopics: SubTopic[];
  expanded?: boolean;
}

export interface RoadmapData {
  topics: Topic[];
}
