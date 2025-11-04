import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.cardBackground, borderBottomColor: theme.border }]}>
      <TouchableOpacity
        onPress={() => onToggle(todo.id)}
        style={styles.checkboxContainer}
        activeOpacity={0.7}
      >
        {todo.completed ? (
          <LinearGradient
            colors={['#57DDFF', '#C058F3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.checkboxChecked}
          >
            <Ionicons name="checkmark" size={14} color="#FFFFFF" />
          </LinearGradient>
        ) : (
          <View style={[styles.checkbox, { borderColor: theme.checkboxBorder }]} />
        )}
      </TouchableOpacity>
      <Text
        style={[
          styles.text,
          { color: todo.completed ? theme.textCompleted : theme.text },
          todo.completed && styles.completedText,
        ]}
      >
        {todo.text}
      </Text>
      <TouchableOpacity
        onPress={() => onDelete(todo.id)}
        style={styles.deleteButton}
        activeOpacity={0.7}
      >
        <Ionicons name="close" size={20} color={theme.textSecondary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
  },
  checkboxContainer: {
    marginRight: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  checkboxChecked: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  text: {
    flex: 1,
    fontSize: 18,
    paddingRight: 12,
  },
  completedText: {
    textDecorationLine: 'line-through',
  },
  deleteButton: {
    padding: 4,
    marginLeft: 8,
  },
});

