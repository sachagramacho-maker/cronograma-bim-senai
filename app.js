/**
 * Cronograma BIM Integrado - SENAI LEM
 * Relatório Interativo
 */

// ===================================
// DADOS DO PROJETO
// ===================================

const projectData = {
    info: {
        title: "SENAI Luís Eduardo Magalhães",
        totalDuration: "8-9 meses",
        area: "~4.500 m²",
        phases: 3,
        risks: 4
    },
    
    phases: [
        {
            id: 1,
            name: "Anteprojeto Integrado",
            lod: "LOD 200-300",
            startDate: "05/01/2026",
            endDate: "20/03/2026",
            duration: "2,5 a 3 Meses",
            focus: "Modelagem das disciplinas, Compatibilização Geometria (Clash 1), Definição de shafts e entreforros.",
            description: "Aqui é onde a curva BIM sobe. Não é apenas desenho, é validação espacial.",
            keyPoints: [
                "A Arquitetura (já avançada) recebe a estrutura e MEP",
                "Compatibilização visual e primeiras rodadas de Clash Detection",
                "Garantir que todos os laboratórios, auditório e estrutura do galpão cabem juntos"
            ],
            deliverables: {
                arquitetura: [
                    "Modelo 3D (LOD 200): Paredes, pisos, forros, portas e janelas genéricas",
                    "Definição de Layout: Layout de laboratórios e oficinas",
                    "Matriz de Shafts: Localização preliminar de descidas de águas e elétrica",
                    "Pranchas PDF: Plantas baixas, cortes esquemáticos e fachadas"
                ],
                estrutura: [
                    "Concepção Estrutural: Definição do sistema (Concreto pré-moldado/Metálica/Concreto in loco)",
                    "Modelo 3D: Pilares e Vigas principais lançados (dimensões estimadas)",
                    "Fundações: Blocos de fundação preliminares"
                ],
                mep: [
                    "Traçados Mestres: Rotas principais de eletrocalhas, tubulações de incêndio e esgoto",
                    "Áreas Técnicas: Validação do tamanho da Subestação, Casa de Bombas e Reservatórios",
                    "Grandes Equipamentos: Modelagem volumétrica de Chillers/VRF, Transformadores e Geradores"
                ],
                geral: [
                    "Relatório de Clash Detection 01: Focado em Grandes Interferências"
                ]
            }
        },
        {
            id: 2,
            name: "Projeto Básico (Legal)",
            lod: "LOD 300-350",
            startDate: "23/03/2026",
            endDate: "30/06/2026",
            duration: "3 a 3,5 Meses",
            focus: "Definição de materiais, especificações, Aprovação Prefeitura/Bombeiros, Orçamentação preliminar (5D).",
            description: "Esta é a fase mais robusta no BIM. Se bem feita, o Executivo sai 'rápido'.",
            keyPoints: [
                "Inserção de informações não geométricas (parâmetros)",
                "Definição exata de equipamentos dos laboratórios Maker e Automação",
                "Modelo pronto para extração de quantitativos preliminares para validação de orçamento (CAPEX)"
            ],
            deliverables: {
                arquitetura: [
                    "Modelo 3D (LOD 300): Definição de materiais (acabamentos) e famílias de portas/janelas corretas",
                    "Projeto Legal: Pranchas formatadas para Prefeitura e Vigilância Sanitária",
                    "Acessibilidade: Detalhamento de rampas, corrimãos e sanitários PNE validados",
                    "Quadro de Áreas: Extraído automaticamente do modelo"
                ],
                estrutura: [
                    "Modelo Calculado: Dimensões finais de vigas e pilares após cálculo",
                    "Cargas: Definição de cargas nas lajes (especialmente p/ máquinas do SENAI)",
                    "Contenções: Projeto de muros de arrimo (se houver desnível no terreno)"
                ],
                mep: [
                    "Pontos de Consumo: Locação exata de tomadas, pontos de água e luminárias",
                    "Dimensionamento: Diâmetros de tubos e bitolas de cabos definidos no modelo",
                    "Projeto de Bombeiros: Modelo com hidrantes, extintores e sinalização p/ aprovação no CBM-BA"
                ],
                geral: [
                    "Orçamento 5D (Preliminar): Extração de quantitativos macro (m³ de concreto, m² de alvenaria, m² de piso)"
                ]
            }
        },
        {
            id: 3,
            name: "Projeto Executivo",
            lod: "LOD 350-400",
            startDate: "01/07/2026",
            endDate: "11/09/2026",
            duration: "2 a 2,5 Meses",
            focus: "Extração de folhas, detalhamento construtivo, tabelas de quantitativos finais, Caderno de encargos.",
            description: "Devido ao esforço anterior, aqui focamos na documentação.",
            keyPoints: [
                "Geração automática de cortes, elevações e tabelas",
                "Detalhamento de conexões, marcenaria, paginação de piso e diagramas de montagem",
                "Entregar a 'receita do bolo' para a construtora. Modelo federado final (As-Designed)"
            ],
            deliverables: {
                arquitetura: [
                    "Modelo 3D (LOD 350/400): Modelagem de rodapés, soleiras, forros detalhados, marcenaria fixa",
                    "Detalhamento: Ampliações de áreas molhadas, escadas, detalhes de fachada e impermeabilização",
                    "Memorial Descritivo: Caderno de especificações técnicas vinculado aos objetos do modelo"
                ],
                estrutura: [
                    "Detalhamento de Armadura: Modelagem 3D das barras ou pranchas 2D detalhadas",
                    "Locação: Planta de locação de eixos e cargas nas fundações",
                    "Formas: Plantas de formas finalizadas"
                ],
                mep: [
                    "Detalhamento de Montagem: Suportes típicos, detalhes de conexões complexas, vistas isométricas",
                    "Diagramas: Unifilares, trifilares e quadros de cargas finais",
                    "Infraestrutura Especial: Detalhes de ar comprimido e gases especiais (comum em oficinas SENAI)"
                ],
                geral: [
                    "Modelo Federado Final (IFC): Arquivo único leve para visualização em obra",
                    "Planilhas de Quantitativos: Listas de materiais 'Prego e Parafuso'"
                ]
            }
        }
    ],
    
    risks: [
        {
            id: 1,
            title: "Definição do BEP Tardia",
            fullTitle: "BIM Execution Plan",
            level: "high",
            description: "Se os projetistas complementares entrarem em janeiro sem saber exatamente a versão do software, o ponto base (coordenadas) ou a nomenclatura de arquivos.",
            impact: "Perda de 2 a 3 semanas refazendo modelos que não se 'encaixam'.",
            mitigation: null,
            icon: "📋"
        },
        {
            id: 2,
            title: "Alterações de Layout Tardias",
            fullTitle: "Laboratórios SENAI",
            level: "high",
            description: "O SENAI possui equipamentos específicos (tornos, bancadas didáticas). Mudar o layout de um laboratório na fase de Executivo no BIM é custoso, pois exige re-rota de todas as tubulações modeladas em 3D.",
            impact: "Retrabalho em cascata (Arquitetura → Estrutura → Instalações). Atraso de 1 mês por alteração significativa.",
            mitigation: null,
            icon: "🔧"
        },
        {
            id: 3,
            title: "Interoperabilidade",
            fullTitle: "IFC vs Nativo",
            level: "medium",
            description: "Se a arquitetura for em um software (ex: Archicad) e a estrutura em outro (ex: TQS/Eberick) e não houver um coordenador BIM experiente para gerenciar o IFC.",
            impact: "Erros de posicionamento e falhas na leitura de dados para orçamento.",
            mitigation: null,
            icon: "🔄"
        },
        {
            id: 4,
            title: "Aprovação Legal",
            fullTitle: "Luís Eduardo Magalhães",
            level: "medium",
            description: "A morosidade da prefeitura ou exigências específicas do loteamento (Lea Cordeiro) podem travar a transição do Básico para o Executivo.",
            impact: "Atraso variável dependendo da prefeitura.",
            mitigation: "Protocolar o projeto legal assim que o Anteprojeto estiver validado, rodando em paralelo com o desenvolvimento do Básico.",
            icon: "🏛️"
        }
    ],
    
    effortData: [
        { month: "Jan", arq: 100, est: 20, mep: 10, activity: "Congelamento Arquitetônico" },
        { month: "Fev", arq: 60, est: 90, mep: 40, activity: "Estrutura define o esqueleto" },
        { month: "Mar", arq: 50, est: 50, mep: 80, activity: "Guerra dos Shafts" },
        { month: "Abr", arq: 40, est: 30, mep: 70, activity: "Foco em aprovação e dados" },
        { month: "Mai", arq: 40, est: 30, mep: 60, activity: "Refinamento de projeto" },
        { month: "Jun", arq: 60, est: 20, mep: 50, activity: "Início da geração de pranchas" },
        { month: "Jul", arq: 80, est: 10, mep: 40, activity: "Detalhamento Arquitetônico fino" },
        { month: "Ago", arq: 90, est: 5, mep: 20, activity: "Fechamento de Arquivos" }
    ],
    
    months: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set"]
};

