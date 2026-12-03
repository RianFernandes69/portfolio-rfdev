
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

            orbitaDescription: "Cardápio digital e preparação de pedidos para uma hamburgueria de Tianguá, Ceará.",

            orbitaStatus: "● EM HOMOLOGAÇÃO",

            orbitaExplore: "Explorar projeto",

            orbitaDemo: "Demonstração interativa",

            orbitaSource: "Ver código-fonte",

            orbitaCase: "Órbita 088 em estudo de caso",

            orbitaBrief: "Do cardápio ao pedido",

            orbitaBriefText: "A hamburgueria precisava apresentar o cardápio no celular e organizar escolhas de lanches, adicionais e entrega antes do atendimento pelo WhatsApp. A identidade combina preto, dourado, laranja e vermelho com referências espaciais.",

            orbitaChallenge: "O desafio da personalização",

            orbitaChallengeText: "Duas unidades do mesmo lanche podem ter valores e observações diferentes. O carrinho agrupa produtos e variantes, preserva os adicionais de cada unidade e permite escolher qual remover.",

            orbitaFeatures: "Funcionalidades implementadas",

            orbitaCatalog: "Busca, categorias fixas e catálogo responsivo, com atalhos para o carrinho no celular.",

            orbitaCheckout: "Entrega em Tianguá ou retirada, regras de horário e taxa, quatro formas de pagamento e validação de troco.",

            orbitaWhatsApp: "Revisão do pedido e mensagem pronta para enviar ou copiar. A hamburgueria confirma o pedido na conversa.",

            orbitaTech: "Decisões técnicas",

            orbitaTechText: "HTML, CSS, SVG e JavaScript em módulos nativos. IndexedDB e localStorage mantêm o carrinho sincronizado entre abas. Valores são calculados em centavos, e imagens WebP responsivas reduzem o volume transferido.",

            orbitaResult: "Resultado e próximos passos",

            orbitaResultText: "O fluxo responsivo funciona da navegação ao preparo da mensagem e está em homologação. A publicação comercial depende da validação do estabelecimento. API, persistência no servidor e painel administrativo são possibilidades de evolução.",

            orbitaViews: "Interfaces do cardápio",

            orbitaCaptureNote: "Capturas da aplicação original em execução local. O checkout usa dados fictícios, e a abertura do WhatsApp foi interceptada no teste.",

            orbitaFlow: "Ver categorias, personalização e checkout",

            orbitaMenuGallery: "Categorias e produtos",

            orbitaCustomizeGallery: "Carrinho e personalização",

            orbitaCheckoutGallery: "Preparação para WhatsApp",

            orbitaCoverAlt: "Página inicial com a identidade espacial e atalhos para o cardápio",

            orbitaMenuGalleryAlt: "Cardápio com categorias e cartões de produtos",

            orbitaCustomizeGalleryAlt: "Carrinho com adicionais e observação por unidade",

            orbitaCheckoutGalleryAlt: "Checkout com pagamento e opções para preparar a mensagem do pedido",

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

            orbitaDetails: "Prévia do catálogo, das etapas e do carrinho em um ambiente simulado. Itens e valores são ilustrativos. Nenhum pedido real é enviado.",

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

            javascriptLearning: "JavaScript na prática em interfaces responsivas, lógica de pedidos e validação de dados. Sigo aprofundando a linguagem.",

            aboutLabel: '03 / SOBRE',

            aboutTitle: 'Da infraestrutura ao software.',

            aboutDescription: "Técnico em Redes de Computadores e desenvolvedor em formação. Desenvolvo soluções web para negócios reais, como o cardápio da Órbita 088. Uso lógica de programação para resolver problemas de atendimento e organizo a evolução do código com Git e GitHub.",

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

            orbitaDescription: "Digital menu and order preparation for a burger restaurant in Tianguá, Ceará.",

            orbitaStatus: "● IN ACCEPTANCE TESTING",

            orbitaExplore: "Explore the project",

            orbitaDemo: "Interactive demo",

            orbitaSource: "View source code",

            orbitaCase: "Órbita 088 case study",

            orbitaBrief: "From menu to order",

            orbitaBriefText: "The restaurant needed a mobile menu that organized burger choices, add-ons and fulfillment before the WhatsApp conversation. Its space-inspired identity pairs black, gold, orange and red.",

            orbitaChallenge: "The customization challenge",

            orbitaChallengeText: "Two units of the same burger can have different prices and notes. The cart groups products and variants, retains each unit’s add-ons and lets customers choose which unit to remove.",

            orbitaFeatures: "Implemented features",

            orbitaCatalog: "Search, sticky category navigation and a responsive catalog with mobile cart shortcuts.",

            orbitaCheckout: "Delivery in Tianguá or pickup, business hours and delivery fees, four payment methods and change validation.",

            orbitaWhatsApp: "Order review and a message ready to send or copy. The restaurant confirms the order in the conversation.",

            orbitaTech: "Technical decisions",

            orbitaTechText: "HTML, CSS, SVG and native JavaScript modules. IndexedDB and localStorage keep the cart in sync across tabs. Prices are calculated in cents, and responsive WebP images reduce transfer size.",

            orbitaResult: "Outcome and next steps",

            orbitaResultText: "The responsive flow runs from browsing through message preparation and is in acceptance testing. Commercial launch requires the restaurant’s approval. A server API, server-side storage and an admin dashboard are future directions.",

            orbitaViews: "Menu interfaces",

            orbitaCaptureNote: "Screenshots of the original app running locally. Checkout uses fictional data, and the WhatsApp launch was intercepted during testing.",

            orbitaFlow: "See categories, customization and checkout",

            orbitaMenuGallery: "Categories and products",

            orbitaCustomizeGallery: "Cart and customization",

            orbitaCheckoutGallery: "Preparing a WhatsApp order",

            orbitaCoverAlt: "Home page with space-themed branding and menu shortcuts",

            orbitaMenuGalleryAlt: "Menu with category navigation and product cards",

            orbitaCustomizeGalleryAlt: "Cart with add-ons and a note for an individual item",

            orbitaCheckoutGalleryAlt: "Checkout with payment and options to prepare the order message",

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

            orbitaDetails: "Preview the catalog, steps and cart in a simulated environment. Items and prices are illustrative. No real orders are sent.",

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

            javascriptLearning: "Hands-on JavaScript for responsive interfaces, order logic and data validation. I continue to build on these skills.",

            aboutLabel: '03 / ABOUT',

            aboutTitle: 'From infrastructure to software.',

            aboutDescription: "Computer Networks technician and software developer in training. I build web solutions for real businesses, including the Órbita 088 menu. I use programming logic to solve service problems and track changes with Git and GitHub.",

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


        root.querySelectorAll('[data-i18n-alt]').forEach(image => {
            image.alt = t(image.dataset.i18nAlt);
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

    const header = document.querySelector('#site-header');
    const navLinks = header.querySelector('.navlinks');
    const navigation = [...navLinks.querySelectorAll('a')].map(link => ({
        link,
        section: document.getElementById(link.hash.slice(1))
    }));
    const scroller = document.scrollingElement;
    let activeLink;
    let requestedHash = location.hash;
    let settledScrollTop;
    let navigationFrame;

    function updateNavigation() {
        const anchorOffset = parseFloat(getComputedStyle(scroller).scrollPaddingTop);
        const sectionThreshold = Math.max(anchorOffset + 18, scroller.clientHeight * .35);
        const atBottom = scroller.scrollTop > 0 &&
            scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop <= 2;

        const requested = navigation.find(({ link }) => link.hash === requestedHash);

        // Native anchors can share the same final scroll position on tall screens.
        const current = requested ?? (atBottom
            ? navigation.at(-1)
            : navigation.findLast(({ section }) =>
                section.getBoundingClientRect().top <= sectionThreshold
            ) ?? navigation[0]);

        if (activeLink !== current.link) {
            activeLink?.removeAttribute('aria-current');
            activeLink = current.link;
            activeLink.setAttribute('aria-current', 'location');
        }

        const headerBounds = header.getBoundingClientRect();
        const navBounds = navLinks.getBoundingClientRect();
        const linkBounds = activeLink.getBoundingClientRect();
        const left = Math.max(linkBounds.left, navBounds.left);
        const right = Math.min(linkBounds.right, navBounds.right);
        const width = Math.min(52, Math.max(0, right - left));
        const x = (left + right - width) / 2 - headerBounds.left;

        header.style.setProperty('--nav-indicator-x', `${x}px`);
        header.style.setProperty('--nav-indicator-width', `${width}px`);
    }

    function scheduleNavigationUpdate() {
        if (navigationFrame) return;

        navigationFrame = requestAnimationFrame(() => {
            navigationFrame = undefined;
            updateNavigation();
        });
    }

    function releaseRequestedSection() {
        requestedHash = '';
        settledScrollTop = undefined;
        scheduleNavigationUpdate();
    }

    function selectAnchor(hash) {
        requestedHash = hash;
        settledScrollTop = undefined;

        const requested = navigation.find(({ link }) => link.hash === hash);
        if (requested) {
            const offset = parseFloat(getComputedStyle(scroller).scrollPaddingTop);
            const top = scroller.scrollTop + requested.section.getBoundingClientRect().top - offset;
            const destination = Math.max(0, Math.min(top, scroller.scrollHeight - scroller.clientHeight));
            if (Math.abs(destination - scroller.scrollTop) <= 2) {
                settledScrollTop = scroller.scrollTop;
            }
        }

        scheduleNavigationUpdate();
    }

    document.addEventListener('click', event => {
        const link = event.target.closest('a[href^="#"]');

        if (link && !event.defaultPrevented && !event.metaKey &&
            !event.ctrlKey && !event.shiftKey && !event.altKey) {
            selectAnchor(link.hash);
        }
    });

    window.addEventListener('hashchange', () => selectAnchor(location.hash));
    window.addEventListener('scroll', () => {
        if (settledScrollTop !== undefined && scroller.scrollTop !== settledScrollTop) {
            releaseRequestedSection();
        }
        scheduleNavigationUpdate();
    }, { passive: true });
    document.addEventListener('scrollend', () => {
        if (requestedHash) settledScrollTop = scroller.scrollTop;
    });
    window.addEventListener('wheel', releaseRequestedSection, { passive: true });
    window.addEventListener('touchmove', releaseRequestedSection, { passive: true });
    window.addEventListener('keydown', event => {
        if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
            releaseRequestedSection();
        }
    });
    window.addEventListener('resize', scheduleNavigationUpdate);
    window.addEventListener('rfdev:languagechange', scheduleNavigationUpdate);
    navLinks.addEventListener('scroll', scheduleNavigationUpdate, { passive: true });
    document.fonts.ready.then(scheduleNavigationUpdate);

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
