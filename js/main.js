
/* ==================================================
   RF.DEV | PORTFÓLIO PROFISSIONAL
   Arquivo: main.js
   Desenvolvedor: Rian Fernandes

   Navegação, competências, projetos, demonstrações,
   animações, responsividade e internacionalização.
================================================== */


/* ==================================================
   01. FUNÇÕES AUXILIARES E CONFIGURAÇÕES
================================================== */

const $ = s => document.querySelector(s);

const cl = (v, a = 0, b = 1) =>
    Math.min(b, Math.max(a, v));

const rm = matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

const compact = () => matchMedia(
    '(max-width: 900px)'
).matches;


/* ==================================================
   02. NAVEGAÇÃO E MENU MOBILE
================================================== */

$('#mb').onclick = e => {

    const open = $('#lk').classList.toggle('open');

    e.currentTarget.setAttribute(
        'aria-expanded',
        open
    );

};

$('#lk').onclick = () => {

    $('#lk').classList.remove('open');

    $('#mb').setAttribute(
        'aria-expanded',
        'false'
    );

};


/* ==================================================
   03. COMPETÊNCIAS E STACK TECNOLÓGICA
================================================== */

const T = [

    {
        label: '# Tecnologias praticadas',

        names: [
            'Python',
            'SQL',
            'SQLite',
            'HTML5',
            'CSS3',
            'Git',
            'GitHub',
            'VS Code'
        ]
    },

    {
        label: '# Em aprendizado',

        names: [
            'JavaScript'
        ]
    },

    {
        label: '# Próximos passos',

        names: [
            'FastAPI',
            'PostgreSQL',
            'SQLAlchemy',
            'React',
            'Node.js',
            'Docker',
            'Pytest'
        ]
    }

];


/* --------------------------------------------------
   03.1. Construção do terminal de competências
-------------------------------------------------- */

$('#sk').innerHTML = `

    <div class="skill-terminal">

        <div class="skill-bar">

            <i></i>
            <i></i>
            <i></i>

            <span>skills.py</span>

        </div>

        <div class="skill-body">

            ${T.map((group, i) => `

                <div class="skill-line skill-${i}">

                    <p>${group.label}</p>

                    <div class="skill-names">${
                        group.names.map((name, j) =>
                            `<span class="skill-name"
                                style="--delay:${j * 65 + i * 160}ms">${name}</span>`
                        ).join('<span class="skill-sep"> · </span>')
                    }</div>

                </div>

            `).join('')}

            <div
                class="skill-prompt"
                aria-hidden="true"
            >
                ❯ <i></i>
            </div>

        </div>

    </div>

    <p class="cn">Validação de dados · tratamento de exceções · manipulação de arquivos · CRUD · regras de negócio</p>

`;


/* --------------------------------------------------
   03.2. Animação do terminal de competências
-------------------------------------------------- */

const skillTerm = $('.skill-terminal');

if (!rm && 'IntersectionObserver' in window) {

    const skillIO = new IntersectionObserver(

        entries => {

            if (entries.some(e => e.isIntersecting)) {

                skillTerm.classList.add('skill-run');

                skillIO.disconnect();

            }

        },

        {
            threshold: .2
        }

    );

    skillIO.observe(skillTerm);

}


/* ==================================================
   04. ÓRBITA 088 — DEMONSTRAÇÃO VISUAL
================================================== */


/* --------------------------------------------------
   04.1. Funcionalidades apresentadas
-------------------------------------------------- */

const F = [

    [
        'Página inicial',
        'Apresentação da marca e chamada para o cardápio.',
        [0, 15, 64, 34]
    ],

    [
        'Cardápio digital',
        'Cards com imagem, descrição e preço.',
        [0, 51, 64, 46]
    ],

    [
        'Carrinho (planejado)',
        'Quantidades, total e mensagem automática.',
        [66, 15, 34, 60]
    ],

    [
        'Pedido pelo WhatsApp (conceitual)',
        'Direcionamento da negociação e do pagamento.',
        [66, 78, 34, 19]
    ]

];


/* --------------------------------------------------
   04.2. Construção da interface conceitual
-------------------------------------------------- */

