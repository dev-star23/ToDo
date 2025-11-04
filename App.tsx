import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, Text, Animated, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ConvexProvider, useQuery, useMutation } from 'convex/react';
import { ThemeProvider, useTheme } from './theme/ThemeContext';
import { Header } from './components/Header';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { Footer } from './components/Footer';
import { Todo, Filter, ConvexTodo } from './types';
import { convex } from './convexClient';
import { api } from './convex/_generated/api';
import { Id } from './convex/_generated/dataModel';

const MainApp: React.FC = () => {
  const convexTodos = useQuery(api.todos.getAll) ?? [];
  const [filter, setFilter] = useState<Filter>('all');
  const { theme, isDarkMode } = useTheme();
  const fadeAnim = useRef(new Animated.Value(1)).current;

  // Convert Convex todos to Todo format
  const todos = useMemo(() => {
    return convexTodos
      .map((todo: ConvexTodo) => ({
        id: todo._id,
        text: todo.text,
        completed: todo.completed,
        order: todo.order,
      }))
      .sort((a, b) => (a.order || 0) - (b.order || 0));
  }, [convexTodos]);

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

  // Convex mutations
  const createTodo = useMutation(api.todos.create);
  const toggleTodo = useMutation(api.todos.toggle);
  const deleteTodo = useMutation(api.todos.remove);
  const updateTodo = useMutation(api.todos.updateText);
  const clearCompletedTodos = useMutation(api.todos.clearCompleted);
  const reorderTodos = useMutation(api.todos.reorder);

  const handleAddTodo = useCallback(async (text: string) => {
    await createTodo({ text });
  }, [createTodo]);

  const handleToggle = useCallback(async (id: string) => {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      await toggleTodo({ id: id as Id<"todos">, completed: !todo.completed });
    }
  }, [toggleTodo, todos]);

  const handleReorder = useCallback(async (reorderedTodos: Todo[]) => {
    // Extract the IDs in the new order
    const todoIds = reorderedTodos.map(todo => todo.id as Id<"todos">);
    await reorderTodos({ todoIds });
  }, [reorderTodos]);

  const handleDelete = useCallback(async (id: string) => {
    await deleteTodo({ id: id as Id<"todos"> });
  }, [deleteTodo]);

  const handleUpdate = useCallback(async (id: string, text: string) => {
    await updateTodo({ id: id as Id<"todos">, text });
  }, [updateTodo]);

  const handleClearCompleted = useCallback(async () => {
    await clearCompletedTodos({});
  }, [clearCompletedTodos]);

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
              onUpdate={handleUpdate}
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
    <ConvexProvider client={convex}>
      <ThemeProvider>
        <MainApp />
      </ThemeProvider>
    </ConvexProvider>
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

