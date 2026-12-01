import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles } from '../styles/globalStyles';
import { COLORS, RADIUS, SPACING } from '../styles/theme';

export default function ErrorBanner({ mensagem, aoTentarNovamente }) {
  if (!mensagem) return null;

  return (
    <View style={globalStyles.errorBanner}>
      <Ionicons name="alert-circle-outline" size={20} color={COLORS.danger} />
      <Text style={globalStyles.errorBannerText}>{mensagem}</Text>
      {aoTentarNovamente ? (
        <Pressable
          onPress={aoTentarNovamente}
          style={({ pressed }) => [
            styles.retryButton,
            pressed && styles.retryPressed,
          ]}
        >
          <Text style={styles.retryText}>Tentar</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  retryButton: {
    backgroundColor: COLORS.danger,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADIUS.sm,
  },
  retryPressed: {
    opacity: 0.8,
  },
  retryText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
});