const MK = `

    <!-- Barra do navegador -->

    <div class="a" data-nt
        style="
            left:0;
            top:0;
            width:100%;
            height:7%;
            padding:0 2%;
            display:flex;
            align-items:center;
            background:#12131a;
            border-radius:0
        ">

        <i class="dt"></i>
        <i class="dt"></i>
        <i class="dt"></i>

        <span class="url">
            orbita-088 · demonstração conceitual
        </span>

    </div>


    <!-- Cabeçalho -->

    <div class="a" data-nt
        style="
            left:0;
            top:7%;
            width:100%;
            height:8%;
            padding:0 2%;
            display:flex;
            justify-content:space-between;
            align-items:center;
            background:#0a0a0b;
            border-bottom:1px solid #D4A24C33;
            border-radius:0
        ">

        <b class="go">
            ÓRBITA <span class="or">088</span>
        </b>

        <span style="color:#9ca3af">
            Cardápio · Contato
        </span>

    </div>


    <!-- Hero -->

    <div class="a" data-nt
        style="
            left:0;
            top:15%;
            width:64%;
            height:34%;
            background:radial-gradient(
                80% 90% at 80% 40%,
                #F9731633,
                #0a0a0b
            )
        ">

        <small class="go">
            HAMBURGUERIA · TIANGUÁ, CE
        </small>

        <div style="
            font:700 2.6em/1 var(--hd);
            margin:.3em 0
        ">
            Sabor<br>
            em <span class="or">órbita</span>.
        </div>

        <div style="
            position:absolute;
            right:6%;
            bottom:6%;
            width:34%
        ">
            ${OD_BURGER('100%')}
        </div>

    </div>


    <!-- Carrinho -->

    <div class="a" data-nt
        style="
            left:66%;
            top:15%;
            width:34%;
            height:60%;
            background:#16161a;
            border-left:1px solid #D4A24C33
        ">

        <b class="or">Carrinho (planejado)</b><br>

        2× Órbita Clássico<br>
        1× Supernova<br>

        <b class="go">R$ 103,00</b>

    </div>


    <!-- Produtos -->

    <div class="a" data-nt
        style="
            left:0;
            top:51%;
            width:64%;
            height:46%;
            display:grid;
            grid-template-columns:repeat(3,1fr);
            gap:2%;
            padding:1% 0 0 2%;
            background:none
        ">

        ${OD_P.slice(0, 3).map(p => `

            <div style="
                background:#16161a;
                border:1px solid #D4A24C2a;
                border-radius:8px;
                padding:7%
            ">

                <div style="
                    width:60%;
                    margin:0 auto
                ">
                    ${OD_BURGER('100%')}
                </div>

                <b>${p[0]}</b><br>

                <span class="go">
                    R$ ${p[2]},00
                </span>

            </div>

        `).join('')}

    </div>


    <!-- Botão do WhatsApp -->

    <div class="a" data-nt
        style="
            left:66%;
            top:78%;
            width:34%;
            height:19%;
            background:#0a0a0b;
            display:flex;
            align-items:center;
            justify-content:center
        ">

        <span class="mock-wa"
            style="
                background:#22c55e;
                color:#06210f;
                border-radius:8px;
                padding:.5em 1em;
                font-weight:600
            "
        >Pedir no WhatsApp</span>

    </div>

`;


/* --------------------------------------------------
   04.3. Renderização do estudo de caso
-------------------------------------------------- */

$('#cases').innerHTML = `

    <div class="case"
         data-i="0"
         style="height:${100 + F.length * 30}vh">

        <div class="cs">

            <div>

                <span class="bd pr">
                    EM DESENVOLVIMENTO
                </span>

                <h3>Órbita 088: Plataforma comercial</h3>

                <p>Site para uma hamburgueria real em Tianguá, CE. Desenvolvimento individual.</p>

                <ul class="fl">

                    ${F.map(f => `

                        <li>

                            <b>${f[0]}</b>

                            <span>${f[1]}</span>

                        </li>

                    `).join('')}

                </ul>

                <div class="pg">
                    <i></i>
                </div>

            </div>

            <div class="case-visual">

                <div class="m">

                    ${MK}

                    <div class="fr"></div>

                </div>

                <div class="tag">
                    Recriação visual · conceitual
                </div>

            </div>

        </div>

    </div>

`;

const cs = [
    ...document.querySelectorAll('.case')
];


/* ==================================================
   05. DETALHES TÉCNICOS DOS PROJETOS
================================================== */

const DET = [

    // Órbita 088

    {
        pr: 'Cardápio digital sem intermediários e pedidos organizados pelo WhatsApp.',

        so: 'Site mobile-first com identidade própria e envio do pedido ao WhatsApp. Sem pagamento integrado.',

        ap: 'Responsividade, identidade visual e fluxo do cliente.',

        nx: 'Carrinho, horário de funcionamento e finalização pelo WhatsApp.',

        tech: 'HTML · CSS · Git · JavaScript na evolução',

        rp: 'https://github.com/RianFernandes69/orbita-088'
    },

    // Sistema de barbearia

    {
        pr: 'Evitar conflitos e erros de agenda feita à mão.',

        so: 'Agendamento, cancelamento e reagendamento com validação de datas e horários. SQLite está nos planos, não concluído.',

        ap: 'Regras de negócio e tratamento de entradas inválidas.',

        nx: 'Integração com SQLite.',

        tech: 'Python · Git',

        rp: 'https://github.com/RianFernandes69/sistema-barbearia'
    }

];


/* --------------------------------------------------
   05.1. Renderização dos detalhes técnicos
-------------------------------------------------- */

DET.forEach((c, i) => {

    $('#cdet' + i).innerHTML = `

        <div>

            <h4>PROBLEMA</h4>

            ${c.pr}

        </div>

        <div>

            <h4>SOLUÇÃO</h4>

            ${c.so}

        </div>

        <div>

            <h4>APRENDIZADOS</h4>

            ${c.ap}

        </div>

        <div>

            <h4>PRÓXIMAS ETAPAS</h4>

            ${c.nx}

        </div>

        <div>

            <h4>TECNOLOGIAS</h4>

            ${c.tech}

        </div>

        <div>

            <h4>CÓDIGO-FONTE</h4>

            <a
                href="${c.rp}"
                target="_blank"
                rel="noopener noreferrer"
            >Ver código no GitHub ↗</a>

        </div>

    `;

});


/* ==================================================
   06. INTERAÇÕES DOS ESTUDOS DE CASO

   Compatível com desktop e mobile.
   Permite transições por rolagem e seleção manual.
================================================== */


/* --------------------------------------------------
   06.1. Configuração da área de rolagem
-------------------------------------------------- */

