# 🎮 Atherian Tasks — Gerenciador de Tarefas Gamificado

![Página inicial do Atherian Tasks](public/images/preview.png)

🔗 **[Acesse o site](https://ichristinacarvalho.github.io/Atherian-Tasks/)**

O **Atherian Tasks** é uma aplicação web desenvolvida para transformar a gestão de tarefas e hábitos diários em uma jornada de RPG, utilizando mecânicas de **XP, níveis, classes, vitalidade (HP) e conquistas**.

> ✨ **Versão 3.0 (React):** O projeto foi originalmente construído em HTML, SCSS e JavaScript puro (disponível na branch `main`) e refatorado para **React + Vite + Styled Components** para escalar a arquitetura em componentes reutilizáveis e separar a camada de serviços do Firebase.

---

## 🚀 Funcionalidades

- **Balcão da Guilda & Mural de Missões**: Crie missões definindo dificuldade (*Comum*, *Raro* ou *Lendário*), classe e frequência (*Única*, *Diária* ou *Semanal*), com filtros dinâmicos por frequência e status (*Pendente*, *Em execução* e *Concluída*).
- **Sistema de XP e Níveis**: Ganhe experiência ao concluir tarefas e suba de nível com progressão exponencial, com controle contra ganho infinito ao desmarcar missões.
- **Vitalidade (HP) & Virada de Dia**: Missões diárias não concluídas causam dano automático na virada do dia; missões de **Clérigo** recuperam HP, e cair a 0 de vida penaliza o progresso.
- **Ficha do Guardião (5 Classes)**: Evolua atributos específicos conforme sua rotina — **Guerreiro** (treinos), **Mago** (estudos), **Ladino** (casa), **Clérigo** (autocuidado) e **Ferreiro** (trabalho).
- **Sala de Conquistas & Notificações**: Desbloqueie medalhas por marcos de nível e atributos, com alertas em tempo real (toast).
- **Autenticação & Sincronização em Nuvem**: Login com Google via **Firebase Auth** e persistência em tempo real com **Cloud Firestore**.

---

## 🛠️ Tecnologias Utilizadas

- **React + Vite**: Componentização, hooks e build otimizado.
- **Styled Components**: Estilização modular com `ThemeProvider` e `GlobalStyle`.
- **Lucide React**: Biblioteca de ícones vetoriais.
- **Firebase (Auth & Firestore)**: Autenticação com Google e banco de dados NoSQL em tempo real.
- **Git & GitHub**: Versionamento por branches e deploy contínuo.

---

## 💻 Como rodar localmente

```bash
# 1. Clone o repositório
git clone [https://github.com/ichristinacarvalho/Atherian-Tasks.git](https://github.com/ichristinacarvalho/Atherian-Tasks.git)

# 2. Acesse a pasta do projeto
cd Atherian-Tasks

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev