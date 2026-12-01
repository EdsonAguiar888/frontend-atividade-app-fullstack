import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { FILTROS_STATUS } from '../services/tarefaHelpers';
import { COLORS, RADIUS, SPACING } from '../styles/theme';

export default function StatusFilter({ filtroAtivo, aoSelecionar }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {FILTROS_STATUS.map((filtro) => {
        const ativo = filtroAtivo === filtro.valor;
        return (
          <Pressable
            key={filtro.valor}
            onPress={() => aoSelecionar(filtro.valor)}
            style={({ pressed }) => [
              styles.chip,
              ativo && styles.chipAtivo,
              pressed && styles.chipPressionado,
            ]}
          >
            <Text style={[styles.chipTexto, ativo && styles.chipTextoAtivo]}>
              {filtro.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.xs,
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  chip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    minHeight: 38,
    justifyContent: 'center',
  },
  chipAtivo: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipPressionado: {
    opacity: 0.82,
  },
  chipTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  chipTextoAtivo: {
    color: COLORS.white,
  },
});
