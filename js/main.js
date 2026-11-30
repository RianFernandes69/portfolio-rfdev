
/* ==================================================
   RF.DEV | PORTFÓLIO PROFISSIONAL 2.0
   Arquivo: main.js
================================================== */

(() => {

    'use strict';


    /* ==================================================
       01. DICIONÁRIO DE TRADUÇÕES
    ================================================== */

    const dictionary = {

        pt: {

            home: 'Início',
            projects: 'Projetos',
            technologies: 'Tecnologias',
            about: 'Sobre',
            contact: 'Contato',

            availability: 'Aberto a oportunidades',

            heroDescription:
                'Desenvolvedor em formação. Transformando problemas reais em soluções digitais com Python, bancos de dados e tecnologias web.',

            explore: 'Explorar projetos ↓',

            quickSkills: '01 / Tecnologias ↓',
            quickAbout: '02 / Trajetória ↓',
            quickContact: '03 / Contato ↓',

            projectsLabel: '01 / PROJETOS',

            selectedWork: 'Trabalhos selecionados.',

            orbitaDescription:
                'Cardápio digital para uma hamburgueria real.',

            development: '● EM DESENVOLVIMENTO',

            menuCart: 'Cardápio · Carrinho',

            flavor: 'Sabor em',
            orbit: 'órbita.',

            menu: 'Cardápio',
            cart: 'Carrinho',

            classic: 'Clássico',
            classicItem: '1× Clássico',
            double: 'Duplo',

            order: 'Pedir no WhatsApp',

            pause: 'Ⅱ Pausar animação',
            play: '▶ Iniciar animação',

            testMobile: '▯ Testar mobile',
            closeMobile: '▯ Fechar teste mobile',

            sourceCode: 'Código ↗',

            mobileLabel: 'DEMONSTRAÇÃO MOBILE',

            mobileTitle: 'Órbita 088 no celular.',

            mobileDescription:
                'Explore o cardápio, filtre os produtos e monte seu pedido. Role dentro do aparelho ou abra a experiência em tela cheia.',

            fullscreen: 'Abrir em tela cheia ↗',

            demoNotice:
                'Demonstração conceitual. Nenhum pedido real é enviado.',

            dialogTitle: 'Órbita 088 · Demonstração',

            close: 'Fechar ✕',

            technicalDetails: 'Detalhes técnicos',

            orbitaDetails:
                'HTML, CSS e JavaScript. Interface mobile-first. Carrinho e pedidos via WhatsApp são funcionalidades planejadas, aqui demonstradas conceitualmente.',

            barberTitle: 'Sistema de barbearia',

            barberDescription:
                'Agendamentos, validação e regras de negócio.',

            complete: '● V1 CONCLUÍDA',

            barberDetails:
                'Python · CLI · Validação de dados e prevenção de conflitos. Integração SQLite planejada.',

            pythonNotice:
                'Simulação em JavaScript. Não executa o código Python.',

            otherStudies: 'Outros estudos',

            studies:
                'Sistema de Anotações · Gerenciador de Jogos · SQL e SQLite · Tratamento de exceções',

            skillsTitle: 'Tecnologias.',

            learning: 'Em aprendizado e próximos passos',

            javascriptLearning: 'JavaScript — em aprendizado.',

            aboutLabel: '03 / SOBRE',

            aboutTitle: 'Da infraestrutura ao software.',

            aboutDescription:
                'Técnico em Redes de Computadores e desenvolvedor em formação. Atualmente recepcionista na Pousada Gruta, busco aplicar minha experiência em negócios e tecnologia na criação de soluções digitais.',

            background: 'Trajetória e formação',

            education:
                '2021 — Formação técnica em Redes de Computadores.',

            experience:
                'Experiência em suporte técnico, redes, processos administrativos, atendimento e hotelaria.',

            contactLabel: '04 / CONTATO',

            contactTitle: 'Vamos conversar.',

            contactDescription:
                'Disponível para oportunidades em desenvolvimento de software.',

            email: 'Enviar e-mail ↗',

            backToTop: 'Voltar ao topo ↑'

        },


        /* --------------------------------------------------
           01.2. Inglês
        -------------------------------------------------- */

        en: {

            home: 'Home',
            projects: 'Projects',
            technologies: 'Technologies',
            about: 'About',
            contact: 'Contact',

            availability: 'Open to opportunities',

            heroDescription:
                'Software developer in training. Turning real problems into digital solutions with Python, databases and web technologies.',

            explore: 'Explore projects ↓',

            quickSkills: '01 / Technologies ↓',
            quickAbout: '02 / Background ↓',
            quickContact: '03 / Contact ↓',

            projectsLabel: '01 / PROJECTS',

            selectedWork: 'Selected work.',

            orbitaDescription:
                'Digital menu for a real burger restaurant.',

            development: '● IN DEVELOPMENT',

            menuCart: 'Menu · Cart',

            flavor: 'Flavor in',
            orbit: 'orbit.',

            menu: 'Menu',
            cart: 'Cart',

            classic: 'Classic',
            classicItem: '1× Classic',
            double: 'Double',

            order: 'Order on WhatsApp',

            pause: 'Ⅱ Pause animation',
            play: '▶ Start animation',

            testMobile: '▯ Try mobile demo',
            closeMobile: '▯ Close mobile demo',

            sourceCode: 'Source code ↗',

            mobileLabel: 'MOBILE DEMO',

            mobileTitle: 'Órbita 088 on mobile.',

            mobileDescription:
                'Explore the menu, filter products and build your order. Scroll inside the device or open the fullscreen experience.',

            fullscreen: 'Open fullscreen ↗',

            demoNotice:
                'Conceptual demo. No real orders are sent.',

            dialogTitle: 'Órbita 088 · Demo',

            close: 'Close ✕',

            technicalDetails: 'Technical details',

            orbitaDetails:
                'HTML, CSS and JavaScript. Mobile-first interface. Cart and WhatsApp orders are planned features shown here conceptually.',

            barberTitle: 'Barbershop system',

            barberDescription:
                'Appointments, validation and business rules.',

            complete: '● V1 COMPLETE',

            barberDetails:
                'Python · CLI · Data validation and conflict prevention. SQLite integration planned.',

            pythonNotice:
                'JavaScript simulation. Does not execute Python code.',

            otherStudies: 'Other studies',

            studies:
                'Notes system · Game manager · SQL and SQLite · Exception handling',

            skillsTitle: 'Technologies.',

            learning: 'Learning and next steps',

            javascriptLearning:
                'JavaScript — currently learning.',

            aboutLabel: '03 / ABOUT',

            aboutTitle: 'From infrastructure to software.',

            aboutDescription:
                'Computer Networks technician and software developer in training. Currently a receptionist at Pousada Gruta, I aim to apply my business and technology experience to building digital solutions.',

            background: 'Background and education',

            education:
                '2021 — Technical qualification in Computer Networks.',

            experience:
                'Experience in technical support, networks, administrative processes, customer service and hospitality.',

            contactLabel: '04 / CONTACT',

            contactTitle: "Let's talk.",

            contactDescription:
                'Available for software development opportunities.',

            email: 'Send email ↗',

            backToTop: 'Back to top ↑'

        }

    };


    /* ==================================================
       02. CONFIGURAÇÕES DE IDIOMA
    ================================================== */

    let language = 'pt';

    try {

        language = localStorage.getItem(
            'rfdev-language'
        ) || 'pt';

    } catch (_) {

        language = 'pt';

    }

    language = language === 'en' ? 'en' : 'pt';

    const ptButton = document.querySelector('#lang-pt');

    const enButton = document.querySelector('#lang-en');


    /* --------------------------------------------------
       02.1. Função central de tradução
    -------------------------------------------------- */

    function t(key) {

        return dictionary[language][key]

            ?? dictionary.pt[key]

            ?? key;

    }


    /* --------------------------------------------------
       02.2. Atualização dos textos
    -------------------------------------------------- */

    function translate(root = document) {

        root.querySelectorAll('[data-i18n]')
            .forEach(element => {

                const key = element.dataset.i18n;

                element.textContent = t(key);

            });

    }


    /* --------------------------------------------------
       02.3. Alteração global do idioma
    -------------------------------------------------- */

    function setLanguage(value) {

        language = value === 'en' ? 'en' : 'pt';

        const isEnglish = language === 'en';

        document.documentElement.lang = isEnglish

            ? 'en-US'

            : 'pt-BR';

        translate();

        ptButton.setAttribute(
            'aria-pressed',
            String(!isEnglish)
        );

        enButton.setAttribute(
            'aria-pressed',
            String(isEnglish)
        );

        document.title = isEnglish

            ? 'Rian Fernandes | Software Developer in Training'

            : 'Rian Fernandes | Desenvolvedor de Software em Formação';

        try {

            localStorage.setItem(
                'rfdev-language',
                language
            );

        } catch (_) {

            // O site continua funcionando sem armazenamento.

        }

        window.dispatchEvent(

            new CustomEvent('rfdev:languagechange', {

                detail: {
                    language
                }

            })

        );

    }


    /* --------------------------------------------------
       02.4. Interface compartilhada com as demonstrações
    -------------------------------------------------- */

    window.RFDEV = {

        t,

        translate,

        getLanguage: () => language

    };

    ptButton.addEventListener('click', () => {

        setLanguage('pt');

    });

    enButton.addEventListener('click', () => {

        setLanguage('en');

    });


    /* ==================================================
       03. NAVEGAÇÃO ATIVA
    ================================================== */

    const navLinks = [

        ...document.querySelectorAll('.navlinks a')

    ];

    function updateNavigation() {

        let current = 'inicio';

        navLinks.forEach(link => {

            const section = document.getElementById(
                link.hash.slice(1)
            );

            if (
                section &&
                section.getBoundingClientRect().top <= 150
            ) {

                current = section.id;

            }

        });

        navLinks.forEach(link => {

            const active = link.hash === '#' + current;

            link.classList.toggle('active', active);

            if (active) {

                link.setAttribute(
                    'aria-current',
                    'location'
                );

            } else {

                link.removeAttribute('aria-current');

            }

        });

    }

    window.addEventListener(
        'scroll',
        updateNavigation,
        { passive: true }
    );

    window.addEventListener(
        'resize',
        updateNavigation
    );


    /* ==================================================
       04. ANIMAÇÕES DE ENTRADA
    ================================================== */

    const reducedMotion = matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (
        !reducedMotion &&
        'IntersectionObserver' in window
    ) {

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add('reveal');

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: .12
            }

        );

        document.querySelectorAll('.wrap > section')
            .forEach(section => {

                observer.observe(section);

            });

    }


    /* ==================================================
       05. ANO AUTOMÁTICO
    ================================================== */

    document.querySelector('#copyright').textContent =

        `© ${new Date().getFullYear()} · RF.dev`;


    /* ==================================================
       06. INICIALIZAÇÃO
    ================================================== */

    setLanguage(language);

    updateNavigation();

})();
