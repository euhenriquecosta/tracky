# Aplicativo Mobile para Controle de Tempo - Tracky

## 1 - DIAGNÓSTICO E TEORIZAÇÃO

### 1.1 - Identificação das partes envolvidas e parceiros

**Público-alvo:** Profissionais freelancers e prestadores de serviços autônomos da região da Grande Vitória que necessitam de controle preciso do tempo dedicado a cada projeto/cliente.

**Perfil socioeconômico:**
- **Faixa etária:** 18-30 anos
- **Escolaridade:** Ensino superior completo ou técnico
- **Gênero:** Misto (homens e mulheres)
- **Renda:** Variável, dependente de projetos
- **Localização:** Profissionais urbanos com acesso à tecnologia móvel

**Características do público:**
- Designers gráficos, desenvolvedores web, consultores, redatores, tradutores
- Trabalham com múltiplos clientes simultaneamente
- Necessitam de precisão no controle de horas para cobrança justa
- Utilizam dispositivos móveis como ferramenta principal de trabalho
- Possuem conhecimento básico em tecnologia

**Parceiros envolvidos:**
- **Desenvolvedor:** Responsável pela criação e implementação do aplicativo
- **Comunidade de freelancers:** Público beneficiado pela solução
- **Instituição acadêmica:** Supervisão e orientação do projeto

### 1.2 - Situação-problema identificada

Os profissionais freelancers enfrentam desafios significativos no controle preciso do tempo dedicado a cada projeto, resultando em problemas operacionais e financeiros:

**Problemas identificados:**
- **Perda financeira:** Dificuldade em cobrar o valor correto por horas trabalhadas devido ao controle impreciso
- **Desorganização:** Controle manual em planilhas dispersas, anotações em papel ou memória
- **Falta de histórico:** Ausência de dados consolidados para análise de produtividade e relatórios
- **Imprecisão temporal:** Esquecimento frequente de registrar início e fim de atividades
- **Dificuldade de relatórios:** Impossibilidade de gerar relatórios profissionais para apresentar aos clientes
- **Perda de competitividade:** Estimativas imprecisas para novos projetos por falta de dados históricos

### 1.3 - Demanda sociocomunitária e motivação acadêmica

**Impacto na comunidade:**
A falta de controle adequado de tempo afeta diretamente a sustentabilidade econômica dos freelancers, gerando:
- Subcobrança sistemática de serviços prestados
- Redução da margem de lucro e sustentabilidade financeira
- Perda de competitividade no mercado local
- Dificuldades de planejamento financeiro pessoal
- Impacto negativo na economia local de serviços especializados

**Solução proposta:**
A implementação de um aplicativo mobile para controle de tempo pode resolver essas questões através de:
- Registro automático e preciso de horas trabalhadas
- Organização centralizada de projetos e clientes
- Geração de relatórios profissionais
- Histórico para análise de produtividade
- Melhoria na gestão financeira pessoal

**Motivação acadêmica:**
O projeto permite a aplicação prática de conhecimentos em:
- **Desenvolvimento mobile** com React Native e Expo
- **Gerenciamento de estado** utilizando Context API
- **Persistência de dados** com AsyncStorage
- **Validação de formulários** com React Hook Form e Zod
- **Design de interface** responsiva e intuitiva
- **Arquitetura de software** modular e escalável
- **Metodologias de desenvolvimento** iterativo

### 1.4 - Objetivos a serem alcançados em relação à situação-problema identificada

**Objetivo Geral:**
Desenvolver um aplicativo mobile para controle preciso e organizado do tempo de trabalho de profissionais freelancers, melhorando sua gestão financeira e operacional.

**Objetivos Específicos:**
- Criar interface intuitiva para cadastro e gerenciamento de projetos e clientes
- Implementar cronômetro funcional com recursos de iniciar, pausar, retomar e parar
- Desenvolver sistema de persistência local para armazenamento seguro dos dados
- Gerar histórico detalhado de sessões de trabalho por projeto
- Implementar validações robustas nos formulários de entrada de dados
- Garantir responsividade e usabilidade em diferentes tamanhos de tela
- Organizar código de forma modular e manutenível
- Criar aplicação funcional pronta para uso real