// ===================================
// INICIALIZAÇÃO
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    initTimeline();
    initPhases();
    initRisks();
    initEffortChart();
    initDeliverables();
    initFilters();
    initAnimations();
});

// ===================================
// TIMELINE
// ===================================

function initTimeline() {
    const monthsContainer = document.getElementById('timeline-months');
    const timelineBody = document.getElementById('timeline-body');
    
    // Render months header
    let monthsHTML = '<div class="timeline-month">Fase</div>';
    projectData.months.forEach(month => {
        monthsHTML += `<div class="timeline-month">${month}</div>`;
    });
    monthsContainer.innerHTML = monthsHTML;
    
    // Render timeline bars
    const phaseRanges = [
        { name: "1. Anteprojeto", start: 0, end: 2, class: "fase1" },
        { name: "2. Projeto Básico", start: 2, end: 5, class: "fase2" },
        { name: "3. Projeto Executivo", start: 6, end: 8, class: "fase3" }
    ];
    
    let bodyHTML = '';
    phaseRanges.forEach(phase => {
        bodyHTML += `
            <div class="timeline-row">
                <div class="timeline-label">${phase.name}</div>
                <div class="timeline-bar-container">
                    ${projectData.months.map((month, index) => {
                        if (index >= phase.start && index <= phase.end) {
                            const phaseData = projectData.phases[phaseRanges.indexOf(phase)];
                            return `
                                <div class="timeline-bar ${phase.class}">
                                    <div class="timeline-bar-tooltip">
                                        ${phaseData.duration}<br>
                                        ${phaseData.startDate} - ${phaseData.endDate}
                                    </div>
                                </div>
                            `;
                        }
                        return '<div></div>';
                    }).join('')}
                </div>
            </div>
        `;
    });
    timelineBody.innerHTML = bodyHTML;
}

