import api from './api';

export function extrairMensagemErro(error) {
  if (error?.response?.data?.erro) {
    return error.response.data.erro;
  }

  if (error?.code === 'ECONNABORTED') {
    return 'A requisição demorou demais para responder. Verifique se a API está em execução.';
  }

  if (error?.message === 'Network Error' || !error?.response) {
    return 'Não foi possível conectar ao servidor. Verifique a variável EXPO_PUBLIC_API_URL e se o backend está ativo.';
  }

  return 'Ocorreu um erro inesperado ao comunicar com o servidor.';
}

export async function listarTarefas(filtros = {}) {
  const params = {};
  if (filtros.status && filtros.status !== 'todos') {
    params.status = filtros.status;
  }
  if (filtros.prioridade) {
    params.prioridade = filtros.prioridade;
  }

  const response = await api.get('/tarefas', { params });
  return response.data;
}

export async function buscarTarefaPorId(id) {
  const response = await api.get(`/tarefas/${id}`);
  return response.data;
}

export async function criarTarefa(dados) {
  const response = await api.post('/tarefas', dados);
  return response.data;
}

export async function atualizarTarefa(id, dados) {
  const response = await api.put(`/tarefas/${id}`, dados);
  return response.data;
}

export async function excluirTarefa(id) {
  const response = await api.delete(`/tarefas/${id}`);
  return response.data;
}