## 2 - PLANEJAMENTO PARA DESENVOLVIMENTO DO PROJETO

### 2.1 - Plano de trabalho com cronograma das atividades

**Cronograma detalhado de desenvolvimento:**

**Fase 1 - Análise e Planejamento (Semanas 1-2)**
- **Ação 1:** Levantamento de requisitos funcionais e não funcionais
- **Recursos:** Pesquisa, análise de similares, definição de escopo
- **Prazo:** 2 semanas

**Fase 2 - Setup e Configuração (Semana 3)**
- **Ação 2:** Configuração do ambiente de desenvolvimento
- **Recursos:** Node.js 22, Expo CLI, VS Code, Git
- **Prazo:** 1 semana

**Fase 3 - Desenvolvimento Core (Semanas 4-8)**
- **Ação 3:** Implementação da estrutura base do projeto
- **Ação 4:** Desenvolvimento das telas principais (Home, Formulário, Detalhes)
- **Ação 5:** Criação de componentes reutilizáveis (Button, Input, Card)
- **Recursos:** React Native, TypeScript, Expo Router
- **Prazo:** 5 semanas

**Fase 4 - Funcionalidades Avançadas (Semanas 9-12)**
- **Ação 6:** Implementação do sistema de timer com Context API
- **Ação 7:** Desenvolvimento da persistência local com AsyncStorage
- **Ação 8:** Integração de validações com React Hook Form e Zod
- **Recursos:** Context API, AsyncStorage, bibliotecas de validação
- **Prazo:** 4 semanas

**Fase 5 - Testes e Refinamentos (Semanas 13-15)**
- **Ação 9:** Testes funcionais e correção de bugs
- **Ação 10:** Refinamentos de interface e experiência do usuário
- **Ação 11:** Otimizações de performance
- **Recursos:** Ferramentas de debug, testes manuais
- **Prazo:** 3 semanas

**Fase 6 - Finalização (Semana 16)**
- **Ação 12:** Documentação final e preparação para entrega
- **Ação 13:** Validação técnica completa
- **Recursos:** TypeScript check, build testing, Expo doctor
- **Prazo:** 1 semana

### 2.2 - Metodologia

**Métodos de desenvolvimento aplicados:**

**Desenvolvimento Iterativo:**
- Implementação em ciclos curtos com feedback contínuo
- Correções e melhorias baseadas em testes práticos
- Evolução incremental das funcionalidades

**Arquitetura Component-Based:**
- Criação de componentes reutilizáveis e modulares
- Separação clara de responsabilidades
- Facilidade de manutenção e extensão

**Tecnologias e ferramentas utilizadas:**
- **Frontend:** React Native com Expo framework para desenvolvimento mobile
- **Linguagem:** TypeScript para tipagem estática e maior robustez
- **Navegação:** Expo Router para navegação entre telas
- **Gerenciamento de Estado:** React Context API para estado global
- **Persistência:** AsyncStorage para armazenamento local no dispositivo
- **Validação:** Zod para schemas e React Hook Form para gerenciamento de formulários
- **Estilização:** React Native StyleSheet com estilos inline
- **Controle de versão:** Git para versionamento do código
- **Gerenciador de pacotes:** pnpm para instalação de dependências
- **IDE:** Visual Studio Code para desenvolvimento

**Processo de validação técnica:**
- Verificação de tipos com compilador TypeScript
- Testes de build para plataforma Android
- Diagnóstico de configuração com Expo doctor
- Testes manuais das funcionalidades principais
- Validação de persistência de dados

### 2.3 - Avaliação dos resultados alcançados

**Instrumentos de avaliação utilizados:**

**Validação Técnica:**
- **TypeScript Check:** Verificação de tipos sem erros (0 erros encontrados)
- **Build Testing:** Compilação bem-sucedida para Android (10.5 MB gerados)
- **Expo Doctor:** Diagnóstico completo aprovado (17/17 checks passando)
- **Code Quality:** Estrutura organizada e código limpo

