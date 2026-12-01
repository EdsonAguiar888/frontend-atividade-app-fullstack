import { Alert, Platform } from 'react-native';

export const OPCOES_PRIORIDADE = ['baixa', 'media', 'alta'];
export const OPCOES_STATUS = ['pendente', 'em_andamento', 'concluida'];

export const FILTROS_STATUS = [
  { valor: 'todos', label: 'Todas' },
  { valor: 'pendente', label: 'Pendente' },
  { valor: 'em_andamento', label: 'Em andamento' },
  { valor: 'concluida', label: 'Concluída' },
];

/**
 * Aplica máscara DD/MM/AAAA enquanto o usuário digita o prazo.
 */
export function aplicarMascaraData(valor) {
  const digitos = String(valor || '').replace(/\D/g, '').slice(0, 8);
  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 4) return `${digitos.slice(0, 2)}/${digitos.slice(2)}`;
  return `${digitos.slice(0, 2)}/${digitos.slice(2, 4)}/${digitos.slice(4)}`;
}

/**
 * Converte data ISO do backend para formato brasileiro DD/MM/AAAA.
 */
export function formatarDataParaExibicao(isoString) {
  if (!isoString) return '';
  const data = new Date(isoString);
  if (Number.isNaN(data.getTime())) return '';

  const dia = String(data.getUTCDate()).padStart(2, '0');
  const mes = String(data.getUTCMonth() + 1).padStart(2, '0');
  const ano = data.getUTCFullYear();
  return `${dia}/${mes}/${ano}`;
}

/**
 * Converte DD/MM/AAAA para ISO string UTC (meio-dia UTC para evitar deslocamento de fuso).
 * Retorna { valido: true, iso: string | null } ou { valido: false, erro: string }.
 */
export function converterDataBrasileiraParaISO(texto) {
  const limpo = String(texto || '').trim();
  if (!limpo) {
    return { valido: true, iso: null };
  }

  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(limpo);
  if (!match) {
    return {
      valido: false,
      erro: 'Informe o prazo no formato DD/MM/AAAA (ex: 25/12/2026).',
    };
  }

  const dia = Number(match[1]);
  const mes = Number(match[2]);
  const ano = Number(match[3]);

  if (mes < 1 || mes > 12 || dia < 1 || dia > 31 || ano < 1900 || ano > 2100) {
    return { valido: false, erro: 'A data de prazo informada é inválida.' };
  }

  const data = new Date(Date.UTC(ano, mes - 1, dia, 12, 0, 0));
  if (
    data.getUTCFullYear() !== ano ||
    data.getUTCMonth() !== mes - 1 ||
    data.getUTCDate() !== dia
  ) {
    return { valido: false, erro: 'A data de prazo informada não existe no calendário.' };
  }

  return { valido: true, iso: data.toISOString() };
}

/**
 * Verifica se o prazo já passou (comparando apenas dia/mês/ano locais).
 */
export function verificarPrazoAtrasado(isoString, status) {
  if (!isoString || status === 'concluida') return false;
  const prazo = new Date(isoString);
  if (Number.isNaN(prazo.getTime())) return false;

  const hoje = new Date();
  const hojeInicio = Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  const prazoInicio = Date.UTC(
    prazo.getUTCFullYear(),
    prazo.getUTCMonth(),
    prazo.getUTCDate()
  );

  return prazoInicio < hojeInicio;
}

/**
 * Retorna o próximo status no ciclo rápido da tarefa.
 */
export function proximoStatus(statusAtual) {
  const indice = OPCOES_STATUS.indexOf(statusAtual);
  if (indice === -1) return 'pendente';
  return OPCOES_STATUS[(indice + 1) % OPCOES_STATUS.length];
}

/**
 * Exibe diálogo de confirmação compatível com mobile nativo e Expo Web.
 */
export function confirmarAcao(titulo, mensagem, aoConfirmar) {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.confirm(`${titulo}\n\n${mensagem}`)) {
      aoConfirmar();
    }
    return;
  }

  Alert.alert(titulo, mensagem, [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Excluir', style: 'destructive', onPress: aoConfirmar },
  ]);
}
