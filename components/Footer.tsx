import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { Filter } from '../types';

interface FooterProps {
  activeCount: number;
  currentFilter: Filter;
  onFilterChange: (filter: Filter) => void;
  onClearCompleted: () => void;
  hasCompleted: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  activeCount,
  currentFilter,
  onFilterChange,
  onClearCompleted,
  hasCompleted,
}) => {
  const { theme } = useTheme();

  const filters: Filter[] = ['all', 'active', 'completed'];

  return (
    <View style={[styles.container, { backgroundColor: theme.cardBackground, borderTopColor: theme.border }]}>
      <Text style={[styles.count, { color: theme.textSecondary }]}>
        {activeCount} item{activeCount !== 1 ? 's' : ''} left
      </Text>
      <View style={styles.filters}>
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter}
            onPress={() => onFilterChange(filter)}
            style={styles.filterButton}
          >
            <Text
              style={[
                styles.filterText,
                {
                  color:
                    currentFilter === filter
                      ? theme.filterActive
                      : theme.textSecondary,
                  fontWeight: currentFilter === filter ? '700' : '400',
                },
              ]}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {hasCompleted && (
        <TouchableOpacity onPress={onClearCompleted}>
          <Text style={[styles.clearText, { color: theme.textSecondary }]}>Clear Completed</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    marginHorizontal: 24,
    borderTopWidth: 1,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
  },
  count: {
    fontSize: 14,
  },
  filters: {
    flexDirection: 'row',
  },
  filterButton: {
    paddingHorizontal: 8,
    marginHorizontal: 4,
  },
  filterText: {
    fontSize: 14,
  },
  clearText: {
    fontSize: 14,
  },
});