function getCaseMetrics(el) {

    const sticky = el.querySelector('.cs');

    const style = getComputedStyle(sticky);

    const offset = style.position === 'sticky'

        ? parseFloat(style.top) || 0

        : 0;

    const availableScroll = Math.max(
        0,
        el.offsetHeight - sticky.offsetHeight
    );

    const manual =
        style.position !== 'sticky' ||
        availableScroll < 1;

    return {
        offset,
        availableScroll,
        manual
    };

}


/* --------------------------------------------------
   06.2. Seleção das funcionalidades
-------------------------------------------------- */

cs.forEach(el => {

    el.querySelectorAll('li').forEach((li, j) => {

        li.tabIndex = 0;

        li.setAttribute('role', 'button');


        /* Clique ou toque */

        li.onclick = () => {

            const {
                offset,
                availableScroll,
                manual
            } = getCaseMetrics(el);


            /* Seleção manual em movimento reduzido
               ou quando não houver área sticky. */

            if (manual || (compact() && rm)) {

                el.dataset.step = j;

                onS();

                return;

            }


            /* Calcula a posição da funcionalidade */

            const target =

                el.getBoundingClientRect().top +

                scrollY -

                offset +

                (j + .5) / F.length *
                availableScroll;


            /* Navega até a funcionalidade */

            scrollTo({

                top: target,

                behavior: rm ? 'auto' : 'smooth'

            });

        };


        /* Navegação por teclado */

        li.addEventListener('keydown', e => {

            if (
                e.key === 'Enter' ||
                e.key === ' '
            ) {

                e.preventDefault();

                li.click();

            }

        });

    });

});


/* ==================================================
   07. DEMONSTRAÇÃO INTERATIVA NO IPHONE
================================================== */

const pw = $('#pw');

const pd = $('#pd');

const demo = $('#demo');

let live = false;


/* --------------------------------------------------
   07.1. Redimensionamento responsivo
-------------------------------------------------- */

function fit() {

    const h = compact()

        ? Math.min(innerHeight * .88, 760)

        : Math.min(innerHeight * .74, 660);

    const s = Math.min(

        1,

        h / 894,

        pw.parentElement.clientWidth / 422

    );

    pw.style.width = 422 * s + 'px';

    pw.style.height = 894 * s + 'px';

    pd.style.transform = `scale(${s})`;

}


/* --------------------------------------------------
   07.2. Ativação da demonstração
-------------------------------------------------- */

function go() {

    if (live) return;

    live = true;

    mountDemo(demo, 54);

    demo.style.display = 'block';

    demo.style.opacity = 0;

    requestAnimationFrame(() => {

        demo.style.transition = rm

            ? 'none'

            : 'opacity .5s';

        demo.style.opacity = 1;

        $('#po').style.opacity = 0;

        $('#play').style.opacity = 0;

        setTimeout(() => {

            $('#po').style.display = 'none';

            $('#play').style.display = 'none';

        }, rm ? 0 : 520);

    });

    pw.classList.add('live');

}


/* --------------------------------------------------
   07.3. Controles do iPhone
-------------------------------------------------- */

$('#play').onclick = go;

$('#play2').onclick = () => {

    go();

    pw.scrollIntoView({

        block: 'center',

        behavior: rm ? 'auto' : 'smooth'

    });

};

fit();

addEventListener('resize', fit);


/* --------------------------------------------------
   07.4. Demonstração em tela cheia
-------------------------------------------------- */

$('#fsb').onclick = () => {

    if ($('#fs')) return;

    const overlay = document.createElement('div');

    overlay.id = 'fs';

    overlay.setAttribute('role', 'dialog');

    overlay.setAttribute('aria-modal', 'true');

    overlay.setAttribute(

        'aria-label',

        L === 'en'

            ? 'Órbita 088 fullscreen demonstration'

            : 'Demonstração da Órbita 088 em tela cheia'

    );

    overlay.innerHTML = `

        <div class="fb">

            <button type="button" class="x">${
                L === 'en' ? 'Close ✕' : 'Fechar ✕'
            }</button>

            <div class="fm"></div>

        </div>

    `;

    document.body.append(overlay);

    const previousOverflow =
        document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const fm = overlay.querySelector('.fm');

    fm.style.cssText =
        'position:absolute;inset:0';

    mountDemo(fm, 56);


    /* Encerramento da demonstração */

    const close = () => {

        overlay.remove();

        document.body.style.overflow =
            previousOverflow;

        removeEventListener(
            'keydown',
            handleKey
        );

        $('#fsb').focus();

    };


    /* Fechamento pela tecla Escape */

    const handleKey = e => {

        if (e.key === 'Escape') {

            close();

        }

    };

    overlay.querySelector('.x').onclick = close;

    addEventListener(
        'keydown',
        handleKey
    );

    overlay.querySelector('.x').focus();

};


/* ==================================================
   08. TERMINAL DO SISTEMA DE BARBEARIA
================================================== */

initTerminal();


/* ==================================================
   09. TRAJETÓRIA PROFISSIONAL
================================================== */

