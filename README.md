# Multiple MCP Tools Agent Template 🤖

Este projeto é um template robusto para a criação de agentes de IA utilizando **LangGraph** e o protocolo **MCP (Model Context Protocol)**. Ele demonstra como orquestrar múltiplos servidores MCP e ferramentas personalizadas para resolver tarefas complexas, como análise de dados, manipulação de arquivos e operações em banco de dados.

## 📋 Resumo

O agente utiliza uma arquitetura baseada em grafos para processar perguntas do usuário. O fluxo consiste em:
1. **Intent Parser**: Um nó especializado que identifica a intenção do usuário e estrutura a resposta.
2. **Agent Node**: O núcleo do agente que decide quais ferramentas utilizar (via MCP ou nativas) para realizar a tarefa solicitada.

O projeto já vem configurado com integração ao **OpenRouter**, permitindo o uso de diversos LLMs de ponta, e expõe uma API via **Fastify**.

## 🛠️ Tecnologias e Stacks

- **Core**: [Node.js](https://nodejs.org/) (v24+) & [TypeScript](https://www.typescriptlang.org/)
- **Orquestração de IA**: [LangChain](https://www.langchain.com/) & [LangGraph](https://langchain-ai.github.io/langgraphjs/)
- **Protocolo de Ferramentas**: [MCP (Model Context Protocol)](https://modelcontextprotocol.io/)
- **LLM Provider**: [OpenRouter](https://openrouter.ai/) (Acesso a modelos como Claude 3.5, GPT-4o, etc)
- **Servidor Web**: [Fastify](https://www.fastify.io/)
- **Banco de Dados**: [MongoDB](https://www.mongodb.com/) (via Docker)
- **Infraestrutura**: [Docker](https://www.docker.com/) & Docker Compose

## 🏗️ Ferramentas Disponíveis (Tools)

O agente possui acesso a um conjunto diversificado de ferramentas:
- **MongoDB MCP**: Consulta, agregação e exportação de dados.
- **FileSystem (FS) MCP**: Leitura, escrita e gerenciamento de arquivos locais.
- **CSV to JSON**: Ferramenta nativa para processamento de arquivos CSV.

## 🚀 Como Rodar

### Pré-requisitos
- Node.js v24 ou superior.
- Docker e Docker Compose instalados.
- Uma chave de API do [OpenRouter](https://openrouter.ai/).

### Passo a Passo

1. **Clone o repositório e instale as dependências:**
   ```bash
   npm install
   ```

2. **Configuração de Variáveis de Ambiente:**
   Copie o arquivo de exemplo e preencha com suas credenciais:
   ```bash
   cp .env.example .env
   ```
   *Certifique-se de preencher a `OPENROUTER_API_KEY`.*

3. **Suba a infraestrutura (MongoDB):**
   ```bash
   npm run docker:infra:up
   ```

4. **Inicie o servidor em modo de desenvolvimento:**
   ```bash
   npm run dev
   ```

O servidor estará rodando em `http://localhost:3000`. No startup, o projeto executa um teste automático injetando uma pergunta sobre o arquivo `data/sales.csv`.

## 📡 API Endpoints

### `POST /chat`
Envia uma pergunta para o agente processar.

**Corpo da Requisição:**
```json
{
  "question": "Qual o faturamento total baseado no arquivo sales.csv?"
}
```

## 🛠️ Scripts Úteis

- `npm start`: Inicia a aplicação.
- `npm run dev`: Inicia em modo watch com suporte a inspeção.
- `npm run langgraph:serve`: Inicia o LangGraph CLI para visualização do grafo.
- `npm run docker:infra:logs`: Visualiza os logs do MongoDB.
- `npm run docker:infra:cleanup`: Para e remove todos os volumes da infraestrutura.

---
Desenvolvido com foco em qualidade e escalabilidade para agentes de IA modernos.
