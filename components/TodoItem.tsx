import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onUpdate }) => {
  const { theme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  useEffect(() => {
    if (!isEditing) {
      setEditText(todo.text);
    }
  }, [todo.text, isEditing]);

  const handleTextPress = () => {
    if (!todo.completed) {
      setIsEditing(true);
      setEditText(todo.text);
    }
  };

  const handleSave = () => {
    const trimmedText = editText.trim();
    if (trimmedText && trimmedText !== todo.text) {
      onUpdate(todo.id, trimmedText);
    } else if (!trimmedText) {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };

  const handleBlur = () => {
    handleSave();
  };

  const handleKeyPress = (e: any) => {
    if (Platform.OS === 'web' && e.nativeEvent.key === 'Enter') {
      handleSave();
    }
  };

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
      {isEditing ? (
        <TextInput
          style={[
            styles.textInput,
            { 
              color: theme.text, 
              backgroundColor: theme.inputBackground,
              borderColor: theme.filterActive,
            },
          ]}
          value={editText}
          onChangeText={setEditText}
          onBlur={handleBlur}
          onSubmitEditing={handleSave}
          onKeyPress={handleKeyPress}
          autoFocus
          selectTextOnFocus
        />
      ) : (
        <TouchableOpacity
          onPress={handleTextPress}
          style={styles.textContainer}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.text,
              { color: todo.completed ? theme.textCompleted : theme.text },
              todo.completed && styles.completedText,
            ]}
          >
            {todo.text}
          </Text>
        </TouchableOpacity>
      )}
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
  textContainer: {
    flex: 1,
  },
  text: {
    flex: 1,
    fontSize: 18,
    paddingRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 18,
    paddingRight: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    borderWidth: 1,
  },
  completedText: {
    textDecorationLine: 'line-through',
  },
  deleteButton: {
    padding: 4,
    marginLeft: 8,
  },
});

