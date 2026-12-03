# Gerenciador de Tarefas — Frontend (Mobile Expo)

Aplicativo mobile desenvolvido com **React Native**, **Expo** e **JavaScript** para o projeto acadêmico **Gerenciador de Tarefas**. Consome a API REST do backend via **Axios** para listar, cadastrar, editar, atualizar status e excluir tarefas persistidas no MongoDB.

---

## Dados do Projeto

- **Nome do aplicativo:** Gerenciador de Tarefas (`slug: gerenciador-tarefas`)
- **Versão:** `1.0.0`
- **Linguagem:** JavaScript (sem TypeScript)
- **Tecnologias e dependências principais:**
  - **Expo** (`~58.1.0`) e **expo-status-bar** (`~58.0.5`)
  - **React** (`19.3.0`) e **React Native** (`0.88.1`)
  - **React Navigation** (`@react-navigation/native ^7.5.2`, `@react-navigation/native-stack ^7.21.1`)
  - **Axios** (`^1.21.1`)
  - **@expo/vector-icons** (`^15.0.2`), **react-native-safe-area-context** (`~5.11.1`) e **react-native-screens** (`~4.30.1`)

---

## Estrutura do Frontend

```text
frontend-atividade-app-fullstack/
├── assets/                     # Ícones e imagens do aplicativo Expo
├── components/
│   ├── EmptyState.js           # Estado exibido quando não há tarefas na lista/filtro
│   ├── ErrorBanner.js          # Banner de erro com botão para tentar novamente
│   ├── StatusFilter.js         # Chips horizontais de filtro por status
│   ├── SummaryCards.js         # Cards de resumo (Total, Pendentes, Em andamento, Concluídas)
│   ├── TaskCard.js             # Card da tarefa com prioridade, prazo, status e ações
│   └── TaskForm.js             # Formulário reutilizável para cadastro e edição
├── screens/
│   ├── HomeScreen.js           # Tela principal com resumo, filtros, FlatList e botão +
│   └── TarefaFormScreen.js     # Tela de cadastro e edição de tarefas
├── services/
│   ├── api.js                  # Instância Axios configurada com EXPO_PUBLIC_API_URL
│   ├── tarefaHelpers.js        # Máscara/validação de data DD/MM/AAAA e helpers de UI
│   └── tarefaService.js        # Chamadas REST para /api/tarefas e tratamento de erros
├── styles/
│   ├── globalStyles.js         # Estilos globais compartilhados
│   └── theme.js                # Paleta de cores, espaçamentos e estilos de prioridade/status
├── .env.example                # Modelo da variável EXPO_PUBLIC_API_URL
├── .gitignore                  # Ignora node_modules/, .env, .expo/ e pastas nativas
├── App.js                      # Configuração da navegação em pilha (Stack Navigator)
├── app.json                    # Configurações do Expo (nome, slug, orientação e ícones)
├── index.js                    # Ponto de entrada do app Expo
└── package.json                # Dependências e scripts npm
```

### Funcionalidades da Interface
- **Tela inicial (`HomeScreen`):** resumo quantitativo por status, filtros (`Todas`, `Pendente`, `Em andamento`, `Concluída`), listagem com `FlatList` e pull-to-refresh, indicadores de carregamento/erro/lista vazia e botão flutuante (`+`) para criar novas tarefas.
- **Alteração rápida de status:** toque diretamente no selo de status do card para avançar entre `Pendente`, `Em andamento` e `Concluída`.
- **Cadastro e edição (`TarefaFormScreen`):** reutiliza `TaskForm` com campos para título (obrigatório), descrição, prazo (`DD/MM/AAAA`), prioridade (`Baixa`, `Média`, `Alta`) e status.
- **Exclusão com confirmação:** diálogo de confirmação antes de remover a tarefa, atualizando a lista automaticamente.

---

## Conexão com a API do Backend

A comunicação HTTP é centralizada em [`services/api.js`](services/api.js) e [`services/tarefaService.js`](services/tarefaService.js):

1. `api.js` lê a variável de ambiente `process.env.EXPO_PUBLIC_API_URL` (com fallback para `http://localhost:3000`) e normaliza a URL base para apontar para `/api`.
2. `tarefaService.js` realiza as requisições `GET /tarefas`, `GET /tarefas/:id`, `POST /tarefas`, `PUT /tarefas/:id` e `DELETE /tarefas/:id` com timeout de 10 segundos e mensagens amigáveis em português em caso de falha de rede ou validação.

### Configuração do `.env`

Crie o arquivo `.env` na raiz do frontend a partir do `.env.example`:

```powershell
Copy-Item .env.example .env
```

Edite o `.env` informando a URL do backend:

```env
EXPO_PUBLIC_API_URL=http://<SEU_IP_LOCAL>:3000
```

> **Qual endereço usar?**
> - **Celular físico (Expo Go):** use o IPv4 da máquina onde o backend está rodando (ex.: `http://192.168.0.127:3000`). Celular e computador devem estar na mesma rede Wi-Fi.
>   - Para descobrir no Windows: execute `ipconfig` no terminal e veja o **Endereço IPv4** do Wi-Fi.
>   - Caso o app não alcance a API, libere a porta TCP `3000` no Firewall do Windows.
> - **Emulador Android:** `http://10.0.2.2:3000`.
> - **Simulador iOS / navegador local:** `http://localhost:3000`.

---

## Como Rodar o Projeto

### Pré-requisito
Certifique-se de que o **backend** (`backend-atividade-app-fullstack`) esteja em execução e conectado ao MongoDB.

### 1. Instalar as dependências
```bash
npm install
```

### 2. Configurar o `.env`
Defina `EXPO_PUBLIC_API_URL` no arquivo `.env` conforme as instruções acima.

### 3. Iniciar o Expo
```bash
npm start
```
*(Sempre que alterar o arquivo `.env`, reinicie o Metro limpando o cache com `npx expo start -c`.)*

### 4. Abrir o aplicativo
- **No celular:** abra o app **Expo Go** e escaneie o QR Code exibido no terminal (no iPhone, use a câmera padrão).
- **No emulador Android:** execute `npm run android` (ou pressione `a` no terminal do Expo).
- **No simulador iOS (macOS):** execute `npm run ios`.
