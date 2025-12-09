document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------
    // 1. Variáveis Globais, Dados FAKES e Configurações
    // ----------------------------------------------------------------
    
    // Dados de Perfis Fakes (SEM AVATARES)
    const CANDIDATE_PROFILES = [
        {
            id: 1, name: "Maria da Silva", pronomes: "Ela/Dela", initial: "MS", // Usando Iniciais
            status: "Em Adaptação (75%)", etnia: "Parda", genero: "Feminino",
            formacao: "Técnica em RH e Gestão de Pessoas",
            experiencia: "Aprendiz de RH no Grupo Boticário (1 ano)",
            historia: "Busca crescer em liderança. Ativa em projetos sociais sobre inclusão.",
            skills: ["Gestão de Feedback", "Comunicação Assertiva", "Análise de Dados Básico"],
            cor: '#FF69B4' // Rosa Acento
        },
        {
            id: 2, name: "Lucas Ferreira", pronomes: "Ele/Dele", initial: "LF", // Usando Iniciais
            status: "Pronto para Promoção (95%)", etnia: "Negra", genero: "Masculino",
            formacao: "Cursando Engenharia de Software",
            experiencia: "Estagiário de Desenvolvimento (2 anos) na TechCorp",
            historia: "Focado em desenvolvimento Front-end. Interesses em música e mentorias.",
            skills: ["JavaScript", "Resolução de Problemas", "Negociação de Prazos"],
            cor: '#00BFFF' // Azul Acento
        },
        {
            id: 3, name: "Kai Oliveira", pronomes: "Elu/Delu", initial: "KO", // Usando Iniciais
            status: "Primeira Experiência (40%)", etnia: "Indígena", genero: "Não-Binário",
            formacao: "Ensino Médio Completo (Jovem Aprendiz)",
            experiencia: "Recém-contratado. Sem experiência formal.",
            historia: "Interessado em Artes e Design. Busca oportunidades em áreas criativas e seguras.",
            skills: ["Curiosidade", "Trabalho em Equipe", "HTML/CSS Básico"],
            cor: '#17E6A1' // Verde Acento
        },
        {
            id: 4, name: "Sofia Mendes", pronomes: "Ela/Dela", initial: "SM", // Usando Iniciais
            status: "Networking Ativo (60%)", etnia: "Branca", genero: "Feminino",
            formacao: "Graduação em Marketing e Publicidade",
            experiencia: "Frelancer de Conteúdo. Busca vaga CLT em Marketing.",
            historia: "Gosta de viagens e fotografia. Usa o portal para encontrar match com empresas de médio porte.",
            skills: ["Comunicação Digital", "Autogestão", "Análise de Métricas"],
            cor: '#FFD166' // Amarelo Acento
        },
        {
            id: 5, name: "Carlos Pires", pronomes: "Ele/Dele", initial: "CP", // Usando Iniciais
            status: "Adaptação (88%)", etnia: "Asiática", genero: "Masculino",
            formacao: "Técnico em Eletroeletrônica",
            experiencia: "Aprendiz de Manutenção Industrial (2 anos)",
            historia: "Busca vaga efetiva no setor de logística. Habilidade notável em atenção aos detalhes.",
            skills: ["Gestão de Estoque", "Postura Profissional", "Liderança"],
            cor: '#8A2BE2' // Roxo Acento
        },
    ];

    // Simulação do Chat de Férias
    const CHAT_SCENARIO = [
        { sender: 'Maria da Silva', type: 'user', text: "Olá! Recebi a aprovação das minhas férias, mas gostaria de confirmar se o agendamento de 15/12 a 30/12 está OK no sistema." },
        { sender: 'RH/Gestor', type: 'rh', text: "Olá Maria! Sim, o agendamento de 15/12 a 30/12 foi processado e está aprovado. Confirmo que a comunicação via portal garante o registro automático no nosso sistema de folha. Boas férias!" },
        { sender: 'Maria da Silva', type: 'user', text: "Perfeito, muito obrigada! É bem mais fácil resolver por aqui do que por e-mail." },
    ];
    
    // Definição das Telas (Conteúdo omitido por brevidade, mas o código completo está no Bloco 1)
    const screens = { /* ... */ }; 
    const storageKey = 'tj_user_data_v4';
    let userData = {};

    // ----------------------------------------------------------------
    // 2. Funções de Armazenamento e Inicialização
    // ----------------------------------------------------------------

    const loadUserData = () => {
        const storedData = localStorage.getItem(storageKey);
        if (storedData) {
            userData = JSON.parse(storedData);
        } else {
            // Estrutura padrão para o RH/Gestor (SEM IMAGEM)
            userData = {
                loggedIn: true, 
                name: 'Isabel (RH Boticário)',
                initial: 'I', // Inicial
                profile: { name: 'Isabel (RH Boticário)' },
                trilha: generateTrilha({ softskills: "Comunicação, Liderança", objective: "adaptacao" }),
                progress: { days: 5, score: 30, history: [0, 10, 25, 30] },
                theme: 'glow-mode' 
            };
        }
        document.body.className = userData.theme;
    };

    const saveUserData = () => {
        localStorage.setItem(storageKey, JSON.stringify(userData));
        updateUI();
    };

    // ----------------------------------------------------------------
    // 3. Funções de UI, Navegação e Geração de Conteúdo
    // ----------------------------------------------------------------

    const updateUI = () => {
        // Atualiza elementos globais (Header e Sidebar)
        const nameDisplay = userData.name || 'RH/Gestor';
        document.querySelectorAll('#user-name-sidebar, #user-name-header').forEach(el => el.textContent = nameDisplay);
        
        // Atualiza os placeholders de avatar com a inicial do usuário
        document.querySelectorAll('#user-avatar-placeholder, #user-avatar-placeholder-header').forEach(el => el.textContent = userData.initial || 'R');
        
        const homeName = document.getElementById('home-user-name');
        if (homeName) homeName.textContent = nameDisplay;

        document.body.className = userData.theme;
    };

    // CORREÇÃO: Função navigate definida de forma robusta
    function navigate(screenName) {
        const screenView = document.getElementById('screen-view');
        
        screenView.style.opacity = '0';

        setTimeout(() => {
            screenView.innerHTML = `<div class="current-screen">${screens[screenName]}</div>`;
            screenView.scrollTop = 0;

            if (screenName === 'trilha') setupTrilhaScreen();
            if (screenName === 'talents') renderTalents();
            if (screenName === 'messages') renderChat();
            
            document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
            document.querySelector(`.nav-item[data-screen="${screenName}"]`).classList.add('active');
            
            screenView.style.opacity = '1';
            updateUI();
            
            document.getElementById('sidebar').classList.remove('open');
        }, 300);
    };
    window.navigate = navigate;


    // Geração de Trilhas (Conteúdo omitido por brevidade)
    const generateTrilha = (profile) => {
        const trilha = [];
        const coreSkills = ['Comunicação Profissional', 'Gestão de Feedback', 'Postura Corporativa', 'Negociação de Prazos'];
        for (let i = 1; i <= 30; i++) {
            const skill = coreSkills[i % coreSkills.length];
            const difficulty = i < 10 ? 'easy' : (i < 20 ? 'medium' : 'hard');
            trilha.push({
                day: i, activity: `Módulo: Assista e pratique o guia sobre ${skill}.`, difficulty: difficulty, completed: i <= userData.progress.days
            });
        }
        return trilha;
    }
    const setupTrilhaScreen = () => { /* ... */ };
    const simulateProgress = () => { /* ... */ };
    window.simulateProgress = simulateProgress;

    // ----------------------------------------------------------------
    // 4. Módulos de Demonstração (Talentos e Mensagens)
    // ----------------------------------------------------------------

    const renderTalents = () => {
        const container = document.getElementById('talent-grid-container');
        if (!container) return;
        container.innerHTML = '';

        CANDIDATE_PROFILES.forEach(profile => {
            const card = document.createElement('div');
            card.className = 'talent-card';
            card.innerHTML = `
                <div class="profile-header">
                    <div class="profile-avatar-icon" style="background-color:${profile.cor};">${profile.initial}</div>
                    <div>
                        <h3 style="color:${profile.cor};">${profile.name} <span style="font-size:0.8em; color:var(--text-secondary);">(${profile.pronomes})</span></h3>
                        <p class="profile-status">${profile.status}</p>
                    </div>
                </div>
                
                <p><strong>Status Profissional:</strong> ${profile.experiencia}</p>
                <p><strong>Formação:</strong> ${profile.formacao}</p>
                
                <div class="section-title">História e Identidade</div>
                <p style="font-size:0.9em; color:var(--text-secondary);">${profile.historia}</p>

                <div class="section-title">Skills Chave</div>
                <p>${profile.skills.map(s => `<span class="badge" style="background-color:rgba(138, 43, 226, 0.1); color:var(--neon-purple);">${s}</span>`).join(' ')}</p>

                <button class="btn-primary" style="margin-top:15px; width:100%;">Conectar e Enviar Mensagem</button>
            `;
            container.appendChild(card);
        });
    }

    const renderChat = () => { /* ... */ }; // (Conteúdo omitido por brevidade)
    
    // ----------------------------------------------------------------
    // 5. Dashboard (Chart)
    // ----------------------------------------------------------------
    
    const drawChart = () => { /* ... */ }; // (Conteúdo omitido por brevidade)


    // ----------------------------------------------------------------
    // 6. Inicialização
    // ----------------------------------------------------------------

    const init = () => {
        loadUserData();
        
        // Setup Mobile Menu Toggle (Mantido)
        const menuToggle = document.getElementById('menu-toggle');
        const sidebar = document.getElementById('sidebar');
        if (menuToggle) menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });

        // Setup Navegação e Tema (Mantido)
        document.querySelectorAll('.nav-item').forEach(button => {
            button.addEventListener('click', (e) => {
                navigate(e.currentTarget.dataset.screen);
            });
        });

        document.querySelectorAll('.theme-toggle').forEach(btn => {
            btn.addEventListener('click', () => {
                userData.theme = userData.theme === 'glow-mode' ? 'calm-mode' : 'glow-mode';
                saveUserData();
            });
        });

        // Remove Loader e exibe o App (Função crítica para o carregamento)
        setTimeout(() => {
            const loader = document.getElementById('loader');
            if (loader) {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                    document.getElementById('app-container').classList.remove('hidden');
                    navigate('home'); // Navega para a tela inicial
                }, 500);
            }
        }, 1500);
    };

    init();
});
