export type Task = {
  id: number;
  title: string;
  completed: boolean;
  Created_at: string;
};

export type FilterStatus = 'All' | 'Active' | 'Completed';
