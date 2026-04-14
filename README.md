# 🔴 Zenith System Monitor

Um **monitor de sistema em tempo real** com interface futurista em estilo cyberpunk. Monitore processos, acompanhe recursos do sistema (CPU, RAM, GPU) e gerencie tarefas com uma interface visual impressionante.

![License](https://img.shields.io/badge/license-MIT-brightgreen)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![JavaScript](https://img.shields.io/badge/javascript-ES6-yellow)

---

## ✨ Características

### 📊 Dashboard de Sistema
- **CPU**: Monitoramento em tempo real (0-100%)
- **RAM**: Uso de memória dinâmico (0-100%)
- **GPU**: Carga da placa gráfica (0-80%)
- **UPTIME**: Tempo total de operação do sistema

### 🔧 Gerenciamento de Processos
- ✅ **Criar processos** com nomes personalizados
- ⏸️ **Pausar** processos em execução
- ▶️ **Retomar** processos pausados
- ✕ **Finalizar** processos com confirmação modal
- 📊 **Monitoramento detalhado** de cada processo:
  - CPU usado (%)
  - RAM consumida (MB)
  - Tempo de execução
  - Hora de criação
  - Status em tempo real

### 🎨 Interface Avançada
- 🌙/☀️ **Tema dinâmico** (claro/escuro)
- 🔍 **Filtro de processos** em tempo real
- 📈 **Barras de progresso** animadas com shimmer effect
- 🎯 **Design responsivo** (desktop, tablet, mobile)
- 💻 **Bootstrap 5** integrado para interface robusta

### 🌟 User Experience
- ⌨️ **Enter** para executar processos rapidamente
- 📋 **Confirmação modal** antes de finalizar
- 📊 **Contadores** de processos ativos e finalizados
- 🎪 **Empty state** quando nenhum processo está rodando
- 💾 **Preferência de tema salva** em localStorage

---

## 🚀 Como Usar

### Abrir o Projeto
1. Abra o arquivo `index.html` no seu navegador
2. A interface irá carregar com o tema salvo anteriormente

### Criar um Processo
1. Digite o nome do processo no campo de entrada
2. Clique em **"▶ Executar"** ou pressione **Enter**
3. O processo aparecerá na lista com informações detalhadas

### Gerenciar Processos
- **⏸ PAUSE**: Congela o progresso temporariamente
- **▶ RESUME**: Continua a execução pausada
- **✕ KILL -9**: Finaliza definitivamente (com confirmação)

### Filtrar Processos
Use o campo **🔍 Filtrar processos** para encontrar rapidamente o que procura

### Alternar Tema
Clique no botão **🌙** (canto superior direito) para trocar entre tema escuro e claro

---

## 📁 Estrutura do Projeto

```
zenith/
├── index.html        # Estrutura HTML principal
├── style.css         # Estilos CSS (tema neon)
├── script.js         # Lógica JavaScript
├── favicon.svg       # Ícone da aplicação
└── README.md         # Este arquivo
```

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilos avançados com variáveis CSS e animações
- **JavaScript (ES6+)**: Lógica interativa
- **Bootstrap 5**: Framework CSS responsivo
- **SVG**: Ícones e gráficos vetoriais

---

## 🎨 Paleta de Cores

| Cor | Uso |
|-----|-----|
| `#b30000` | Blood Red (secundária) |
| `#ff4d4d` | Neon Red (principal) |
| `#050505` | Black (fundo escuro) |
| `#f5f5f5` | Cinza claro (tema light) |
| `#ffffff` | Branco (acentos/texto) |

---

## 🌐 Funcionalidades por Seção

### Header
- Logo animado com efeito de pulso
- Título do aplicativo com text-shadow neon
- Botão de alternância de tema

### Dashboard Stats
- 4 cards mostrando estatísticas do sistema
- Barras de progresso com efeito visual
- Atualização a cada 1 segundo

### Controles
- Input para nome do processo
- Campo de filtro com ícone de busca
- Botão "Executar" com efeito hover animado

### Lista de Processos
- Cards informativos para cada processo
- Grade de informações (CPU, RAM, Tempo, Criado)
- Barra de progresso com percentual
- 3 botões de ação (Pause, Resume, Kill)
- Hover effects e animações suaves

---

## ⌨️ Atalhos de Teclado

| Atalho | Ação |
|--------|------|
| **Enter** | Executar processo (quando no input) |
| **Clique em 🌙** | Alternar tema |
| **Clique em ✕** | Abrir modal de confirmação |

---

## 🎯 Dados Simulados

Os dados de sistema são **simulados** para fins de demonstração:
- CPU: valor aleatório 0-100%
- RAM: valor aleatório 0-100%
- GPU: valor aleatório 0-80%
- UPTIME: incrementa 1 segundo por segundo real

Cada processo possui:
- CPU simulado (0-30%)
- RAM simulado (0-2000 MB)
- Progresso incremental até 100%

---

## 📱 Responsividade

A aplicação é totalmente responsiva:
- **Desktop**: Layout completo com 4 colunas no dashboard
- **Tablet**: Layout ajustado com 2 colunas
- **Mobile**: Layout com 1 coluna, botões em tela cheia

---

## 💾 Armazenamento Local

O aplicativo usa `localStorage` para:
- ✅ Salvar preferência de tema (claro/escuro)
- ✅ Manter configuração entre sessões

---

## 🔮 Possíveis Melhorias Futuras

- 📊 Gráficos históricos com Chart.js
- 💾 Exportar/importar dados de processos
- 🎚️ Simulação mais realista com Web Workers
- 🔔 Notificações quando processos terminam
- 📈 Estatísticas de pico de uso
- 🎯 Favoritos de processos frequentes
- 🌐 API real para dados do sistema (Node.js backend)

---

## 📝 Notas

- Este é um projeto **educacional/demonstração**
- Os dados do sistema são **simulados**
- Para integração real, considere usar APIs nativas ou um backend
- Compatible com navegadores modernos (Chrome, Firefox, Edge, Safari)

---

## 👨‍💻 Desenvolvimento

### Estrutura do Código

**script.js** está organizado em seções:
1. Sistema de Tema (localStorage)
2. Estatísticas do Sistema (atualização cada 1s)
3. Gerenciamento de Processos
4. Renderização de UI
5. Filtros e Eventos
6. Inicialização

### Função Principal de Criar Processo
```javascript
criarProcesso() {
  // Gera ID único e dados do processo
  // Renderiza HTML do processo
  // Inicia animação de progresso
  // Atualiza contadores
}
```

---

## 📄 Licença

Este projeto está sob licença **MIT**. Sinta-se livre para usar, modificar e distribuir.

---

## 🙏 Créditos

Desenvolvido como um projeto de **Monitor de Sistema em Tempo Real** com foco em design futurista e user experience.

---

<div align="center">

**🌟 Aproveite o Zenith System Monitor! 🌟**

Feito com ❤️ em 2026

</div>
