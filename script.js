// Tema
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

// Sistema de tema
function initTheme() {
    const savedTheme = localStorage.getItem('zenithTheme') || 'dark';
    setTheme(savedTheme);
}

function setTheme(theme) {
    if (theme === 'light') {
        html.setAttribute('data-theme', 'light');
        themeIcon.className = 'fas fa-sun';
        localStorage.setItem('zenithTheme', 'light');
    } else {
        html.removeAttribute('data-theme');
        themeIcon.className = 'fas fa-moon';
        localStorage.setItem('zenithTheme', 'dark');
    }
}

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme') || 'dark';
    setTheme(currentTheme === 'light' ? 'dark' : 'light');
});

// Dados do sistema
let systemStats = {
    cpu: 0,
    ram: 0,
    gpu: 0,
    uptime: 0
};

let processHistory = [];
let finishedProcesses = [];

function updateSystemStats() {
    systemStats.cpu = Math.floor(Math.random() * 100);
    systemStats.ram = Math.floor(Math.random() * 100);
    systemStats.gpu = Math.floor(Math.random() * 80);
    systemStats.uptime++;

    // Atualizar UI
    document.getElementById('cpuStat').textContent = systemStats.cpu + '%';
    document.getElementById('ramStat').textContent = systemStats.ram + '%';
    document.getElementById('gpuStat').textContent = systemStats.gpu + '%';

    const hours = Math.floor(systemStats.uptime / 3600);
    const mins = Math.floor((systemStats.uptime % 3600) / 60);
    const secs = systemStats.uptime % 60;
    document.getElementById('uptimeStat').textContent = 
        `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    // Atualizar barras
    document.getElementById('cpuFill').style.width = systemStats.cpu + '%';
    document.getElementById('ramFill').style.width = systemStats.ram + '%';
    document.getElementById('gpuFill').style.width = systemStats.gpu + '%';
}

setInterval(updateSystemStats, 1000);

// Dados de processos
function criarProcesso() {
    const nome = document.getElementById('procName').value || "Task_" + Math.floor(Math.random() * 1000);
    const id = Date.now();
    
    const processo = {
        id: id,
        nome: nome,
        cpu: Math.floor(Math.random() * 30),
        ram: Math.floor(Math.random() * 2000),
        tempoExecucao: 0,
        status: 'Rodando',
        progresso: 0,
        criadoEm: new Date().toLocaleTimeString('pt-BR')
    };
    
    processHistory.push(processo);
    renderizarProcesso(processo);
    
    // Clear input
    document.getElementById('procName').value = '';
    
    // Simular progresso
    iniciarVida(id, processo);
    
    // Atualizar contador
    atualizarContadores();
}

function renderizarProcesso(processo) {
    const container = document.getElementById('listaProcessos');
    const html = `
        <div class="process-item" id="container-${processo.id}">
            <div class="process-header">
                <span class="process-title">
                    <strong>${processo.nome}</strong> • ID: ${processo.id}
                </span>
                <span class="process-status">${processo.status}</span>
            </div>
            
            <div class="process-info-grid">
                <div class="process-info-item">
                    <strong>CPU:</strong>
                    <span id="cpu-${processo.id}">${processo.cpu}%</span>
                </div>
                <div class="process-info-item">
                    <strong>RAM:</strong>
                    <span id="ram-${processo.id}">${processo.ram} MB</span>
                </div>
                <div class="process-info-item">
                    <strong>Tempo:</strong>
                    <span id="tempo-${processo.id}">0:00</span>
                </div>
                <div class="process-info-item">
                    <strong>Criado:</strong>
                    <span>${processo.criadoEm}</span>
                </div>
            </div>
            
            <div class="progress-bar-bg">
                <div class="progress-fill" id="fill-${processo.id}"></div>
                <div class="progress-percent" id="percent-${processo.id}">0%</div>
            </div>
            
            <div class="button-controls">
                <button class="btn-small" onclick="pausarProcesso(${processo.id})"><i class="fas fa-pause"></i> PAUSE</button>
                <button class="btn-small" onclick="resumirProcesso(${processo.id})"><i class="fas fa-play"></i> RESUME</button>
                <button class="btn-small danger" onclick="pedirConfirmacaoKill(${processo.id}, '${processo.nome}')"><i class="fas fa-times"></i> KILL -9</button>
            </div>
        </div>
    `;
    
    container.insertAdjacentHTML('afterbegin', html);
}

function iniciarVida(id, processo) {
    let progresso = 0;
    let pausado = false;
    let tempoExecucao = 0;
    let intervaloProgresso;
    let intervaloTempo;
    
    function atualizarProgresso() {
        if (!pausado) {
            progresso += Math.random() * 15;
            tempoExecucao++;
            
            if (progresso >= 100) {
                progresso = 100;
                elemento.style.width = "100%";
                clearInterval(intervaloProgresso);
                clearInterval(intervaloTempo);
                
                documento.style.background = 'linear-gradient(135deg, rgba(50, 50, 50, 0.1) 0%, rgba(100, 100, 100, 0.05) 100%)';
                statusElement.textContent = 'Finalizado';
                statusElement.style.background = 'rgba(100, 200, 100, 0.2)';
                
                finishedProcesses.push(id);
                atualizarContadores();
            } else {
                elemento.style.width = progresso + "%";
            }
            
            percentElement.textContent = Math.floor(progresso) + '%';
        }
    }
    
    function atualizarTempo() {
        const mins = Math.floor(tempoExecucao / 60);
        const secs = tempoExecucao % 60;
        document.getElementById(`tempo-${id}`).textContent = 
            `${mins}:${String(secs).padStart(2, '0')}`;
    }
    
    const elemento = document.getElementById(`fill-${id}`);
    const percentElement = document.getElementById(`percent-${id}`);
    const statusElement = document.querySelector(`#container-${id} .process-status`);
    const documento = document.querySelector(`#container-${id}`);
    
    elemento.dataset.intervalId = setInterval(atualizarProgresso, 400);
    intervaloTempo = setInterval(atualizarTempo, 1000);
    
    // Guardar referência para pause/resume
    elemento.dataset.pausado = false;
    elemento.processoData = {
        pausar: function() {
            pausado = true;
            elemento.dataset.pausado = true;
            statusElement.textContent = 'Pausado';
        },
        resumir: function() {
            pausado = false;
            elemento.dataset.pausado = false;
            statusElement.textContent = 'Rodando';
        }
    };
}