// ===================================
// PHASE CARDS
// ===================================

function initPhases() {
    const phasesGrid = document.getElementById('phases-grid');
    
    let phasesHTML = '';
    projectData.phases.forEach(phase => {
        phasesHTML += `
            <div class="phase-card fase${phase.id}" data-phase="${phase.id}">
                <div class="phase-card-header" onclick="togglePhase(${phase.id})">
                    <div class="phase-number">${phase.id}</div>
                    <div class="phase-info">
                        <h3>${phase.name}</h3>
                        <p>${phase.lod} • ${phase.duration}</p>
                    </div>
                    <div class="phase-dates">
                        <div class="phase-date">
                            <span class="phase-date-label">Início</span>
                            <span class="phase-date-value">${phase.startDate}</span>
                        </div>
                        <div class="phase-date">
                            <span class="phase-date-label">Término</span>
                            <span class="phase-date-value">${phase.endDate}</span>
                        </div>
                    </div>
                    <button class="phase-toggle">▼</button>
                </div>
                <div class="phase-card-body">
                    <div class="phase-content">
                        <div class="phase-section">
                            <p style="margin-bottom: 1rem; color: var(--color-text-secondary);">${phase.description}</p>
                            <p style="font-weight: 600; color: var(--color-text);">${phase.focus}</p>
                        </div>
                        
                        <div class="phase-section">
                            <div class="phase-section-title">🏠 Arquitetura</div>
                            <div class="phase-deliverables">
                                ${phase.deliverables.arquitetura.map(d => `
                                    <div class="deliverable-item">
                                        <div class="deliverable-icon arq">📐</div>
                                        <span>${d}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        
                        <div class="phase-section">
                            <div class="phase-section-title">🏗️ Estrutura</div>
                            <div class="phase-deliverables">
                                ${phase.deliverables.estrutura.map(d => `
                                    <div class="deliverable-item">
                                        <div class="deliverable-icon est">🔩</div>
                                        <span>${d}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        
                        <div class="phase-section">
                            <div class="phase-section-title">⚡ Instalações (MEP)</div>
                            <div class="phase-deliverables">
                                ${phase.deliverables.mep.map(d => `
                                    <div class="deliverable-item">
                                        <div class="deliverable-icon mep">🔌</div>
                                        <span>${d}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        
                        <div class="phase-section">
                            <div class="phase-section-title">📊 Coordenação BIM</div>
                            <div class="phase-deliverables">
                                ${phase.deliverables.geral.map(d => `
                                    <div class="deliverable-item">
                                        <div class="deliverable-icon bim">📁</div>
                                        <span>${d}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    phasesGrid.innerHTML = phasesHTML;
}

function togglePhase(phaseId) {
    const card = document.querySelector(`.phase-card[data-phase="${phaseId}"]`);
    card.classList.toggle('expanded');
}

// ===================================
// RISK MATRIX
// ===================================

function initRisks() {
    const risksGrid = document.getElementById('risks-grid');
    
    let risksHTML = '';
    projectData.risks.forEach(risk => {
        risksHTML += `
            <div class="risk-card ${risk.level}">
                <div class="risk-header">
                    <div class="risk-icon">${risk.icon}</div>
                    <div>
                        <h4 class="risk-title">${risk.title}</h4>
                        <span class="risk-badge">${risk.level === 'high' ? 'Alto Risco' : risk.level === 'medium' ? 'Médio Risco' : 'Baixo Risco'}</span>
                    </div>
                </div>
                <p class="risk-description">${risk.description}</p>
                <div class="risk-impact">
                    <div class="risk-impact-label">⚡ Impacto</div>
                    <div class="risk-impact-value">${risk.impact}</div>
                </div>
                ${risk.mitigation ? `
                    <div class="risk-mitigation">
                        <div class="risk-mitigation-label">✅ Mitigação</div>
                        <p class="risk-mitigation-text">${risk.mitigation}</p>
                    </div>
                ` : ''}
            </div>
        `;
    });
    risksGrid.innerHTML = risksHTML;
}

// ===================================
// EFFORT CHART
// ===================================

function initEffortChart() {
    const chartContainer = document.getElementById('effort-chart');
    const maxValue = 150; // Max stacked value for scaling
    
    let chartHTML = '';
    projectData.effortData.forEach(data => {
        const total = data.arq + data.est + data.mep;
        const arqHeight = (data.arq / maxValue) * 200;
        const estHeight = (data.est / maxValue) * 200;
        const mepHeight = (data.mep / maxValue) * 200;
        
        chartHTML += `
            <div class="effort-bar-group">
                <div class="effort-bars" style="height: ${arqHeight + estHeight + mepHeight}px;">
                    <div class="effort-bar arq" style="height: ${arqHeight}px;" title="Arquitetura: ${data.arq}%"></div>
                    <div class="effort-bar est" style="height: ${estHeight}px;" title="Estrutura: ${data.est}%"></div>
                    <div class="effort-bar mep" style="height: ${mepHeight}px;" title="MEP: ${data.mep}%"></div>
                </div>
                <div class="effort-month">${data.month}</div>
                <div class="effort-activity">${data.activity}</div>
            </div>
        `;
    });
    chartContainer.innerHTML = chartHTML;
}

// ===================================
// DELIVERABLES
// ===================================

function initDeliverables() {
    const container = document.getElementById('deliverables-container');
    
    const deliverableCards = [
        {
            phase: "anteprojeto",
            phaseLabel: "Fase 1 - Anteprojeto",
            discipline: "Arquitetura",
            icon: "🏠",
            iconClass: "arq",
            items: projectData.phases[0].deliverables.arquitetura
        },
        {
            phase: "anteprojeto",
            phaseLabel: "Fase 1 - Anteprojeto",
            discipline: "Estrutura",
            icon: "🏗️",
            iconClass: "est",
            items: projectData.phases[0].deliverables.estrutura
        },
        {
            phase: "anteprojeto",
            phaseLabel: "Fase 1 - Anteprojeto",
            discipline: "Instalações (MEP)",
            icon: "⚡",
            iconClass: "mep",
            items: projectData.phases[0].deliverables.mep
        },
        {
            phase: "basico",
            phaseLabel: "Fase 2 - Projeto Básico",
            discipline: "Arquitetura",
            icon: "🏠",
            iconClass: "arq",
            items: projectData.phases[1].deliverables.arquitetura
        },
        {
            phase: "basico",
            phaseLabel: "Fase 2 - Projeto Básico",
            discipline: "Estrutura",
            icon: "🏗️",
            iconClass: "est",
            items: projectData.phases[1].deliverables.estrutura
        },
        {
            phase: "basico",
            phaseLabel: "Fase 2 - Projeto Básico",
            discipline: "Instalações (MEP)",
            icon: "⚡",
            iconClass: "mep",
            items: projectData.phases[1].deliverables.mep
        },
        {
            phase: "executivo",
            phaseLabel: "Fase 3 - Projeto Executivo",
            discipline: "Arquitetura",
            icon: "🏠",
            iconClass: "arq",
            items: projectData.phases[2].deliverables.arquitetura
        },
        {
            phase: "executivo",
            phaseLabel: "Fase 3 - Projeto Executivo",
            discipline: "Estrutura",
            icon: "🏗️",
            iconClass: "est",
            items: projectData.phases[2].deliverables.estrutura
        },
        {
            phase: "executivo",
            phaseLabel: "Fase 3 - Projeto Executivo",
            discipline: "Instalações (MEP)",
            icon: "⚡",
            iconClass: "mep",
            items: projectData.phases[2].deliverables.mep
        }
    ];
    
    let html = '';
    deliverableCards.forEach(card => {
        html += `
            <div class="deliverable-card" data-phase="${card.phase}">
                <div class="deliverable-card-header">
                    <div class="deliverable-card-icon ${card.iconClass}">${card.icon}</div>
                    <div>
                        <h4 class="deliverable-card-title">${card.discipline}</h4>
                        <span class="deliverable-card-phase">${card.phaseLabel}</span>
                    </div>
                </div>
                <ul class="deliverable-list">
                    ${card.items.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
        `;
    });
    container.innerHTML = html;
}

// ===================================
// FILTERS
// ===================================

function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter cards
            const filter = btn.dataset.filter;
            const cards = document.querySelectorAll('.deliverable-card');
            
            cards.forEach(card => {
                if (filter === 'all' || card.dataset.phase === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

// ===================================
// ANIMATIONS
// ===================================

function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements
    const elementsToAnimate = document.querySelectorAll(
        '.phase-card, .risk-card, .deliverable-card, .effort-bar-group'
    );
    
    elementsToAnimate.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animationDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
}
