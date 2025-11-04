export interface Todo {
  id: string;
  text: string;
  completed: boolean;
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

