import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  formatarDataParaExibicao,
  verificarPrazoAtrasado,
} from '../services/tarefaHelpers';
import { globalStyles } from '../styles/globalStyles';
import {
  COLORS,
  PRIORIDADE_CONFIG,
  RADIUS,
  SPACING,
  STATUS_CONFIG,
} from '../styles/theme';

export default function TaskCard({
  tarefa,
  atualizando,
  aoAlternarStatus,
  aoEditar,
  aoExcluir,
}) {
  const prioridadeInfo =
    PRIORIDADE_CONFIG[tarefa.prioridade] || PRIORIDADE_CONFIG.media;
  const statusInfo = STATUS_CONFIG[tarefa.status] || STATUS_CONFIG.pendente;
  const prazoFormatado = formatarDataParaExibicao(tarefa.prazo);
  const atrasada = verificarPrazoAtrasado(tarefa.prazo, tarefa.status);
  const concluida = tarefa.status === 'concluida';

  return (
    <Pressable
      onPress={() => aoEditar(tarefa)}
      style={({ pressed }) => [
        globalStyles.card,
        styles.card,
        pressed && styles.cardPressionado,
      ]}
    >
      <View style={styles.topRow}>
        <View
          style={[
            styles.badge,
            {
              backgroundColor: prioridadeInfo.bg,
              borderColor: prioridadeInfo.border,
            },
          ]}
        >
          <Text style={[styles.badgeText, { color: prioridadeInfo.color }]}>
            Prioridade {prioridadeInfo.label}
          </Text>
        </View>

        {prazoFormatado ? (
          <View
            style={[
              styles.prazoBadge,
              atrasada && styles.prazoBadgeAtrasado,
            ]}
          >
            <Ionicons
              name="calendar-outline"
              size={13}
              color={atrasada ? COLORS.danger : COLORS.textSecondary}
            />
            <Text
              style={[
                styles.prazoText,
                atrasada && styles.prazoTextAtrasado,
              ]}
            >
              {atrasada ? `Atrasada · ${prazoFormatado}` : prazoFormatado}
            </Text>
          </View>
        ) : null}
      </View>

      <Text
        style={[styles.titulo, concluida && styles.tituloConcluido]}
        numberOfLines={2}
      >
        {tarefa.titulo}
      </Text>

      {tarefa.descricao ? (
        <Text style={styles.descricao} numberOfLines={2}>
          {tarefa.descricao}
        </Text>
      ) : null}

      <View style={styles.divider} />

      <View style={styles.footer}>
        <Pressable
          onPress={() => aoAlternarStatus(tarefa)}
          disabled={atualizando}
          style={({ pressed }) => [
            styles.statusButton,
            {
              backgroundColor: statusInfo.bg,
              borderColor: statusInfo.border,
            },
            pressed && styles.buttonPressed,
          ]}
        >
          {atualizando ? (
            <ActivityIndicator size="small" color={statusInfo.color} />
          ) : (
            <Ionicons
              name={
                concluida
                  ? 'checkmark-circle'
                  : tarefa.status === 'em_andamento'
                  ? 'time'
                  : 'ellipse-outline'
              }
              size={15}
              color={statusInfo.color}
            />
          )}
          <Text style={[styles.statusText, { color: statusInfo.color }]}>
            {statusInfo.label}
          </Text>
        </Pressable>

        <View style={styles.actions}>
          <Pressable
            onPress={() => aoEditar(tarefa)}
            accessibilityLabel="Editar tarefa"
            style={({ pressed }) => [
              styles.iconButton,
              styles.editButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Ionicons name="create-outline" size={17} color={COLORS.primary} />
          </Pressable>

          <Pressable
            onPress={() => aoExcluir(tarefa)}
            accessibilityLabel="Excluir tarefa"
            style={({ pressed }) => [
              styles.iconButton,
              styles.deleteButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Ionicons name="trash-outline" size={17} color={COLORS.danger} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: SPACING.md,
  },
  cardPressionado: {
    opacity: 0.96,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  prazoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surfaceMuted,
  },
  prazoBadgeAtrasado: {
    backgroundColor: COLORS.dangerLight,
  },
  prazoText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  prazoTextAtrasado: {
    color: COLORS.danger,
  },
  titulo: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  tituloConcluido: {
    textDecorationLine: 'line-through',
    color: COLORS.textMuted,
  },
  descricao: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.xs,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  statusButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: SPACING.md,
    paddingVertical: 7,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    minHeight: 34,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editButton: {
    backgroundColor: COLORS.primaryLight,
  },
  deleteButton: {
    backgroundColor: COLORS.dangerLight,
  },
  buttonPressed: {
    opacity: 0.75,
  },
});
