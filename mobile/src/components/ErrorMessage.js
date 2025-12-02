import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../utils/theme';

export default function ErrorMessage({ message, onDismiss, context }) {
  if (!message) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        {context ? <Text style={styles.context}>{context}</Text> : null}
        <Text style={styles.message}>{message}</Text>
      </View>
      {onDismiss ? (
        <TouchableOpacity onPress={onDismiss}>
          <Text style={styles.dismiss}>Dismiss</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.dangerBackground,
    borderColor: colors.dangerBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    marginRight: spacing.sm,
  },
  context: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.dangerText,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  message: {
    color: colors.dangerText,
    fontSize: 14,
  },
  dismiss: {
    color: colors.danger,
    fontWeight: '600',
  },
});

