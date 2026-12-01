import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING, STATUS_CONFIG } from '../styles/theme';

export default function SummaryCards({ tarefas }) {
  const total = tarefas.length;
  const pendentes = tarefas.filter((t) => t.status === 'pendente').length;
  const emAndamento = tarefas.filter((t) => t.status === 'em_andamento').length;
  const concluidas = tarefas.filter((t) => t.status === 'concluida').length;

  const itens = [
    {
      chave: 'total',
      titulo: 'Total',
      valor: total,
      cor: COLORS.primary,
      fundo: COLORS.primaryLight,
    },
    {
      chave: 'pendente',
      titulo: 'Pendentes',
      valor: pendentes,
      cor: STATUS_CONFIG.pendente.color,
      fundo: STATUS_CONFIG.pendente.bg,
    },
    {
      chave: 'em_andamento',
      titulo: 'Em andamento',
      valor: emAndamento,
      cor: STATUS_CONFIG.em_andamento.color,
      fundo: STATUS_CONFIG.em_andamento.bg,
    },
    {
      chave: 'concluida',
      titulo: 'Concluídas',
      valor: concluidas,
      cor: STATUS_CONFIG.concluida.color,
      fundo: STATUS_CONFIG.concluida.bg,
    },
  ];

  return (
    <View style={styles.grid}>
      {itens.map((item) => (
        <View key={item.chave} style={styles.card}>
          <View style={[styles.dot, { backgroundColor: item.cor }]} />
          <Text style={styles.valor}>{item.valor}</Text>
          <Text style={styles.titulo} numberOfLines={1}>
            {item.titulo}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  card: {
    width: '48.5%',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: RADIUS.full,
    marginBottom: SPACING.xs,
  },
  valor: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  titulo: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
    marginTop: 2,
  },
});
