export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  order?: number;
}

// Convex document type (from database)
export interface ConvexTodo {
  _id: string;
  text: string;
  completed: boolean;
  createdAt: number;
  order: number;
  _creationTime: number;
}

export type Filter = 'all' | 'active' | 'completed';

export interface Theme {
  background: string;
  headerBackground: string;
  cardBackground: string;
  text: string;
  textSecondary: string;
  textCompleted: string;
  border: string;
  checkboxBorder: string;
  checkboxChecked: string;
  filterActive: string;
  inputBackground: string;
}

