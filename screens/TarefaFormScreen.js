import React, { useLayoutEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TaskForm from '../components/TaskForm';
import { confirmarAcao } from '../services/tarefaHelpers';
import {
  atualizarTarefa,
  criarTarefa,
  excluirTarefa,
  extrairMensagemErro,
} from '../services/tarefaService';
import { globalStyles } from '../styles/globalStyles';
import { SPACING } from '../styles/theme';

export default function TarefaFormScreen({ navigation, route }) {
  const tarefaParaEditar = route.params?.tarefa || null;
  const emEdicao = Boolean(tarefaParaEditar?._id);

  const [enviando, setEnviando] = useState(false);
  const [erroServidor, setErroServidor] = useState('');

  useLayoutEffect(() => {
    navigation.setOptions({
      title: emEdicao ? 'Editar Tarefa' : 'Nova Tarefa',
    });
  }, [navigation, emEdicao]);

  async function handleSalvar(dados) {
    setEnviando(true);
    setErroServidor('');

    try {
      if (emEdicao) {
        await atualizarTarefa(tarefaParaEditar._id, dados);
      } else {
        await criarTarefa(dados);
      }
      navigation.goBack();
    } catch (error) {
      setErroServidor(extrairMensagemErro(error));
    } finally {
      setEnviando(false);
    }
  }

  function handleExcluir() {
    if (!emEdicao) return;

    confirmarAcao(
      'Excluir tarefa',
      `Deseja realmente excluir "${tarefaParaEditar.titulo}"?`,
      async () => {
        setEnviando(true);
        setErroServidor('');
        try {
          await excluirTarefa(tarefaParaEditar._id);
          navigation.goBack();
        } catch (error) {
          setErroServidor(extrairMensagemErro(error));
          setEnviando(false);
        }
      }
    );
  }

  return (
    <SafeAreaView
      style={globalStyles.safeArea}
      edges={['left', 'right', 'bottom']}
    >
      <KeyboardAvoidingView
        style={globalStyles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TaskForm
            tarefaInicial={tarefaParaEditar}
            textoBotao={emEdicao ? 'Salvar Alterações' : 'Cadastrar Tarefa'}
            enviando={enviando}
            erroServidor={erroServidor}
            aoEnviar={handleSalvar}
            aoExcluir={emEdicao ? handleExcluir : undefined}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
});