const EXPERIENCE = [

    [
        'Pousada Gruta · Recepcionista',
        'Atualmente',
        'Atendimento ao público, comunicação, organização de informações, resolução de demandas e processos operacionais da hotelaria.'
    ],

    [
        'Amway Nutrilite do Brasil · Aprendiz de RH',
        'mar/2022 – ago/2023',
        'Processos administrativos, recrutamento, triagem de currículos, agendamento de entrevistas, treinamentos e registros de funcionários.'
    ],

    [
        'Moused Informática · Técnico de Manutenção',
        'set/2020 – fev/2023',
        'Recebimento e inspeção de equipamentos, identificação e documentação de defeitos e apoio ao reparo.'
    ],

    [
        'Online Telecom · Vendedor externo',
        'nov/2021 – jan/2022',
        'Venda de serviços de internet e relacionamento com clientes.'
    ],

    [
        'Mundinet Telecom · Estagiário',
        'dez/2020 – mai/2021',
        'Configuração de roteadores, instalação de redes e apoio à implantação de fibra óptica.'
    ]

];


/* --------------------------------------------------
   09.1. Renderização da trajetória
-------------------------------------------------- */

$('#tl').innerHTML = EXPERIENCE.map(t => `

    <div>

        <small>${t[1]}</small><br>

        <b>${t[0]}</b>

        <p>${t[2]}</p>

    </div>

`).join('');


/* ==================================================
   10. ESTUDOS E PROJETOS COMPLEMENTARES
================================================== */

const STUDIES = [

    [
        'Sistema de Anotações',
        'ESTUDO',
        'Python, arquivos, cadastro e consulta de anotações, validação e exceções.'
    ],

    [
        'Gerenciador de Jogos',
        'ESTUDO',
        'Python e listas: cadastro, consulta e remoção.'
    ],

    [
        'Estudos de SQL e SQLite',
        'ESTUDO',
        'Tabelas, inserção, consultas e atualização.'
    ],

    [
        'Tratamento de exceções',
        'ESTUDO',
        'try, except, else, finally e manipulação segura de arquivos.'
    ],

    [
        'Linktree para barbearia',
        'EM PLANEJAMENTO',
        'Página de links com identidade da marca, WhatsApp e agendamento.'
    ]

];


/* --------------------------------------------------
   10.1. Renderização dos projetos complementares
-------------------------------------------------- */

$('#sec2').innerHTML = STUDIES.map(x => `

    <div>

        <span class="bd ${x[1] === 'ESTUDO' ? '' : 'pr'}">
            ${x[1]}
        </span>

        <h3>${x[0]}</h3>

        <p>${x[2]}</p>

    </div>

`).join('');


/* ==================================================
   11. HERO E ANIMAÇÕES DE ROLAGEM
================================================== */

const ph = $('#ph');

const inf = $('#inf');

const nl = [
    ...document.querySelectorAll('.links a')
];

const pgb = document.createElement('div');

pgb.className = 'pgb';

pgb.setAttribute(
    'aria-hidden',
    'true'
);

document.body.append(pgb);

const nat = CSS.supports(
    'animation-timeline',
    'scroll()'
);


/* --------------------------------------------------
   11.1. Controle da rolagem
-------------------------------------------------- */

function onS() {

    const y = scrollY;

    const h = innerHeight;


    /* ----------------------------------------------
       11.2. Animação cinematográfica do Hero
    ---------------------------------------------- */

    if (!rm) {

        const q = cl(y / (.95 * h));

        ph.style.transform = `

            translateX(-50%)

            translateY(${q * 10}vh)

            scale(${1 - .05 * q})

        `;

        ph.style.opacity = 1 - .4 * q;

        inf.style.opacity = 1 - cl(y / (.3 * h));

    }


    /* ----------------------------------------------
       11.3. Barra de progresso da página
    ---------------------------------------------- */

    if (!nat) {

        const totalHeight = Math.max(

            1,

            document.documentElement.scrollHeight - h

        );

        pgb.style.transform =
            `scaleX(${cl(y / totalHeight)})`;

    }


    /* ----------------------------------------------
       11.4. Transições da Órbita 088

       Animações por rolagem no desktop e mobile.
       Seleção manual disponível quando necessário.
    ---------------------------------------------- */

    cs.forEach(el => {

        const n = F.length;

        const r = el.getBoundingClientRect();

        const {

            offset,

            availableScroll,

            manual

        } = getCaseMetrics(el);


        /* Define o modo de interação */

        const manualMode =

            manual ||

            (compact() && rm);


        /* Recupera a funcionalidade selecionada */

        const selectedStep = cl(

            Number(el.dataset.step || 0),

            0,

            n - 1

        );


        /* Calcula o progresso da demonstração */

        const pg = manualMode

            ? selectedStep / (n - 1)

            : cl(

                (offset - r.top) /

                Math.max(1, availableScroll)

            );


        /* Identifica a funcionalidade ativa */

        const k = manualMode

            ? selectedStep

            : Math.min(

                n - 1,

                Math.floor(pg * n)

            );


        /* Atualiza a seleção das funcionalidades */

        el.querySelectorAll('li').forEach((l, j) => {

            const active = j === k;

            l.classList.toggle(
                'on',
                active
            );

            l.setAttribute(
                'aria-pressed',
                active
            );

        });


        /* Recupera as coordenadas do destaque */

        const f = F[k][2];

        const fr = el.querySelector('.fr');


        /* ------------------------------------------
           Destaque específico do botão WhatsApp
        ------------------------------------------ */

        if (k === 3) {

            const button = el.querySelector('.mock-wa');

            const frame = el.querySelector('.m');

            const b = button.getBoundingClientRect();

            const m = frame.getBoundingClientRect();

            const borderX = frame.clientLeft;

            const borderY = frame.clientTop;

            fr.style.cssText = `

                left:${b.left - m.left - borderX - 3}px;

                top:${b.top - m.top - borderY - 3}px;

                width:${b.width + 6}px;

                height:${b.height + 6}px;

                border-radius:11px;

            `;

        } else {


            /* Destaque das demais funcionalidades */

            fr.style.cssText = `

                left:calc(${f[0]}% + 3px);

                top:calc(${f[1]}% + 3px);

                width:calc(${f[2]}% - 6px);

                height:calc(${f[3]}% - 6px);

            `;

        }


        /* Atualiza a barra de progresso */

        el.querySelector('.pg i').style.width =

            pg * 100 + '%';

    });


    /* ----------------------------------------------
       11.5. Identificação da seção ativa
    ---------------------------------------------- */

    let a = '';

    document.querySelectorAll('main section')
        .forEach(s => {

            if (

                s.id &&

                !s.closest('.od') &&

                s.getBoundingClientRect().top < h * .4

            ) {

                a = '#' + s.id;

            }

        });

    const mp = {

        '#orbita-phone': '#projetos',

        '#barbearia': '#projetos',

        '#outros': '#projetos',

        '#formacao': '#trajetoria'

    };

    nl.forEach(l => {

        l.classList.toggle(

            'on',

            l.getAttribute('href') === (mp[a] || a)

        );

    });

}


