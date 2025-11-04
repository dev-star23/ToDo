import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, Text, Animated, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider, useTheme } from './theme/ThemeContext';
import { Header } from './components/Header';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { Footer } from './components/Footer';
import { Todo, Filter } from './types';

const MainApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', text: 'Complete online JavaScript course', completed: true },
    { id: '2', text: 'Jog around the park 3x', completed: false },
    { id: '3', text: '10 minutes meditation', completed: false },
    { id: '4', text: 'Read for 1 hour', completed: false },
    { id: '5', text: 'Pick up groceries', completed: false },
    { id: '6', text: 'Complete Todo App on Frontend Mentor', completed: false },
  ]);
  const [filter, setFilter] = useState<Filter>('all');
  const { theme, isDarkMode } = useTheme();
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    fadeAnim.setValue(0.7);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isDarkMode, fadeAnim]);

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const activeCount = useMemo(() => {
    return todos.filter((todo) => !todo.completed).length;
  }, [todos]);

  const hasCompleted = useMemo(() => {
    return todos.some((todo) => todo.completed);
  }, [todos]);

  const handleAddTodo = useCallback((text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    setTodos((prev) => [newTodo, ...prev]);
  }, []);

  const handleToggle = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const handleReorder = useCallback((reorderedTodos: Todo[]) => {
    // If we're viewing all todos, just update the order
    if (filter === 'all') {
      setTodos(reorderedTodos);
      return;
    }
    
    // For filtered views, we need to update the order in the full todos list
    // Get the IDs in the new order
    const reorderedIds = reorderedTodos.map(todo => todo.id);
    
    // Separate todos into filtered and non-filtered
    const filteredIds = new Set(reorderedIds);
    const filteredTodosMap = new Map(reorderedTodos.map(todo => [todo.id, todo]));
    const nonFilteredTodos = todos.filter(todo => !filteredIds.has(todo.id));
    
    // Rebuild the full list with filtered todos in their new order
    const newTodos: Todo[] = [];
    const allIds = new Set(todos.map(todo => todo.id));
    
    // Add filtered todos in their new order
    reorderedIds.forEach(id => {
      const todo = filteredTodosMap.get(id);
      if (todo) newTodos.push(todo);
    });
    
    // Add non-filtered todos at the end
    newTodos.push(...nonFilteredTodos);
    
    setTodos(newTodos);
  }, [filter, todos]);

  const handleDelete = useCallback((id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const handleClearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }, []);

  const content = (
    <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <StatusBar style={isDarkMode ? 'light' : 'dark'} />
        <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
          <Header />
          <TodoInput onAddTodo={handleAddTodo} />
          {filteredTodos.length > 0 && (
            <TodoList
              todos={filteredTodos}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onReorder={handleReorder}
            />
          )}
          {todos.length > 0 && (
            <Footer
              activeCount={activeCount}
              currentFilter={filter}
              onFilterChange={setFilter}
              onClearCompleted={handleClearCompleted}
              hasCompleted={hasCompleted}
            />
          )}
          {todos.length > 0 && (
            <Text style={[styles.hint, { color: theme.textSecondary }]}>
              Drag and drop to reorder list
            </Text>
          )}
          </ScrollView>
        </SafeAreaView>
      </Animated.View>
  );

  if (Platform.OS === 'web') {
    return <View style={styles.root}>{content}</View>;
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      {content}
    </GestureHandlerRootView>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  hint: {
    textAlign: 'center',
    marginTop: 32,
    fontSize: 14,
  },
});

