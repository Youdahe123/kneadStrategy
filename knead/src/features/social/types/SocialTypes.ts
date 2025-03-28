export interface CommunityStrategy {
  id: string;
  title: string;
  author: string;
  avatar?: string;
  description: string;
  performance: string;
  likes: number;
  comments: number;
  createdAt: string;
}

export type CommunityTab = "trending" | "recent" | "following" | "discussions";
