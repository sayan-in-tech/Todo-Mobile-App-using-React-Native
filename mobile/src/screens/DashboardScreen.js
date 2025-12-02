import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import api from '../services/api';
import TodoItem from '../components/TodoItem';
import TodoForm from '../components/TodoForm';
import ErrorMessage from '../components/ErrorMessage';
import { createErrorReport, logError } from '../utils/errorHandler';
import { colors, spacing, radius, shadow } from '../utils/theme';

export default function DashboardScreen() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await api.get('/api/todos');
      setTodos(response.data);
      setErrorMessage(null);
    } catch (error) {
      const report = createErrorReport(error, 'Dashboard.fetchTodos', 'Failed to load todos');
      logError(report);
      setErrorMessage(report.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchTodos();
  }, []);

  const handleCreateTodo = async (todoData) => {
    try {
      const response = await api.post('/api/todos', todoData);
      setTodos((prev) => [response.data, ...prev]);
      setErrorMessage(null);
    } catch (error) {
      const report = createErrorReport(error, 'Dashboard.createTodo', 'Failed to create todo');
      logError(report);
      setErrorMessage(report.message);
    }
  };

  const handleToggleTodo = async (todoId) => {
    try {
      const response = await api.patch(`/api/todos/${todoId}/toggle`);
      setTodos((prev) =>
        prev.map((todo) => (todo.id === todoId ? response.data : todo))
      );
      setErrorMessage(null);
    } catch (error) {
      const report = createErrorReport(error, 'Dashboard.toggleTodo', 'Failed to update todo');
      logError(report);
      setErrorMessage(report.message);
    }
  };

  const handleDeleteTodo = async (todoId) => {
    // Direct delete without Alert to ensure it works reliably on all platforms
    try {
      await api.delete(`/api/todos/${todoId}`);
      setTodos((prev) => prev.filter((todo) => todo.id !== todoId));
      setErrorMessage(null);
    } catch (error) {
      const report = createErrorReport(error, 'Dashboard.deleteTodo', 'Failed to delete todo');
      logError(report);
      setErrorMessage(report.message);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {errorMessage ? (
        <View style={styles.errorWrapper}>
          <ErrorMessage
            message={errorMessage}
            context="Dashboard"
            onDismiss={() => setErrorMessage(null)}
          />
        </View>
      ) : null}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.headerTitle}>My Todos</Text>
          <Text style={styles.headerSubtitle}>Stay on top of your day</Text>
        </View>
        <View style={styles.counterPill}>
          <Text style={styles.counterText}>{todos.length}</Text>
        </View>
      </View>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TodoItem
            todo={item}
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No todos yet</Text>
            <Text style={styles.emptySubtext}>Tap the + button to create one</Text>
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => setFormVisible(true)}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <TodoForm
        visible={formVisible}
        onClose={() => setFormVisible(false)}
        onSubmit={handleCreateTodo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  errorWrapper: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerRow: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  counterPill: {
    minWidth: 32,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterText: {
    color: colors.surface,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.textMuted,
  },
  fab: {
    position: 'absolute',
    right: spacing.xl,
    bottom: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadow.card,
  },
  fabText: {
    color: colors.surface,
    fontSize: 32,
    fontWeight: '300',
    lineHeight: 32,
  },
});