/* --------------------------------------------------
   11.6. Otimização dos eventos de rolagem

   Utiliza requestAnimationFrame para sincronizar
   as atualizações com a renderização do navegador.
-------------------------------------------------- */

let scrollScheduled = false;

function scheduleScroll() {

    if (scrollScheduled) return;

    scrollScheduled = true;

    requestAnimationFrame(() => {

        scrollScheduled = false;

        onS();

    });

}

addEventListener(

    'scroll',

    scheduleScroll,

    {
        passive: true
    }

);

addEventListener(
    'resize',
    scheduleScroll
);

addEventListener(
    'load',
    scheduleScroll
);

onS();


/* --------------------------------------------------
   11.7. Revelação progressiva dos elementos
-------------------------------------------------- */

if (

    !rm &&

    CSS.supports('animation-timeline', 'view()')

) {

    document.querySelectorAll(

        'main section > *:not(.case):not(.phr),' +

        '.sk>*,' +

        '.sec2>div,' +

        '.cdet>div,' +

        '.stats>div,' +

        '#term'

    ).forEach(e => {

        if (!e.closest('.od')) {

            e.classList.add('rv');

        }

    });

}


/* ==================================================
   12. CONFIGURAÇÕES DE IDIOMA
================================================== */

let L = 'pt';

try {

    L = localStorage.getItem('lg') ||

        (/^en/i.test(navigator.language) ? 'en' : 'pt');

} catch (e) {

    L = /^en/i.test(navigator.language)

        ? 'en'

        : 'pt';

}

if (L !== 'en') {

    L = 'pt';

}


/* ==================================================
   13. DICIONÁRIO PRINCIPAL DE TRADUÇÕES
================================================== */