**Indicadores de sucesso alcançados:**
- **Funcionalidade:** 100% das funcionalidades planejadas implementadas
- **Estabilidade:** Aplicativo compila e executa sem erros críticos
- **Persistência:** Dados salvos corretamente no dispositivo
- **Usabilidade:** Interface intuitiva e responsiva
- **Arquitetura:** Código bem estruturado e manutenível

**Métricas de qualidade:**
- Zero erros de compilação TypeScript
- Build bem-sucedido para plataforma mobile
- Estrutura de pastas organizada e lógica
- Componentes reutilizáveis e modulares
- Implementação completa dos requisitos definidos

## 3 - ENCERRAMENTO DO PROJETO

### 3.1 - Evidências das atividades realizadas

**Evidências documentais do desenvolvimento:**

**Código Fonte Completo:**
- **Arquivo:** `tracky-app.zip` (154KB)
- **Descrição:** Código fonte completo do projeto, incluindo todas as implementações
- **Data:** Setembro 2025
- **Relevância:** Demonstra todo o trabalho desenvolvido e permite reprodução do projeto

**Estrutura do Projeto:**
```
app/                          # Telas principais da aplicação
├── (tabs)/
│   ├── index.tsx            # Tela home com lista de projetos
│   └── _layout.tsx          # Layout das abas
├── project-details/[id].tsx # Tela de detalhes com timer
├── project-form.tsx         # Formulário de criação/edição
└── _layout.tsx             # Layout raiz

components/                   # Componentes reutilizáveis
└── ui/
    ├── button.tsx          # Componente de botão
    ├── card.tsx            # Componente de cartão
    ├── controlled-input.tsx # Input controlado para formulários
    └── input.tsx           # Input básico

lib/                         # Lógica de negócio
├── context/
│   └── app-context.tsx     # Context global da aplicação
├── hooks/
│   └── use-timer.ts        # Hook customizado para timer
├── schemas/
│   └── project-schema.ts   # Schemas de validação Zod
├── services/
│   └── storage.ts          # Serviços de persistência
├── utils/
│   └── time.ts             # Utilitários de formatação de tempo
└── types.ts                # Definições de tipos TypeScript
```

**Arquivos de Configuração:**
- **package.json:** Dependências e scripts do projeto
- **tsconfig.json:** Configuração do TypeScript
- **app.json:** Configuração do Expo
- **metro.config.js:** Configuração do bundler Metro

**Funcionalidades Implementadas:**
- ✅ **Listagem de Projetos:** Tela inicial com todos os projetos e total de horas
- ✅ **Formulário de Projeto:** Criação e edição com validação
- ✅ **Timer Funcional:** Cronômetro com iniciar, pausar, retomar e parar
- ✅ **Persistência Local:** Dados salvos no AsyncStorage do dispositivo
- ✅ **Histórico de Sessões:** Lista de todas as sessões de trabalho
- ✅ **Validação de Formulários:** Validação robusta com Zod e React Hook Form
- ✅ **Interface Responsiva:** Design adaptável a diferentes tamanhos de tela

**Validações Técnicas Realizadas:**
- **Data:** Setembro 2025
- **TypeScript Check:** `npx tsc --noEmit` - 0 erros
- **Build Android:** `npx expo export --platform android` - Sucesso (10.5 MB)
- **Expo Doctor:** `npx expo-doctor` - 17/17 checks aprovados
- **Estrutura de Código:** Organização modular e limpa

**Tecnologias Aplicadas:**
- React Native 0.81.4
- Expo SDK 54.0.6
- TypeScript 5.x
- React Hook Form 7.x
- Zod 3.x
- AsyncStorage
- date-fns para formatação

**Resultado Final:**
Aplicativo mobile completamente funcional para controle de tempo de freelancers, com interface profissional, persistência de dados local e todas as funcionalidades planejadas implementadas. O projeto está pronto para uso real e demonstra aplicação prática dos conhecimentos acadêmicos em desenvolvimento mobile.
