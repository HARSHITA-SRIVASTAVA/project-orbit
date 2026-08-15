export type ProjectCategory =
  | "Full Stack"
  | "Backend"
  | "Machine Learning";

export type ProjectStatus = "Completed" | "In Progress";

export type DeploymentInfo = {
  frontend?: string;
  backend?: string;
  database?: string;
  note?: string;
};

export type ProjectScreenshot = {
  title: string;
  src: string;
  description?: string;
};

export type Project = {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  overview: string;

  technologies: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;

  problem: string;
  solution: string;
  features: string[];
  challenges: string[];
  learnings: string[];

  architecture: string[];
  deployment?: DeploymentInfo;
  futureEnhancements: string[];

  screenshots?: ProjectScreenshot[];
  demoVideo?: string;

  githubUrl?: string;
  liveUrl?: string;
};