const EN = {


    /* ----------------------------------------------
       13.1. Navegação
    ---------------------------------------------- */

    "Sobre":
        "About",

    "Competências":
        "Skills",

    "Projetos":
        "Projects",

    "Trajetória":
        "Journey",

    "Contato":
        "Contact",

    "Menu":
        "Menu",


    /* ----------------------------------------------
       13.2. Apresentação profissional
    ---------------------------------------------- */

    "Desenvolvedor de Software em Formação":
        "Software Developer in Training",

    "Back-end Python | Desenvolvimento Web | Banco de Dados":
        "Python Back-end | Web Development | Databases",

    "Transformando problemas reais em soluções digitais.":
        "Turning real problems into digital solutions.",

    "Explorar projetos":
        "Explore projects",

    "Entrar em contato":
        "Get in touch",

    "Aberto a oportunidades":
        "Open to opportunities",

    "Aberto a oportunidades remotas":
        "Open to remote opportunities",

    "conclusão do curso técnico em Redes de Computadores":
        "technical degree in Computer Networks completed",

    "projetos principais apresentados":
        "featured projects",

    "estudos complementares em Python/SQL":
        "complementary Python/SQL studies",

    "experiências profissionais anteriores e atual":
        "professional experiences, past and current",


    /* ----------------------------------------------
       13.3. Sobre
    ---------------------------------------------- */

    "01 / SOBRE":
        "01 / ABOUT",

    "Tecnologia a partir de problemas reais.":
        "Technology starting from real problems.",

    "Sou desenvolvedor de software em formação, técnico em Redes de Computadores, com foco em Back-end e na construção de aplicações web.":
        "I am a software developer in training and a Computer Networks technician, focused on Back-end and building web applications.",

    "Minha trajetória passa por suporte técnico, infraestrutura de redes, processos administrativos, atendimento ao cliente e hotelaria. Hoje sou recepcionista na Pousada Gruta, em contato direto com as demandas de um negócio real.":
        "My path runs through technical support, network infrastructure, administrative processes, customer service and hospitality. Today I work as a receptionist at Pousada Gruta, in direct contact with the demands of a real business.",

    "Estudo Python, SQL, bancos de dados, HTML, CSS, JavaScript e Git/GitHub, e estou expandindo para React e Node.js.":
        "I study Python, SQL, databases, HTML, CSS, JavaScript and Git/GitHub, and I am expanding into React and Node.js.",

    "Desenvolvo projetos autorais de sistemas de gerenciamento, plataformas comerciais e painéis administrativos. Quero entrar no mercado de software contribuindo com soluções eficientes e intuitivas, evoluindo a cada projeto.":
        "I build original projects: management systems, commercial platforms and admin panels. I want to enter the software market contributing efficient, intuitive solutions, growing with every project.",


    /* ----------------------------------------------
       13.4. Competências
    ---------------------------------------------- */

    "02 / COMPETÊNCIAS":
        "02 / SKILLS",

    "Minha stack tecnológica.":
        "My technology stack.",

    "# Tecnologias praticadas":
        "# Technologies practiced",

    "# Em aprendizado":
        "# Currently learning",

    "# Próximos passos":
        "# Next steps",

    "Validação de dados · tratamento de exceções · manipulação de arquivos · CRUD · regras de negócio":
        "Data validation · exception handling · file handling · CRUD · business rules",


    /* ----------------------------------------------
       13.5. Projetos
    ---------------------------------------------- */

    "03 / PROJETOS":
        "03 / PROJECTS",

    "Estudos de caso.":
        "Case studies.",

    "Conheça meus projetos autorais, suas funcionalidades, tecnologias utilizadas e os aprendizados adquiridos durante o desenvolvimento.":
        "Explore my original projects, their features, the technologies used and the knowledge gained throughout development.",

    "As demonstrações conceituais representam funcionalidades existentes ou planejadas, conforme indicado em cada projeto.":
        "Conceptual demonstrations represent existing or planned features, as indicated in each project.",

    "EM DESENVOLVIMENTO":
        "IN DEVELOPMENT",

    "VERSÃO 1.0 CONCLUÍDA":
        "VERSION 1.0 COMPLETE",

    "Recriação visual · conceitual":
        "Visual recreation · conceptual",

    "PROBLEMA":
        "PROBLEM",

    "SOLUÇÃO":
        "SOLUTION",

    "APRENDIZADOS":
        "LEARNINGS",

    "PRÓXIMAS ETAPAS":
        "NEXT STEPS",

    "TECNOLOGIAS":
        "TECHNOLOGIES",

    "CÓDIGO-FONTE":
        "SOURCE CODE",

    "Ver código no GitHub ↗":
        "View code on GitHub ↗",


    /* ----------------------------------------------
       13.6. Órbita 088
    ---------------------------------------------- */

    "Órbita 088: Plataforma comercial":
        "Órbita 088: Commercial platform",

    "Site para uma hamburgueria real em Tianguá, CE. Desenvolvimento individual.":
        "Website for a real burger restaurant in Tianguá, CE. Solo development.",

    "Página inicial":
        "Home page",

    "Apresentação da marca e chamada para o cardápio.":
        "Brand presentation and a call to the menu.",

    "Cardápio digital":
        "Digital menu",

    "Cards com imagem, descrição e preço.":
        "Cards with image, description and price.",

    "Carrinho (planejado)":
        "Cart (planned)",

    "Quantidades, total e mensagem automática.":
        "Quantities, total and automatic message.",

    "Pedido pelo WhatsApp (conceitual)":
        "Order via WhatsApp (conceptual)",

    "Direcionamento da negociação e do pagamento.":
        "Negotiation and payment move to WhatsApp.",

    "Órbita 088 no celular":
        "Órbita 088 on mobile",

    "Role dentro do aparelho, filtre o cardápio e use o menu. É uma demonstração conceitual: o carrinho é a simulação de uma funcionalidade planejada e nenhum pedido é enviado ao WhatsApp.":
        "Scroll inside the device, filter the menu and use the menu button. It is a conceptual demo: the cart simulates a planned feature and no order is sent to WhatsApp.",

    "Experimentar":
        "Try it",

    "Abrir em tela cheia":
        "Open fullscreen",

    "▶ Toque para experimentar":
        "▶ Tap to try it",

    "Fechar ✕":
        "Close ✕",

    "Cardápio digital sem intermediários e pedidos organizados pelo WhatsApp.":
        "A digital menu with no middlemen and orders organized through WhatsApp.",

    "Site mobile-first com identidade própria e envio do pedido ao WhatsApp. Sem pagamento integrado.":
        "Mobile-first site with its own identity that sends the order to WhatsApp. No built-in payment.",

    "Responsividade, identidade visual e fluxo do cliente.":
        "Responsiveness, visual identity and the customer flow.",

    "Carrinho, horário de funcionamento e finalização pelo WhatsApp.":
        "Shopping cart, opening hours and order completion via WhatsApp.",

    "HTML · CSS · Git · JavaScript na evolução":
        "HTML · CSS · Git · JavaScript in development",


    /* ----------------------------------------------
       13.7. Sistema de barbearia
    ---------------------------------------------- */

    "Sistema de gerenciamento de barbearia":
        "Barbershop management system",

    "Sistema de agendamentos para barbearia desenvolvido em Python, com interface de linha de comando (CLI).":
        "A barbershop appointment system developed in Python with a command-line interface (CLI).",

    "Simulação em JavaScript baseada nas funcionalidades do sistema. Não executa o código Python do repositório.":
        "JavaScript simulation based on the system's features. It does not run the repository's Python code.",

    "Cadastro de cliente":
        "Customer registration",

    "Agendamento":
        "Booking",

    "Horários livres":
        "Free slots",

    "Conflito":
        "Conflict",

    "Cancelamento":
        "Cancellation",

    "Reagendamento":
        "Rescheduling",

    "Validação":
        "Validation",

    "Evitar conflitos e erros de agenda feita à mão.":
        "Avoid conflicts and mistakes of a hand-kept schedule.",

    "Agendamento, cancelamento e reagendamento com validação de datas e horários. SQLite está nos planos, não concluído.":
        "Booking, cancelling and rescheduling with date and time validation. SQLite is planned, not done.",

    "Regras de negócio e tratamento de entradas inválidas.":
        "Business rules and handling of invalid input.",

    "Integração com SQLite.":
        "SQLite integration.",


    /* ----------------------------------------------
       13.8. Estudos complementares
    ---------------------------------------------- */

    "04 / COMPLEMENTARES":
        "04 / MORE WORK",

    "Estudos e próximos projetos.":
        "Studies and upcoming projects.",

    "ESTUDO":
        "STUDY",

    "EM PLANEJAMENTO":
        "PLANNED",

    "Sistema de Anotações":
        "Notes system",

    "Python, arquivos, cadastro e consulta de anotações, validação e exceções.":
        "Python, files, creating and searching notes, validation and exceptions.",

    "Gerenciador de Jogos":
        "Game manager",

    "Python e listas: cadastro, consulta e remoção.":
        "Python and lists: add, search and remove.",

    "Estudos de SQL e SQLite":
        "SQL and SQLite studies",

    "Tabelas, inserção, consultas e atualização.":
        "Tables, inserts, queries and updates.",

    "Tratamento de exceções":
        "Exception handling",

    "try, except, else, finally e manipulação segura de arquivos.":
        "try, except, else, finally and safe file handling.",

    "Linktree para barbearia":
        "Linktree for a barbershop",

    "Página de links com identidade da marca, WhatsApp e agendamento.":
        "Link page with brand identity, WhatsApp and booking.",


    /* ----------------------------------------------
       13.9. Trajetória profissional
    ---------------------------------------------- */

    "05 / TRAJETÓRIA":
        "05 / JOURNEY",

    "Da infraestrutura ao software.":
        "From infrastructure to software.",

    "Pousada Gruta · Recepcionista":
        "Pousada Gruta · Receptionist",

    "Atendimento ao público, comunicação, organização de informações, resolução de demandas e processos operacionais da hotelaria.":
        "Public service, communication, organizing information, resolving requests and hospitality operations.",

    "Amway Nutrilite do Brasil · Aprendiz de RH":
        "Amway Nutrilite do Brasil · HR Apprentice",

    "Processos administrativos, recrutamento, triagem de currículos, agendamento de entrevistas, treinamentos e registros de funcionários.":
        "Administrative processes, recruiting, résumé screening, interview scheduling, training and employee records.",

    "Moused Informática · Técnico de Manutenção":
        "Moused Informática · Maintenance Technician",

    "Recebimento e inspeção de equipamentos, identificação e documentação de defeitos e apoio ao reparo.":
        "Receiving and inspecting equipment, identifying and documenting defects, and supporting repairs.",

    "Online Telecom · Vendedor externo":
        "Online Telecom · Field Sales Representative",

    "Venda de serviços de internet e relacionamento com clientes.":
        "Selling internet services and building customer relationships.",

    "Mundinet Telecom · Estagiário":
        "Mundinet Telecom · Intern",

    "Configuração de roteadores, instalação de redes e apoio à implantação de fibra óptica.":
        "Router configuration, network installation and support for fiber-optic rollout.",

    "Atualmente":
        "Present",


    /* ----------------------------------------------
       13.10. Formação acadêmica
    ---------------------------------------------- */

    "06 / FORMAÇÃO":
        "06 / EDUCATION",

    "Formação e qualificações.":
        "Education and qualifications.",

    "Técnico em Redes de Computadores":
        "Technical Degree in Computer Networks",

    "E.E.E.P. Governador Waldemar Alcântara · 2018–2021 (concluído em março de 2021). Infraestrutura, conectividade, administração de redes e fundamentos de segurança.":
        "E.E.E.P. Governador Waldemar Alcântara · 2018–2021 (completed March 2021). Infrastructure, connectivity, network administration and security fundamentals.",

    "Complementares":
        "Additional",

    "SENAC: Aprendizagem Comercial em Serviços Administrativos · Pacote Office intermediário · Inglês básico · Estudos independentes em desenvolvimento de software.":
        "SENAC: Commercial Apprenticeship in Administrative Services · Intermediate Office suite · Basic English · Independent software development studies.",


    /* ----------------------------------------------
       13.11. Contato e rodapé
    ---------------------------------------------- */

    "07 / CONTATO":
        "07 / CONTACT",

    "Vamos conversar.":
        "Let's talk.",

    "Disponível para oportunidades em desenvolvimento de software.":
        "Available for software development opportunities.",

    "Disponível para oportunidades remotas em desenvolvimento de software.":
        "Available for remote software development opportunities.",

    "E-mail":
        "Email",

    "Desenvolvido por Rian Fernandes.":
        "Developed by Rian Fernandes.",

    "Todos os direitos reservados.":
        "All rights reserved.",

    "Voltar ao topo ↑":
        "Back to top ↑"

};


