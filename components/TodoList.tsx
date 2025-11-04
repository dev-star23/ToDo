import React from 'react';
import { View, StyleSheet, TouchableOpacity, FlatList, Platform } from 'react-native';
import DraggableFlatList, { RenderItemParams, ScaleDecorator } from 'react-native-draggable-flatlist';
import { TodoItem } from './TodoItem';
import { Todo } from '../types';
import { useTheme } from '../theme/ThemeContext';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  onReorder: (todos: Todo[]) => void;
}

export const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete, onUpdate, onReorder }) => {
  const { theme } = useTheme();

  const renderItem = ({ item, drag, isActive }: RenderItemParams<Todo>) => {
    return (
      <ScaleDecorator>
        <TouchableOpacity
          style={isActive && styles.dragging}
          onLongPress={drag}
          disabled={isActive}
          activeOpacity={1}
        >
          <TodoItem todo={item} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />
        </TouchableOpacity>
      </ScaleDecorator>
    );
  };

  if (todos.length === 0) {
    return null;
  }

  // Use regular FlatList on web (drag-and-drop not fully supported)
  if (Platform.OS === 'web') {
    return (
      <View style={[styles.container, { backgroundColor: theme.cardBackground }]}>
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TodoItem todo={item} onToggle={onToggle} onDelete={onDelete} />}
          scrollEnabled={false}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.cardBackground }]}>
      <DraggableFlatList
        data={todos}
        onDragEnd={({ data }) => onReorder(data)}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        scrollEnabled={false}
        activationDistance={10}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 24,
    borderRadius: 5,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  dragging: {
    opacity: 0.8,
  },
});

