
export interface Room {
  id: string;
  name: string;
  dimensions: string;
  description: string;
}

export interface DesignHistoryItem {
  id: string;
  imageUrl: string;
  prompt: string;
  timestamp: number;
}
