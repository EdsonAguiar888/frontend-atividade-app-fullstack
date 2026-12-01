import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../styles/theme';

export default function EmptyState({ filtroAtivo }) {
  const filtrando = filtroAtivo && filtroAtivo !== 'todos';

  return (
    <View style={styles.container}>
      <View style={styles.iconWrapper}>
        <Ionicons
          name={filtrando ? 'filter-outline' : 'clipboard-outline'}
          size={36}
          color={COLORS.primary}
        />
      </View>
      <Text style={styles.titulo}>
        {filtrando
          ? 'Nenhuma tarefa neste status'
          : 'Nenhuma tarefa cadastrada'}
      </Text>
      <Text style={styles.subtitulo}>
        {filtrando
          ? 'Altere o filtro acima ou cadastre uma nova tarefa usando o botão +.'
          : 'Toque no botão + no canto inferior direito para cadastrar sua primeira tarefa.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xxl,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  iconWrapper: {
    width: 68,
    height: 68,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  titulo: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  subtitulo: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});