function pausarProcesso(id) {
    const elemento = document.getElementById(`fill-${id}`);
    if (elemento && elemento.processoData) {
        elemento.processoData.pausar();
    }
}

function resumirProcesso(id) {
    const elemento = document.getElementById(`fill-${id}`);
    if (elemento && elemento.processoData) {
        elemento.processoData.resumir();
    }
}

function pedirConfirmacaoKill(id, nome) {
    document.getElementById('procToKill').textContent = nome;
    window.idParaMatar = id;
    const modal = new bootstrap.Modal(document.getElementById('confirmKillModal'));
    modal.show();
}

function confirmarKill() {
    const id = window.idParaMatar;
    matarProcesso(id);
    bootstrap.Modal.getInstance(document.getElementById('confirmKillModal')).hide();
}

function matarProcesso(id) {
    const elemento = document.getElementById(`fill-${id}`);
    if (elemento && elemento.dataset.intervalId) {
        clearInterval(elemento.dataset.intervalId);
    }
    document.getElementById(`container-${id}`).remove();
    
    finishedProcesses.push(id);
    atualizarContadores();
}

function atualizarContadores() {
    const processos = document.querySelectorAll('.process-item').length;
    document.getElementById('processCount').textContent = processos;
    document.getElementById('finishedCount').textContent = finishedProcesses.length;
    
    // Mostrar/esconder empty state
    const emptyState = document.getElementById('emptyState');
    if (processos === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }
}

// Filtro
const filterInput = document.getElementById('filterInput');
filterInput.addEventListener('input', (e) => {
    const termo = e.target.value.toLowerCase();
    const processos = document.querySelectorAll('.process-item');
    
    processos.forEach(processo => {
        const titulo = processo.querySelector('.process-title').textContent.toLowerCase();
        if (titulo.includes(termo)) {
            processo.style.display = 'flex';
        } else {
            processo.style.display = 'none';
        }
    });
});

// Enter para executar
document.getElementById('procName').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        criarProcesso();
    }
});

// Initialize
initTheme();
atualizarContadores();