/* ==================================================
   14. TRADUÇÕES COMPLEMENTARES
================================================== */

const SUB = [

    ["Cardápio", "Menu"],

    ["Carrinho", "Cart"],

    ["Horários livres", "Free slots"],

    ["Atualmente", "Present"],

    ["Pedir no WhatsApp", "Order on WhatsApp"]

];


/* --------------------------------------------------
   14.1. Tradução dos meses
-------------------------------------------------- */

const MO = {

    jan: "Jan",
    fev: "Feb",
    mar: "Mar",
    abr: "Apr",
    mai: "May",
    jun: "Jun",
    jul: "Jul",
    ago: "Aug",
    set: "Sep",
    out: "Oct",
    nov: "Nov",
    dez: "Dec"

};


/* --------------------------------------------------
   14.2. Armazenamento dos textos originais
-------------------------------------------------- */

const OR = new WeakMap();


/* ==================================================
   15. FUNÇÕES DE TRADUÇÃO
================================================== */


/* --------------------------------------------------
   15.1. Tradução individual
-------------------------------------------------- */

function tr(s) {

    const m = s.match(
        /^(\s*)([\s\S]*?)(\s*)$/
    );

    const c = m[2];

    if (!c) return s;


    /* Normaliza os espaços da indentação HTML */

    const normalized =
        c.replace(/\s+/g, ' ');

    let r = EN[normalized];


    /* Busca nas traduções complementares */

    if (r === undefined) {

        r = c;

        for (const [a, b] of SUB) {

            r = r.split(a).join(b);

        }


        /* Tradução dos meses */

        r = r.replace(

            /\b(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\/(\d{4})/g,

            (x, o, y) => MO[o] + "/" + y

        );

    }

    return m[1] + r + m[3];

}


/* --------------------------------------------------
   15.2. Aplicação do idioma
-------------------------------------------------- */

function AL() {

    const en = L === 'en';

    const w = document.createTreeWalker(

        document.body,

        NodeFilter.SHOW_TEXT,

        {

            acceptNode: n =>

                n.parentElement.closest(

                    'script,style,[data-nt]'

                )

                    ? NodeFilter.FILTER_REJECT

                    : NodeFilter.FILTER_ACCEPT

        }

    );

    let n;


    /* Atualização dos textos */

    while (n = w.nextNode()) {

        if (!OR.has(n)) {

            OR.set(n, n.nodeValue);

        }

        n.nodeValue = en

            ? tr(OR.get(n))

            : OR.get(n);

    }


    /* ----------------------------------------------
       15.3. Idioma e metadados do documento
    ---------------------------------------------- */

    document.documentElement.lang = en

        ? 'en-US'

        : 'pt-BR';

    document.title = en

        ? 'Rian Fernandes | Software Developer in Training'

        : 'Rian Fernandes | Desenvolvedor de Software em Formação';

    document.querySelector(

        'meta[name=description]'

    ).content = en

        ? 'Professional portfolio of Rian Fernandes, a software developer in training focused on Python, Back-end, databases and web applications.'

        : 'Portfólio profissional de Rian Fernandes, desenvolvedor de software em formação com foco em Python, Back-end, bancos de dados e desenvolvimento de aplicações web.';


    /* ----------------------------------------------
       15.4. Acessibilidade
    ---------------------------------------------- */

    $('#ph img').alt = en

        ? 'Portrait of Rian Fernandes in a graphite blazer and glasses, with blue side lighting'

        : 'Retrato de Rian Fernandes em blazer grafite e óculos, com luz azul lateral';

    $('#po').alt = en

        ? 'Screenshot of the Órbita 088 conceptual demonstration'

        : 'Captura da demonstração conceitual da Órbita 088';

    $('#ttabs').setAttribute(

        'aria-label',

        en ? 'Features' : 'Funcionalidades'

    );

    document.querySelector('body > nav').setAttribute(

        'aria-label',

        en ? 'Main navigation' : 'Navegação principal'

    );


    /* ----------------------------------------------
       15.5. Atualização do seletor de idiomas
    ---------------------------------------------- */

    $('#lp').setAttribute(

        'aria-pressed',

        !en

    );

    $('#le').setAttribute(

        'aria-pressed',

        en

    );


    /* Recalcula a demonstração após a tradução */

    scheduleScroll();

}


/* ==================================================
   16. CONTROLES DE IDIOMA
================================================== */


/* --------------------------------------------------
   16.1. Alteração e armazenamento do idioma
-------------------------------------------------- */

function setLanguage(language) {

    L = language === 'en' ? 'en' : 'pt';

    try {

        localStorage.setItem('lg', L);

    } catch (e) {

        // Mantém o funcionamento sem localStorage.

    }

    AL();

}


/* --------------------------------------------------
   16.2. Português — PT-BR
-------------------------------------------------- */

$('#lp').onclick = () => {

    setLanguage('pt');

};


/* --------------------------------------------------
   16.3. Inglês — EN-US
-------------------------------------------------- */

$('#le').onclick = () => {

    setLanguage('en');

};


/* ==================================================
   17. INICIALIZAÇÃO FINAL
================================================== */


/* --------------------------------------------------
   17.1. Atualização automática do ano
-------------------------------------------------- */

const currentYear =
    document.getElementById('current-year');

if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


/* --------------------------------------------------
   17.2. Inicialização do idioma
-------------------------------------------------- */

AL();


/* --------------------------------------------------
   17.3. Atualização inicial das demonstrações
-------------------------------------------------- */

fit();

scheduleScroll();


/* ==================================================
   FIM DO ARQUIVO MAIN.JS

   RF.DEV — PORTFÓLIO PROFISSIONAL
================================================== */
