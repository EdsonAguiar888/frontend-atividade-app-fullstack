import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import EmptyState from '../components/EmptyState';
import ErrorBanner from '../components/ErrorBanner';
import StatusFilter from '../components/StatusFilter';
import SummaryCards from '../components/SummaryCards';
import TaskCard from '../components/TaskCard';
import { confirmarAcao, proximoStatus } from '../services/tarefaHelpers';
import {
  atualizarTarefa,
  excluirTarefa,
  extrairMensagemErro,
  listarTarefas,
} from '../services/tarefaService';
import { globalStyles } from '../styles/globalStyles';
import { COLORS, RADIUS, SPACING } from '../styles/theme';

export default function HomeScreen({ navigation }) {
  const [tarefas, setTarefas] = useState([]);
  const [filtroStatus, setFiltroStatus] = useState('todos');
  const [carregando, setCarregando] = useState(true);
  const [atualizandoLista, setAtualizandoLista] = useState(false);
  const [atualizandoId, setAtualizandoId] = useState(null);
  const [erro, setErro] = useState('');
  const jaCarregouRef = useRef(false);

  const carregarTarefas = useCallback(async ({ silencioso = false } = {}) => {
    if (!silencioso) {
      setCarregando(true);
    }
    setErro('');

    try {
      const dados = await listarTarefas();
      setTarefas(Array.isArray(dados) ? dados : []);
      jaCarregouRef.current = true;
    } catch (error) {
      setErro(extrairMensagemErro(error));
    } finally {
      setCarregando(false);
      setAtualizandoLista(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregarTarefas({ silencioso: jaCarregouRef.current });
    }, [carregarTarefas])
  );

  const tarefasFiltradas = useMemo(() => {
    if (filtroStatus === 'todos') {
      return tarefas;
    }
    return tarefas.filter((item) => item.status === filtroStatus);
  }, [tarefas, filtroStatus]);

  function handleRefresh() {
    setAtualizandoLista(true);
    carregarTarefas({ silencioso: true });
  }

  async function handleAlternarStatus(tarefa) {
    const novoStatus = proximoStatus(tarefa.status);
    setAtualizandoId(tarefa._id);
    setErro('');

    try {
      const atualizada = await atualizarTarefa(tarefa._id, {
        status: novoStatus,
      });
      setTarefas((prev) =>
        prev.map((item) => (item._id === tarefa._id ? atualizada : item))
      );
    } catch (error) {
      setErro(extrairMensagemErro(error));
    } finally {
      setAtualizandoId(null);
    }
  }

  function handleEditar(tarefa) {
    navigation.navigate('TarefaForm', { tarefa });
  }

  function handleExcluir(tarefa) {
    confirmarAcao(
      'Excluir tarefa',
      `Deseja realmente excluir "${tarefa.titulo}"?`,
      async () => {
        setErro('');
        try {
          await excluirTarefa(tarefa._id);
          await carregarTarefas({ silencioso: true });
        } catch (error) {
          setErro(extrairMensagemErro(error));
        }
      }
    );
  }

  function renderHeader() {
    return (
      <View>
        <Text style={styles.subtitle}>
          Acompanhe suas atividades e toque no status para atualizar rapidamente.
        </Text>
        <SummaryCards tarefas={tarefas} />
        <StatusFilter
          filtroAtivo={filtroStatus}
          aoSelecionar={setFiltroStatus}
        />
        <ErrorBanner
          mensagem={erro}
          aoTentarNovamente={() => carregarTarefas()}
        />
      </View>
    );
  }

  function renderEmpty() {
    if (carregando && !atualizandoLista) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Carregando tarefas...</Text>
        </View>
      );
    }

    return <EmptyState filtroAtivo={filtroStatus} />;
  }

  return (
    <SafeAreaView
      style={globalStyles.safeArea}
      edges={['left', 'right', 'bottom']}
    >
      <View style={globalStyles.container}>
        <FlatList
          data={tarefasFiltradas}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <TaskCard
              tarefa={item}
              atualizando={atualizandoId === item._id}
              aoAlternarStatus={handleAlternarStatus}
              aoEditar={handleEditar}
              aoExcluir={handleExcluir}
            />
          )}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={atualizandoLista}
              onRefresh={handleRefresh}
              colors={[COLORS.primary]}
              tintColor={COLORS.primary}
            />
          }
        />

        <Pressable
          onPress={() => navigation.navigate('TarefaForm')}
          accessibilityLabel="Adicionar nova tarefa"
          style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
        >
          <Ionicons name="add" size={28} color={COLORS.white} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  listContent: {
    padding: SPACING.lg,
    paddingBottom: 96,
    flexGrow: 1,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
    lineHeight: 20,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xxl * 2,
    gap: SPACING.md,
  },
  loadingText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    right: SPACING.xl,
    bottom: SPACING.xl,
    width: 58,
    height: 58,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  fabPressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9,
  },
});
