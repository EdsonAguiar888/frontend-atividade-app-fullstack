import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  aplicarMascaraData,
  converterDataBrasileiraParaISO,
  formatarDataParaExibicao,
  OPCOES_PRIORIDADE,
  OPCOES_STATUS,
} from '../services/tarefaHelpers';
import {
  COLORS,
  PRIORIDADE_CONFIG,
  RADIUS,
  SPACING,
  STATUS_CONFIG,
} from '../styles/theme';
import ErrorBanner from './ErrorBanner';

export default function TaskForm({
  tarefaInicial,
  textoBotao,
  enviando,
  erroServidor,
  aoEnviar,
  aoExcluir,
}) {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [prazoTexto, setPrazoTexto] = useState('');
  const [prioridade, setPrioridade] = useState('media');
  const [status, setStatus] = useState('pendente');
  const [erroValidacao, setErroValidacao] = useState('');

  useEffect(() => {
    if (tarefaInicial) {
      setTitulo(tarefaInicial.titulo || '');
      setDescricao(tarefaInicial.descricao || '');
      setPrazoTexto(formatarDataParaExibicao(tarefaInicial.prazo));
      setPrioridade(tarefaInicial.prioridade || 'media');
      setStatus(tarefaInicial.status || 'pendente');
    }
  }, [tarefaInicial]);

  function handleSubmit() {
    setErroValidacao('');

    if (!titulo.trim()) {
      setErroValidacao('Informe o título da tarefa.');
      return;
    }

    const conversaoPrazo = converterDataBrasileiraParaISO(prazoTexto);
    if (!conversaoPrazo.valido) {
      setErroValidacao(conversaoPrazo.erro);
      return;
    }

    aoEnviar({
      titulo: titulo.trim(),
      descricao: descricao.trim(),
      prazo: conversaoPrazo.iso,
      prioridade,
      status,
    });
  }

  const mensagemErro = erroValidacao || erroServidor;

  return (
    <View style={styles.form}>
      <ErrorBanner mensagem={mensagemErro} />

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Título *</Text>
        <TextInput
          style={styles.input}
          value={titulo}
          onChangeText={(texto) => {
            setTitulo(texto);
            if (erroValidacao) setErroValidacao('');
          }}
          placeholder="Ex: Entregar atividade de React Native"
          placeholderTextColor={COLORS.textMuted}
          maxLength={150}
          editable={!enviando}
        />
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={descricao}
          onChangeText={setDescricao}
          placeholder="Adicione observações ou detalhes da tarefa..."
          placeholderTextColor={COLORS.textMuted}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          maxLength={1000}
          editable={!enviando}
        />
      </View>

      <View style={styles.fieldGroup}>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Prazo (DD/MM/AAAA)</Text>
          {prazoTexto ? (
            <Pressable
              onPress={() => setPrazoTexto('')}
              disabled={enviando}
            >
              <Text style={styles.clearText}>Limpar</Text>
            </Pressable>
          ) : null}
        </View>
        <TextInput
          style={styles.input}
          value={prazoTexto}
          onChangeText={(texto) => {
            setPrazoTexto(aplicarMascaraData(texto));
            if (erroValidacao) setErroValidacao('');
          }}
          placeholder="Ex: 25/12/2026"
          placeholderTextColor={COLORS.textMuted}
          keyboardType="numeric"
          maxLength={10}
          editable={!enviando}
        />
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Prioridade</Text>
        <View style={styles.optionsRow}>
          {OPCOES_PRIORIDADE.map((opcao) => {
            const config = PRIORIDADE_CONFIG[opcao];
            const selecionada = prioridade === opcao;
            return (
              <Pressable
                key={opcao}
                disabled={enviando}
                onPress={() => setPrioridade(opcao)}
                style={({ pressed }) => [
                  styles.optionChip,
                  selecionada && {
                    backgroundColor: config.bg,
                    borderColor: config.color,
                  },
                  pressed && styles.pressed,
                ]}
              >
                <Text
                  style={[
                    styles.optionText,
                    selecionada && { color: config.color, fontWeight: '700' },
                  ]}
                >
                  {config.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Status</Text>
        <View style={styles.optionsRow}>
          {OPCOES_STATUS.map((opcao) => {
            const config = STATUS_CONFIG[opcao];
            const selecionado = status === opcao;
            return (
              <Pressable
                key={opcao}
                disabled={enviando}
                onPress={() => setStatus(opcao)}
                style={({ pressed }) => [
                  styles.optionChip,
                  selecionado && {
                    backgroundColor: config.bg,
                    borderColor: config.color,
                  },
                  pressed && styles.pressed,
                ]}
              >
                <Text
                  style={[
                    styles.optionText,
                    selecionado && { color: config.color, fontWeight: '700' },
                  ]}
                >
                  {config.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <Pressable
        onPress={handleSubmit}
        disabled={enviando}
        style={({ pressed }) => [
          styles.submitButton,
          enviando && styles.submitButtonDisabled,
          pressed && styles.pressed,
        ]}
      >
        {enviando ? (
          <ActivityIndicator color={COLORS.white} />
        ) : (
          <Text style={styles.submitButtonText}>{textoBotao}</Text>
        )}
      </Pressable>

      {aoExcluir ? (
        <Pressable
          onPress={aoExcluir}
          disabled={enviando}
          style={({ pressed }) => [
            styles.deleteButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.deleteButtonText}>Excluir Tarefa</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: SPACING.md,
  },
  fieldGroup: {
    gap: SPACING.xs,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  clearText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  textArea: {
    minHeight: 100,
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  optionChip: {
    flexGrow: 1,
    minWidth: '28%',
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  optionText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md + 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.sm,
    minHeight: 50,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  deleteButton: {
    backgroundColor: COLORS.dangerLight,
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  deleteButtonText: {
    color: COLORS.danger,
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.82,
  },
});
