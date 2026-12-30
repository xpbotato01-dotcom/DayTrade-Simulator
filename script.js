window.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEY = 'day_trade_sim_save_v6';

    const telaInicial = document.getElementById('tela-inicial');
    const telaJogo = document.getElementById('tela-jogo');
    const inicialSaveInfo = document.getElementById('inicial-save-info');
    const btnJogar = document.getElementById('btn-jogar');

    const canvas = document.getElementById('grafico');
    const ctx = canvas ? canvas.getContext('2d') : null;

    const elSaldo = document.getElementById('saldo');
    const elAcoes = document.getElementById('acoes');
    const elDivida = document.getElementById('divida');
    const elPatrimonio = document.getElementById('patrimonio');
    const elPreco = document.getElementById('preco');
    const elVariacao = document.getElementById('variacao');
    const elTaxaTurno = document.getElementById('taxa-turno');
    const elMaxima = document.getElementById('maxima');
    const elMinima = document.getElementById('minima');
    const elBadgeCompra = document.getElementById('badge-compra');
    const elBadgeAposta = document.getElementById('badge-aposta');

    const elNoticiaTag = document.getElementById('noticia-tag');
    const elNoticiaTexto = document.getElementById('noticia-texto');
    const elNoticiaRestante = document.getElementById('noticia-restante');
    const elAvisoSaldo = document.getElementById('aviso-saldo');

    const elPainelLucro = document.getElementById('painel-lucro');
    const elLucroBruto = document.getElementById('lucro-bruto');
    const elTurnosSegurados = document.getElementById('turnos-segurados');
    const elCustoTurnos = document.getElementById('custo-turnos');
    const elLucroLiquido = document.getElementById('lucro-liquido');

    const btnModoTrade = document.getElementById('modo-trade');
    const btnModoAposta = document.getElementById('modo-aposta');
    const btnToggleRank = document.getElementById('toggle-rank');
    const modalRank = document.getElementById('modal-rank');
    const fecharRank = document.getElementById('fechar-rank');
    const rankResumo = document.getElementById('rank-resumo');
    const listaRank = document.getElementById('lista-rank');

    const modalFim = document.getElementById('modal-fim');
    const fimBadge = document.getElementById('fim-badge');
    const tituloFim = document.getElementById('titulo-fim');
    const fimTexto = document.getElementById('fim-texto');
    const fimContinuar = document.getElementById('fim-continuar');
    const fimReiniciar = document.getElementById('fim-reiniciar');

    const btnToggleEmprestimo = document.getElementById('toggle-emprestimo');
    const menuEmprestimo = document.getElementById('menu-emprestimo');
    const statusEmprestimo = document.getElementById('status-emprestimo');
    const btnQuitarDivida = document.getElementById('quitar-divida');
    const btnReiniciar = document.getElementById('reiniciar');

    const areaTrade = document.getElementById('area-trade');
    const areaAposta = document.getElementById('area-aposta');
    const btnComprar = document.getElementById('comprar');
    const btnVender = document.getElementById('vender');
    const btnTickTrade = document.getElementById('tick-trade');

    const inputValorAposta = document.getElementById('valor-aposta');
    const btnApostarAcima = document.getElementById('apostar-acima');
    const btnApostarAbaixo = document.getElementById('apostar-abaixo');
    const btnTickAposta = document.getElementById('tick-aposta');

    const tutorialOverlay = document.getElementById('tutorial-overlay');
    const tutorialBalao = document.getElementById('tutorial-balao');
    const tutorialPasso = document.getElementById('tutorial-passo');
    const tutorialTitulo = document.getElementById('tutorial-titulo');
    const tutorialTexto = document.getElementById('tutorial-texto');
    const tutorialVoltar = document.getElementById('tutorial-voltar');
    const tutorialProximo = document.getElementById('tutorial-proximo');
    const tutorialPular = document.getElementById('tutorial-pular');

    const maxHistorico = 240;
    const espacoGrade = 32;
    const precoInicial = 10.0;
    const precoJusto = 10.0;
    const CUSTO_TURNO = 0.1;
    const TICKS_APOSTA = 5;
    const ACOES_INICIAIS = 0;
    const JUROS_EMPRESTIMO = 0.1;

    const BALOES_TUTORIAL = [
        {
            alvo: 'topo-jogo',
            titulo: 'Boas-vindas ao simulador!',
            texto: 'Você começa com R$ 100,00 de patrimônio. Sua missão é passar por 100 jogadores até chegar ao #1, que tem R$ 10.000,00.'
        },
        {
            alvo: 'feed-noticia',
            titulo: 'Notícias e setinha no gráfico',
            texto: 'Aqui aparece o sentido provável (↗ ALTA ou ↘ BAIXA), se a força é Baixa ou Grande e quantos dias aproximados o efeito dura.'
        },
        {
            alvo: 'grafico-wrap',
            titulo: 'Gráfico com câmera automática',
            texto: 'Quando a linha avança, o gráfico acompanha sozinho e mostra sua compra média (azul) ou aposta ativa (amarela).'
        },
        {
            alvo: 'barra-modos',
            titulo: 'Modos, Rank e Empréstimo',
            texto: 'Alterne entre Trade e Aposta, abra o Rank para ver o Top 1 ou pegue empréstimo (com 10% de juros e 1 por vez).'
        },
        {
            alvo: 'area-trade',
            titulo: 'Ticks e taxa de R$ 0,10',
            texto: 'Cada Simular Tick avança o mercado e cobra R$ 0,10. Se seu saldo chegar a R$ 0,00, o tick trava e avisa.'
        },
        {
            alvo: 'reiniciar',
            titulo: 'Auto-save e Reiniciar',
            texto: 'Seu progresso salva sozinho. Este tutorial só aparece em save novo, e o Reiniciar pede confirmação duas vezes.'
        }
    ];

    const RANK_BOTS = (() => {
        const nomes = [
            'Lucas', 'Mariana', 'Rafael', 'Camila', 'Thiago', 'Beatriz', 'Gustavo', 'Larissa', 'Felipe', 'Juliana',
            'Bruno', 'Amanda', 'Diego', 'Fernanda', 'Matheus', 'Patrícia', 'Eduardo', 'Letícia', 'André', 'Gabriela',
            'Henrique', 'Carolina', 'Rodrigo', 'Isabela', 'Vinícius', 'Natália', 'Leonardo', 'Sofia', 'Caio', 'Clara'
        ];
        const sobrenomes = [
            'Silva', 'Santos', 'Oliveira', 'Souza', 'Lima', 'Pereira', 'Costa', 'Carvalho', 'Almeida', 'Ferreira'
        ];
        const bots = [];
        for (let i = 0; i < 100; i += 1) {
            const rankNum = i + 1;
            const nome = nomes[(i * 7) % nomes.length];
            const sobrenome = sobrenomes[(i * 3 + Math.floor(i / 10)) % sobrenomes.length];
            const t = (99 - i) / 99;
            const patrimonioFixo = +(100 + Math.pow(t, 2.2) * 9900).toFixed(2);
            bots.push({
                id: `bot-${rankNum}`,
                nome: `${nome} ${sobrenome}`,
                patrimonio: patrimonioFixo
            });
        }
        return bots.sort((a, b) => b.patrimonio - a.patrimonio);
    })();

    const NOTICIAS = (() => {
        const sentidos = [
            { tipo: 'ALTA', seta: '↗', classe: 'alta', sinal: 1 },
            { tipo: 'BAIXA', seta: '↘', classe: 'baixa', sinal: -1 }
        ];
        const intensidades = [
            { nome: 'Baixa', biasMult: 0.011, volMult: 0.9 },
            { nome: 'Grande', biasMult: 0.028, volMult: 1.55 }
        ];
        const setores = [
            'Tech', 'Energia', 'Bancos', 'Varejo', 'Mineração', 'Agro', 'Saúde', 'Logística', 'Câmbio', 'Crédito'
        ];
        const eventos = [
            'divulga balanço trimestral',
            'revisa projeção de margem',
            'enfrenta greve de operadores',
            'anuncia recompra de ações',
            'recebe upgrade de rating',
            'sofre auditoria regulatória',
            'fecha contrato recorde',
            'reporta gargalo na cadeia',
            'lança produto com alta demanda',
            'enfrenta aperto de liquidez'
        ];

        const lista = [];
        for (let i = 0; i < 500; i += 1) {
            const s = sentidos[i % sentidos.length];
            const inten = intensidades[(i * 3 + Math.floor(i / 2)) % intensidades.length];
            const duracaoTicks = 2 + ((i * 7) % 11);
            const diasAprox = Math.max(1, Math.round(duracaoTicks / 2));
            const setor = setores[i % setores.length];
            const evento = eventos[(i * 11) % eventos.length];
            const id = String(i + 1).padStart(3, '0');

            lista.push({
                id: i + 1,
                tipo: s.tipo,
                seta: s.seta,
                classe: s.classe,
                intensidade: inten.nome,
                diasAprox,
                duracaoTicks,
                bias: s.sinal * inten.biasMult,
                volMult: inten.volMult,
                manchete: `[#${id}] ${setor}: ${evento}`
            });
        }
        return lista;
    })();

    let possuiSaveExistente = false;
    let tutorialConcluido = false;
    let indiceTutorial = 0;
    let vitoriaReconhecida = false;
    let falenciaReconhecida = false;

    let modoAtual = 'trade';
    let saldo = 100.0;
    let acoes = ACOES_INICIAIS;
    let divida = 0.0;

    let custoTotalCompras = +(ACOES_INICIAIS * precoInicial).toFixed(2);
    let precoCompraRef = ACOES_INICIAIS > 0 ? precoInicial : null;
    let turnosSegurados = 0;
    let custoTurnosAcumulado = 0;

    let precoAtual = precoInicial;
    let precoAnterior = precoInicial;
    let maxima = precoInicial;
    let minima = precoInicial;

    let apostaAtiva = null;
    let noticiaAtiva = null;

    let tendencia = 0;
    let ticksDeTendencia = 0;
    let historico = [precoInicial, precoInicial];

    let confirmandoReset = false;
    let resetTimer = null;
    let avisoTimer = null;

    let larguraCss = 600;
    let alturaCss = 300;

    function calcularPatrimonio() {
        return saldo + acoes * precoAtual - divida;
    }

    function obterNoticiaPorId(id) {
        return NOTICIAS.find((n) => n.id === id) || null;
    }

    function salvarEstado() {
        try {
            const payload = {
                tutorialConcluido: true,
                vitoriaReconhecida,
                falenciaReconhecida,
                modoAtual,
                saldo,
                acoes,
                divida,
                custoTotalCompras,
                precoCompraRef,
                turnosSegurados,
                custoTurnosAcumulado,
                precoAtual,
                precoAnterior,
                maxima,
                minima,
                apostaAtiva,
                noticiaAtiva,
                tendencia,
                ticksDeTendencia,
                historico: historico.slice(-maxHistorico)
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
            possuiSaveExistente = true;
        } catch {
            // Ignora falhas de quota/privacidade
        }
    }

    function carregarEstado() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                possuiSaveExistente = false;
                tutorialConcluido = false;
                return;
            }
            const data = JSON.parse(raw);
            if (!data || typeof data !== 'object') {
                possuiSaveExistente = false;
                tutorialConcluido = false;
                return;
            }

            possuiSaveExistente = true;
            tutorialConcluido = Boolean(data.tutorialConcluido);
            vitoriaReconhecida = Boolean(data.vitoriaReconhecida);
            falenciaReconhecida = Boolean(data.falenciaReconhecida);

            if (data.modoAtual === 'trade' || data.modoAtual === 'aposta') modoAtual = data.modoAtual;
            if (typeof data.saldo === 'number' && Number.isFinite(data.saldo)) saldo = data.saldo;
            if (typeof data.acoes === 'number' && Number.isFinite(data.acoes)) acoes = Math.max(0, Math.floor(data.acoes));
            if (typeof data.divida === 'number' && Number.isFinite(data.divida)) divida = Math.max(0, data.divida);

            custoTotalCompras = typeof data.custoTotalCompras === 'number' ? data.custoTotalCompras : 0;
            precoCompraRef = typeof data.precoCompraRef === 'number' ? data.precoCompraRef : null;
            turnosSegurados = typeof data.turnosSegurados === 'number' ? data.turnosSegurados : 0;
            custoTurnosAcumulado = typeof data.custoTurnosAcumulado === 'number' ? data.custoTurnosAcumulado : 0;

            if (typeof data.precoAtual === 'number') precoAtual = data.precoAtual;
            if (typeof data.precoAnterior === 'number') precoAnterior = data.precoAnterior;
            if (typeof data.maxima === 'number') maxima = data.maxima;
            if (typeof data.minima === 'number') minima = data.minima;

            apostaAtiva = data.apostaAtiva && typeof data.apostaAtiva === 'object' ? data.apostaAtiva : null;
            noticiaAtiva = data.noticiaAtiva && typeof data.noticiaAtiva === 'object' ? data.noticiaAtiva : null;
            tendencia = typeof data.tendencia === 'number' ? data.tendencia : 0;
            ticksDeTendencia = typeof data.ticksDeTendencia === 'number' ? data.ticksDeTendencia : 0;

            if (Array.isArray(data.historico) && data.historico.length >= 2) {
                historico = data.historico.filter((n) => typeof n === 'number' && Number.isFinite(n)).slice(-maxHistorico);
                if (historico.length < 2) historico = [precoInicial, precoAtual];
            }
        } catch {
            possuiSaveExistente = false;
            tutorialConcluido = false;
        }
    }

    function atualizarInfoInicial() {
        if (!inicialSaveInfo) return;
        inicialSaveInfo.textContent = possuiSaveExistente
            ? 'Save encontrado: seu progresso será carregado sem tutorial.'
            : 'Save novo: tutorial guiado incluído.';
    }

    function posicionarBalaoTutorial(alvoId) {
        if (!tutorialBalao) return;
        const alvo = document.getElementById(alvoId);
        const margem = 16;
        const balaoW = Math.min(460, window.innerWidth - margem * 2);
        const balaoH = tutorialBalao.offsetHeight || 190;

        if (!alvo || telaJogo?.hidden) {
            tutorialBalao.style.left = `${margem}px`;
            tutorialBalao.style.top = `${Math.max(margem, window.innerHeight - balaoH - margem)}px`;
            return;
        }

        const rect = alvo.getBoundingClientRect();
        let left = Math.min(Math.max(margem, rect.left), window.innerWidth - balaoW - margem);
        let top = rect.bottom + 12;
        if (top + balaoH > window.innerHeight - margem) {
            top = Math.max(margem, rect.top - balaoH - 12);
        }

        tutorialBalao.style.left = `${left}px`;
        tutorialBalao.style.top = `${top}px`;
    }

    function renderizarBalaoTutorial() {
        if (!tutorialOverlay) return;
        const item = BALOES_TUTORIAL[indiceTutorial] || BALOES_TUTORIAL[0];
        if (tutorialPasso) tutorialPasso.textContent = `Passo ${indiceTutorial + 1} de ${BALOES_TUTORIAL.length}`;
        if (tutorialTitulo) tutorialTitulo.textContent = item.titulo;
        if (tutorialTexto) tutorialTexto.textContent = item.texto;
        if (tutorialVoltar) tutorialVoltar.disabled = indiceTutorial === 0;
        if (tutorialProximo) {
            tutorialProximo.textContent = indiceTutorial === BALOES_TUTORIAL.length - 1 ? 'Concluir' : 'Próximo';
        }
        requestAnimationFrame(() => posicionarBalaoTutorial(item.alvo));
    }

    function abrirTutorialSeNovoSave() {
        if (possuiSaveExistente || tutorialConcluido || !tutorialOverlay) return;
        indiceTutorial = 0;
        tutorialOverlay.hidden = false;
        renderizarBalaoTutorial();
    }

    function fecharTutorial() {
        tutorialConcluido = true;
        if (tutorialOverlay) tutorialOverlay.hidden = true;
        salvarEstado();
    }

    function verificarCondicoesFim() {
        if (!modalFim || !tituloFim || !fimTexto || !fimBadge) return;
        const topo = RANK_BOTS[0]?.patrimonio ?? 10000;
        const patrimonio = calcularPatrimonio();

        if (!vitoriaReconhecida && patrimonio >= topo) {
            vitoriaReconhecida = true;
            fimBadge.textContent = 'TOP 1 ALCANÇADO';
            tituloFim.textContent = 'Você chegou ao topo!';
            fimTexto.textContent = `Seu patrimônio chegou a R$ ${patrimonio.toFixed(2)}. Você pode continuar operando ou reiniciar.`;
            modalFim.hidden = false;
            salvarEstado();
            return;
        }

        if (!falenciaReconhecida && saldo <= 0 && acoes === 0 && divida > 0) {
            falenciaReconhecida = true;
            fimBadge.textContent = 'FALÊNCIA';
            tituloFim.textContent = 'Sem caixa e com dívida';
            fimTexto.textContent = `Você ficou sem saldo e sem ações, com R$ ${divida.toFixed(2)} de dívida. Reinicie para tentar de novo.`;
            modalFim.hidden = false;
            salvarEstado();
        }
    }

    function mostrarAvisoSaldo(mensagem = 'Você não tem dinheiro suficiente para rodar o tick.') {
        if (!elAvisoSaldo) return;
        elAvisoSaldo.textContent = mensagem;
        elAvisoSaldo.hidden = false;
        if (avisoTimer) clearTimeout(avisoTimer);
        avisoTimer = setTimeout(() => {
            elAvisoSaldo.hidden = true;
        }, 3000);
    }

    function esconderAvisoSaldo() {
        if (!elAvisoSaldo) return;
        elAvisoSaldo.hidden = true;
        if (avisoTimer) {
            clearTimeout(avisoTimer);
            avisoTimer = null;
        }
    }

    function resetarConfirmacaoVisual() {
        confirmandoReset = false;
        if (resetTimer) {
            clearTimeout(resetTimer);
            resetTimer = null;
        }
        if (btnReiniciar) {
            btnReiniciar.textContent = 'Reiniciar';
            btnReiniciar.classList.remove('confirmando');
        }
    }

    function reiniciarJogo() {
        localStorage.removeItem(STORAGE_KEY);
        possuiSaveExistente = false;
        tutorialConcluido = false;
        vitoriaReconhecida = false;
        falenciaReconhecida = false;

        modoAtual = 'trade';
        saldo = 100.0;
        acoes = ACOES_INICIAIS;
        divida = 0.0;
        custoTotalCompras = +(ACOES_INICIAIS * precoInicial).toFixed(2);
        precoCompraRef = ACOES_INICIAIS > 0 ? precoInicial : null;
        turnosSegurados = 0;
        custoTurnosAcumulado = 0;
        precoAtual = precoInicial;
        precoAnterior = precoInicial;
        maxima = precoInicial;
        minima = precoInicial;
        apostaAtiva = null;
        noticiaAtiva = null;
        tendencia = 0;
        ticksDeTendencia = 0;
        historico = [precoInicial, precoInicial];

        if (modalFim) modalFim.hidden = true;
        esconderAvisoSaldo();
        resetarConfirmacaoVisual();
        definirMenuEmprestimo(false);
        definirModalRank(false);
        definirModo('trade');
        atualizarInfoInicial();
        desenharGrafico();

        if (telaInicial && telaJogo) {
            telaJogo.hidden = true;
            telaInicial.hidden = false;
        }
    }

    function formatarMoeda(valor, comSinal = false) {
        const abs = Math.abs(valor).toFixed(2);
        if (comSinal) return `${valor >= 0 ? '+' : '-'}R$ ${abs}`;
        return `${valor < 0 ? '-' : ''}R$ ${abs}`;
    }

    function definirMenuEmprestimo(aberto) {
        if (!menuEmprestimo || !btnToggleEmprestimo) return;
        menuEmprestimo.hidden = !aberto;
        btnToggleEmprestimo.setAttribute('aria-expanded', String(aberto));
    }

    function renderizarRank() {
        if (!listaRank || !rankResumo) return;
        const patrimonioJogador = calcularPatrimonio();

        const combinados = [
            ...RANK_BOTS.map((b) => ({ ...b, isJogador: false })),
            { id: 'jogador', nome: 'Você', patrimonio: patrimonioJogador, isJogador: true }
        ].sort((a, b) => b.patrimonio - a.patrimonio);

        const posJogador = combinados.findIndex((item) => item.isJogador) + 1;
        const topo = RANK_BOTS[0]?.patrimonio ?? 10000;
        rankResumo.textContent = posJogador === 1
            ? 'Você está no #1! Topo alcançado.'
            : `Sua posição: #${posJogador} · Meta Top 1: R$ ${topo.toFixed(2)}`;

        listaRank.innerHTML = '';
        combinados.slice(0, 101).forEach((item, idx) => {
            const li = document.createElement('li');
            li.className = item.isJogador ? 'rank-item jogador' : 'rank-item';
            li.innerHTML = `
                <span class="rank-pos">#${idx + 1}</span>
                <span class="rank-nome">${item.nome}</span>
                <span class="rank-valor">R$ ${item.patrimonio.toFixed(2)}</span>
            `;
            listaRank.appendChild(li);
        });
    }

    function definirModalRank(aberto) {
        if (!modalRank || !btnToggleRank) return;
        modalRank.hidden = !aberto;
        btnToggleRank.setAttribute('aria-expanded', String(aberto));
        if (aberto) renderizarRank();
    }

    function definirModo(novoModo) {
        modoAtual = novoModo;
        const isTrade = modoAtual === 'trade';

        btnModoTrade?.classList.toggle('ativo', isTrade);
        btnModoAposta?.classList.toggle('ativo', !isTrade);

        if (areaTrade) areaTrade.hidden = !isTrade;
        if (areaAposta) areaAposta.hidden = isTrade;

        if (btnComprar) btnComprar.hidden = !isTrade;
        if (btnVender) btnVender.hidden = !isTrade;

        atualizarTela();
    }

    function ajustarCanvas() {
        if (!canvas || !ctx) return;
        const rect = canvas.getBoundingClientRect();
        larguraCss = Math.max(300, Math.floor(rect.width || window.innerWidth - 40));
        alturaCss = Math.max(210, Math.floor(rect.height || 300));

        const dpr = window.devicePixelRatio || 1;
        canvas.width = Math.floor(larguraCss * dpr);
        canvas.height = Math.floor(alturaCss * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function atualizarFeedNoticia() {
        if (!elNoticiaTag || !elNoticiaTexto || !elNoticiaRestante) return;

        const ativa = noticiaAtiva ? obterNoticiaPorId(noticiaAtiva.noticiaId) : null;
        if (!ativa || !noticiaAtiva) {
            elNoticiaTag.className = 'noticia-tag neutra';
            elNoticiaTag.textContent = '[— | Sem sinal | ~0d]';
            elNoticiaTexto.textContent = 'Nenhuma notícia ativa no momento. Clique em Simular Tick.';
            elNoticiaRestante.textContent = '0/0 ticks';
            return;
        }

        elNoticiaTag.className = `noticia-tag ${ativa.classe}`;
        elNoticiaTag.textContent = `${ativa.seta} ${ativa.tipo} · Intensidade ${ativa.intensidade} · ~${ativa.diasAprox}d`;
        elNoticiaTexto.textContent = ativa.manchete;
        elNoticiaRestante.textContent = `${noticiaAtiva.ticksRestantes}/${noticiaAtiva.duracaoTotal} ticks`;
    }

    function atualizarBadgeCompra() {
        if (!elBadgeCompra) return;
        if (acoes > 0 && precoCompraRef !== null) {
            elBadgeCompra.hidden = false;
            elBadgeCompra.textContent = `Compra média: R$ ${precoCompraRef.toFixed(2)}`;
        } else {
            elBadgeCompra.hidden = true;
        }
    }

    function atualizarBadgeAposta() {
        if (!elBadgeAposta) return;
        if (apostaAtiva) {
            elBadgeAposta.hidden = false;
            const dirTexto = apostaAtiva.direcao === 'acima' ? 'ACIMA' : 'ABAIXO';
            elBadgeAposta.textContent = `Aposta ${dirTexto} @ R$ ${apostaAtiva.precoBase.toFixed(2)} (${apostaAtiva.ticksRestantes} ticks)`;
        } else {
            elBadgeAposta.hidden = true;
        }
    }

    function atualizarPainelLucro() {
        if (!elPainelLucro) return;
        if (acoes <= 0 || precoCompraRef === null) {
            elPainelLucro.hidden = true;
            return;
        }

        elPainelLucro.hidden = false;
        const lucroBruto = (precoAtual - precoCompraRef) * acoes;
        const lucroLiquido = lucroBruto - custoTurnosAcumulado;

        if (elLucroBruto) {
            elLucroBruto.textContent = formatarMoeda(lucroBruto, true);
            elLucroBruto.className = lucroBruto >= 0 ? 'alta' : 'baixa';
        }
        if (elTurnosSegurados) elTurnosSegurados.textContent = String(turnosSegurados);
        if (elCustoTurnos) {
            elCustoTurnos.textContent = `-R$ ${custoTurnosAcumulado.toFixed(2)}`;
            elCustoTurnos.className = 'baixa';
        }
        if (elLucroLiquido) {
            elLucroLiquido.textContent = formatarMoeda(lucroLiquido, true);
            elLucroLiquido.className = lucroLiquido >= 0 ? 'alta' : 'baixa';
        }
    }

    function atualizarEmprestimoUI() {
        if (statusEmprestimo) {
            statusEmprestimo.textContent = divida > 0
                ? `Dívida ativa: R$ ${divida.toFixed(2)} (quite antes de pegar outro)`
                : 'Sem empréstimo ativo (10% de juros).';
        }
        document.querySelectorAll('.emp-btn').forEach((btn) => {
            btn.disabled = divida > 0;
        });
        if (btnQuitarDivida) {
            btnQuitarDivida.disabled = divida <= 0 || saldo <= 0;
        }
    }

    function atualizarTela() {
        const patrimonio = calcularPatrimonio();
        const variacao = precoAnterior > 0 ? ((precoAtual - precoAnterior) / precoAnterior) * 100 : 0;

        if (elSaldo) elSaldo.textContent = saldo.toFixed(2);
        if (elAcoes) elAcoes.textContent = String(acoes);
        if (elDivida) elDivida.textContent = divida.toFixed(2);
        if (elPatrimonio) elPatrimonio.textContent = patrimonio.toFixed(2);
        if (elPreco) elPreco.textContent = precoAtual.toFixed(2);
        if (elTaxaTurno) elTaxaTurno.textContent = `-R$ ${CUSTO_TURNO.toFixed(2)}`;
        if (elMaxima) elMaxima.textContent = maxima.toFixed(2);
        if (elMinima) elMinima.textContent = minima.toFixed(2);

        if (elVariacao) {
            elVariacao.textContent = `${variacao >= 0 ? '+' : ''}${variacao.toFixed(2)}%`;
            elVariacao.className = variacao >= 0 ? 'alta' : 'baixa';
        }

        if (btnComprar) btnComprar.disabled = saldo < precoAtual;
        if (btnVender) btnVender.disabled = acoes <= 0;

        const valorInput = Number(inputValorAposta?.value || 0);
        const podeApostar = !apostaAtiva && valorInput > 0 && saldo >= valorInput;
        if (btnApostarAcima) btnApostarAcima.disabled = !podeApostar;
        if (btnApostarAbaixo) btnApostarAbaixo.disabled = !podeApostar;

        atualizarFeedNoticia();
        atualizarBadgeCompra();
        atualizarBadgeAposta();
        atualizarPainelLucro();
        atualizarEmprestimoUI();

        if (modalRank && !modalRank.hidden) {
            renderizarRank();
        }
    }

    function desenharGrafico() {
        if (!ctx || telaJogo?.hidden) return;
        ajustarCanvas();

        const w = larguraCss;
        const h = alturaCss;

        const janelaVisivel = 40;
        const anchorRatio = 0.65;
        const totalPontos = historico.length;
        const ultimoIndice = totalPontos - 1;
        const passoX = (w * anchorRatio) / Math.max(1, janelaVisivel - 1);

        const deslocamentoCamera = totalPontos > janelaVisivel
            ? (totalPontos - janelaVisivel) * passoX
            : 0;
        const offsetGradeX = -((deslocamentoCamera % espacoGrade + espacoGrade) % espacoGrade);

        ctx.fillStyle = '#09090b';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = offsetGradeX; x <= w; x += espacoGrade) {
            ctx.moveTo(x + 0.5, 0);
            ctx.lineTo(x + 0.5, h);
        }
        for (let y = 0; y <= h; y += espacoGrade) {
            ctx.moveTo(0, y + 0.5);
            ctx.lineTo(w, y + 0.5);
        }
        ctx.stroke();

        const inicioJanela = Math.max(0, totalPontos - janelaVisivel);
        const fatia = historico.slice(inicioJanela);

        const valoresEscala = [...fatia];
        if (acoes > 0 && precoCompraRef !== null) valoresEscala.push(precoCompraRef);
        if (apostaAtiva) valoresEscala.push(apostaAtiva.precoBase);

        let minVisivel = Math.min(...valoresEscala) * 0.95;
        let maxVisivel = Math.max(...valoresEscala) * 1.05;
        if (Math.abs(maxVisivel - minVisivel) < 0.05) {
            minVisivel = Math.max(0.5, precoAtual - 1);
            maxVisivel = precoAtual + 1;
        }

        const calcY = (valor) =>
            h - ((valor - minVisivel) / (maxVisivel - minVisivel)) * (h - 64) - 32;

        const calcX = (indiceGlobal) =>
            totalPontos <= janelaVisivel ? indiceGlobal * passoX : (indiceGlobal - inicioJanela) * passoX;

        if (acoes > 0 && precoCompraRef !== null) {
            const yCompra = calcY(precoCompraRef);
            ctx.save();
            ctx.setLineDash([7, 6]);
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(0, yCompra);
            ctx.lineTo(w, yCompra);
            ctx.stroke();

            ctx.setLineDash([]);
            ctx.fillStyle = '#7dd3fc';
            ctx.font = '12px monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`COMPRA R$ ${precoCompraRef.toFixed(2)}`, 12, Math.max(18, yCompra - 6));
            ctx.restore();
        }

        if (apostaAtiva) {
            const yBase = calcY(apostaAtiva.precoBase);
            ctx.save();
            ctx.setLineDash([4, 4]);
            ctx.strokeStyle = '#facc15';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, yBase);
            ctx.lineTo(w, yBase);
            ctx.stroke();

            ctx.setLineDash([]);
            ctx.fillStyle = '#fde047';
            ctx.font = '12px monospace';
            ctx.textAlign = 'left';
            ctx.fillText(
                `ALVO ${apostaAtiva.direcao.toUpperCase()} @ R$ ${apostaAtiva.precoBase.toFixed(2)}`,
                12,
                Math.min(h - 12, yBase + 16)
            );
            ctx.restore();
        }

        const corLinha = precoAtual >= precoAnterior ? '#22c55e' : '#ef4444';

        ctx.beginPath();
        ctx.strokeStyle = corLinha;
        ctx.lineWidth = 3;
        ctx.lineJoin = 'round';

        fatia.forEach((valor, i) => {
            const x = calcX(inicioJanela + i);
            const y = calcY(valor);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();

        const ultimoX = calcX(ultimoIndice);
        const ultimoY = calcY(precoAtual);
        ctx.beginPath();
        ctx.fillStyle = corLinha;
        ctx.arc(ultimoX, ultimoY, 5, 0, Math.PI * 2);
        ctx.fill();

        const ativa = noticiaAtiva ? obterNoticiaPorId(noticiaAtiva.noticiaId) : null;
        if (ativa) {
            const deltaY = ativa.tipo === 'ALTA' ? -26 : 26;
            const endX = Math.min(w - 18, ultimoX + 26);
            const endY = Math.max(20, Math.min(h - 20, ultimoY + deltaY));
            const corSeta = ativa.tipo === 'ALTA' ? '#22c55e' : '#ef4444';

            ctx.save();
            ctx.strokeStyle = corSeta;
            ctx.fillStyle = corSeta;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(ultimoX, ultimoY);
            ctx.lineTo(endX, endY);
            ctx.stroke();

            const angulo = Math.atan2(endY - ultimoY, endX - ultimoX);
            const cabeca = 8;
            ctx.beginPath();
            ctx.moveTo(endX, endY);
            ctx.lineTo(endX - cabeca * Math.cos(angulo - 0.45), endY - cabeca * Math.sin(angulo - 0.45));
            ctx.lineTo(endX - cabeca * Math.cos(angulo + 0.45), endY - cabeca * Math.sin(angulo + 0.45));
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
    }

    function sortearNoticiaSeNecessario() {
        if (noticiaAtiva && noticiaAtiva.ticksRestantes > 0) {
            return obterNoticiaPorId(noticiaAtiva.noticiaId);
        }

        if (Math.random() < 0.45) {
            const escolhida = NOTICIAS[Math.floor(Math.random() * NOTICIAS.length)];
            noticiaAtiva = {
                noticiaId: escolhida.id,
                ticksRestantes: escolhida.duracaoTicks,
                duracaoTotal: escolhida.duracaoTicks
            };
            return escolhida;
        }

        noticiaAtiva = null;
        return null;
    }

    function proximoRetornoMercado(noticiaAtual) {
        if (ticksDeTendencia <= 0) {
            ticksDeTendencia = 3 + Math.floor(Math.random() * 6);
            tendencia = (Math.random() - 0.5) * 0.032;
        }
        ticksDeTendencia -= 1;

        const distanciaMedia = (precoJusto - precoAtual) / precoJusto;
        const volMult = noticiaAtual ? noticiaAtual.volMult : 1.0;
        const bias = noticiaAtual ? noticiaAtual.bias : 0.0;

        const reversao = distanciaMedia * 0.14;
        const ruido = (Math.random() - 0.5) * 0.035 * volMult;
        const choqueRaro = Math.random() < 0.04 ? (Math.random() - 0.5) * 0.07 : 0;

        return tendencia + bias + reversao + ruido + choqueRaro;
    }

    function resolverApostaSeConcluida() {
        if (!apostaAtiva) return;

        apostaAtiva.ticksRestantes -= 1;
        if (apostaAtiva.ticksRestantes > 0) return;

        const acertou =
            (apostaAtiva.direcao === 'acima' && precoAtual > apostaAtiva.precoBase) ||
            (apostaAtiva.direcao === 'abaixo' && precoAtual < apostaAtiva.precoBase);

        if (acertou) {
            const retornoTotal = +(apostaAtiva.valor * 1.9).toFixed(2);
            saldo = +(saldo + retornoTotal).toFixed(2);
        }

        apostaAtiva = null;
    }

    function atualizarMercado() {
        if (saldo <= 0) {
            mostrarAvisoSaldo();
            verificarCondicoesFim();
            return;
        }
        esconderAvisoSaldo();

        const noticiaAtual = sortearNoticiaSeNecessario();

        precoAnterior = precoAtual;
        const retorno = proximoRetornoMercado(noticiaAtual);
        precoAtual = Math.max(1.0, +(precoAtual * (1 + retorno)).toFixed(2));

        if (precoAtual > maxima) maxima = precoAtual;
        if (precoAtual < minima) minima = precoAtual;

        historico.push(precoAtual);
        if (historico.length > maxHistorico) historico.shift();

        const desconto = Math.min(saldo, CUSTO_TURNO);
        saldo = +(saldo - desconto).toFixed(2);

        if (acoes > 0) {
            turnosSegurados += 1;
            custoTurnosAcumulado = +(custoTurnosAcumulado + desconto).toFixed(2);
        }

        if (noticiaAtiva) {
            noticiaAtiva.ticksRestantes -= 1;
            if (noticiaAtiva.ticksRestantes <= 0) {
                noticiaAtiva = null;
            }
        }

        resolverApostaSeConcluida();

        atualizarTela();
        salvarEstado();
        desenharGrafico();
        verificarCondicoesFim();
    }

    function iniciarAposta(direcao) {
        const valor = Number(inputValorAposta?.value || 0);
        if (apostaAtiva || valor <= 0 || saldo < valor) return;

        saldo = +(saldo - valor).toFixed(2);
        apostaAtiva = {
            direcao,
            valor: +valor.toFixed(2),
            precoBase: precoAtual,
            ticksRestantes: TICKS_APOSTA
        };

        esconderAvisoSaldo();
        atualizarTela();
        salvarEstado();
        desenharGrafico();
    }

    btnJogar?.addEventListener('click', () => {
        if (telaInicial && telaJogo) {
            telaInicial.hidden = true;
            telaJogo.hidden = false;
        }
        atualizarTela();
        desenharGrafico();
        abrirTutorialSeNovoSave();
    });

    fimContinuar?.addEventListener('click', () => {
        if (modalFim) modalFim.hidden = true;
    });
    fimReiniciar?.addEventListener('click', reiniciarJogo);

    tutorialVoltar?.addEventListener('click', () => {
        if (indiceTutorial > 0) {
            indiceTutorial -= 1;
            renderizarBalaoTutorial();
        }
    });

    tutorialProximo?.addEventListener('click', () => {
        if (indiceTutorial < BALOES_TUTORIAL.length - 1) {
            indiceTutorial += 1;
            renderizarBalaoTutorial();
        } else {
            fecharTutorial();
        }
    });

    tutorialPular?.addEventListener('click', fecharTutorial);

    btnModoTrade?.addEventListener('click', () => definirModo('trade'));
    btnModoAposta?.addEventListener('click', () => definirModo('aposta'));

    btnToggleRank?.addEventListener('click', () => definirModalRank(true));
    fecharRank?.addEventListener('click', () => definirModalRank(false));
    modalRank?.addEventListener('click', (event) => {
        if (event.target === modalRank) definirModalRank(false);
    });

    btnReiniciar?.addEventListener('click', () => {
        if (!confirmandoReset) {
            confirmandoReset = true;
            btnReiniciar.textContent = 'Confirmar Reset?';
            btnReiniciar.classList.add('confirmando');
            resetTimer = setTimeout(resetarConfirmacaoVisual, 4000);
            return;
        }
        reiniciarJogo();
    });

    btnToggleEmprestimo?.addEventListener('click', (event) => {
        event.stopPropagation();
        if (!menuEmprestimo) return;
        definirMenuEmprestimo(menuEmprestimo.hidden);
    });

    document.addEventListener('click', (event) => {
        if (!menuEmprestimo || menuEmprestimo.hidden) return;
        const alvo = event.target;
        if (alvo instanceof Node && !menuEmprestimo.contains(alvo) && alvo !== btnToggleEmprestimo) {
            definirMenuEmprestimo(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            definirMenuEmprestimo(false);
            definirModalRank(false);
            if (modalFim) modalFim.hidden = true;
            resetarConfirmacaoVisual();
        }
    });

    document.querySelectorAll('.emp-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            if (divida > 0) return;
            const valor = Number(btn.getAttribute('data-valor') || 0);
            if (valor <= 0) return;
            saldo = +(saldo + valor).toFixed(2);
            divida = +(valor * (1 + JUROS_EMPRESTIMO)).toFixed(2);
            falenciaReconhecida = false;
            esconderAvisoSaldo();
            atualizarTela();
            salvarEstado();
            definirMenuEmprestimo(false);
        });
    });

    btnQuitarDivida?.addEventListener('click', () => {
        if (divida <= 0 || saldo <= 0) return;
        const pagamento = Math.min(saldo, divida);
        saldo = +(saldo - pagamento).toFixed(2);
        divida = +(divida - pagamento).toFixed(2);
        atualizarTela();
        salvarEstado();
        definirMenuEmprestimo(false);
    });

    btnComprar?.addEventListener('click', () => {
        if (saldo >= precoAtual) {
            saldo = +(saldo - precoAtual).toFixed(2);
            acoes += 1;
            custoTotalCompras = +(custoTotalCompras + precoAtual).toFixed(2);
            precoCompraRef = +(custoTotalCompras / acoes).toFixed(2);
            esconderAvisoSaldo();
            atualizarTela();
            salvarEstado();
            desenharGrafico();
        }
    });

    btnVender?.addEventListener('click', () => {
        if (acoes > 0) {
            const precoMedio = precoCompraRef ?? precoAtual;
            saldo = +(saldo + precoAtual).toFixed(2);
            acoes -= 1;
            if (acoes === 0) {
                custoTotalCompras = 0;
                precoCompraRef = null;
                turnosSegurados = 0;
                custoTurnosAcumulado = 0;
            } else {
                custoTotalCompras = Math.max(0, +(custoTotalCompras - precoMedio).toFixed(2));
                precoCompraRef = +(custoTotalCompras / acoes).toFixed(2);
            }
            esconderAvisoSaldo();
            atualizarTela();
            salvarEstado();
            desenharGrafico();
            verificarCondicoesFim();
        }
    });

    btnApostarAcima?.addEventListener('click', () => iniciarAposta('acima'));
    btnApostarAbaixo?.addEventListener('click', () => iniciarAposta('abaixo'));

    btnTickTrade?.addEventListener('click', atualizarMercado);
    btnTickAposta?.addEventListener('click', atualizarMercado);
    inputValorAposta?.addEventListener('input', atualizarTela);

    window.addEventListener('resize', () => {
        desenharGrafico();
        if (tutorialOverlay && !tutorialOverlay.hidden) {
            const item = BALOES_TUTORIAL[indiceTutorial];
            if (item) posicionarBalaoTutorial(item.alvo);
        }
    });

    carregarEstado();
    atualizarInfoInicial();
    definirMenuEmprestimo(false);
    definirModalRank(false);
    definirModo(modoAtual);
});