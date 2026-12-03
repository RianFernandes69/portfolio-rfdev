
/* ==================================================
   RF.DEV | PORTFÓLIO PROFISSIONAL 2.0
   Arquivo: orbita-demo.js
================================================== */

(() => {

    'use strict';


    /* ==================================================
       01. CONFIGURAÇÕES
    ================================================== */

    const $ = selector => document.querySelector(selector);

    const { t, getLanguage } = window.RFDEV;

    const INTERVAL = 1500;

    const reduced = matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    let step = 0;

    let playing = !reduced;

    const mock = $('#mock');

    const highlight = $('#highlight');

    const buttons = [...$('#steps').children];

    const burgerVariants = ['classic', 'bacon', 'double'];


    /* ==================================================
       02. DEMONSTRAÇÃO DESKTOP
    ================================================== */

    function renderProducts() {

        const names = [

            t('classic'),

            'Bacon',

            t('double')

        ];

        const prices = [25, 33, 38];

        $('#f1').innerHTML = names.map((name, index) => `

            <div class="food">

                ${burgerImage(burgerVariants[index], 'class="burger"')}

                ${name}<br>

                R$ ${prices[index]},00

            </div>

        `).join('');

    }


    /* --------------------------------------------------
       02.1. Posicionamento do destaque

       Usa as dimensões locais do elemento, evitando
       deslocamentos durante animações de entrada.
    -------------------------------------------------- */

    function show(index) {

        step = index;

        const target = $('#f' + index);

        const mockRect = mock.getBoundingClientRect();

        const rect = target.getBoundingClientRect();

        highlight.style.left =
            rect.left - mockRect.left + 'px';

        highlight.style.top =
            rect.top - mockRect.top + 'px';

        highlight.style.width = rect.width + 'px';

        highlight.style.height = rect.height + 'px';

        buttons.forEach((button, i) => {

            const active = index === i;

            button.classList.toggle('active', active);

            button.setAttribute(
                'aria-pressed',
                String(active)
            );

        });

        $('#progress').style.width =
            (index + 1) * 25 + '%';

    }


    /* --------------------------------------------------
       02.2. Controles da animação
    -------------------------------------------------- */

    function updateAutoButton() {

        $('#auto').textContent = playing

            ? t('pause')

            : t('play');

        $('#auto').setAttribute(
            'aria-pressed',
            String(playing)
        );

    }

    buttons.forEach((button, index) => {

        button.addEventListener('click', () => {

            show(index);

        });

    });

    $('#auto').addEventListener('click', () => {

        playing = !playing;

        updateAutoButton();

    });

    setInterval(() => {

        const rect = mock.getBoundingClientRect();

        if (

            playing &&

            !document.hidden &&

            rect.bottom > 0 &&

            rect.top < innerHeight

        ) {

            show((step + 1) % 4);

        }

    }, INTERVAL);

    window.addEventListener('resize', () => {

        show(step);

    });

    if ('ResizeObserver' in window) {

        new ResizeObserver(() => {

            show(step);

        }).observe(mock);

    }


    /* ==================================================
       03. DICIONÁRIO DA DEMONSTRAÇÃO MOBILE
    ================================================== */

    const mobileDictionary = {

        pt: {

            location: 'HAMBURGUERIA · TIANGUÁ, CE',

            flavor: 'Sabor',

            orbit: 'em órbita.',

            description: 'Cardápio digital da hamburgueria.',

            viewMenu: 'Ver cardápio',

            menu: 'Cardápio',

            contact: 'Contato',

            notice:
                'Demonstração conceitual · itens e valores ilustrativos · carrinho planejado, simulado aqui.',

            all: 'Todos',

            classics: 'Clássicos',

            specials: 'Especiais',

            add: '+ Adicionar',

            footer:
                'Pedidos pelo WhatsApp. Nesta demonstração nenhum pedido é enviado.',

            cart: 'Carrinho (simulação)',

            viewCart: 'Ver carrinho',

            yourCart: 'Seu carrinho',

            empty: 'Seu carrinho está vazio.',

            checkout: 'Simular pedido pelo WhatsApp',

            continue: 'Continuar comprando',

            sent: 'Demonstração: nenhum pedido é enviado.',

            item: 'item',

            items: 'itens',

            total: 'Total',

            openMenu: 'Abrir menu',

            addUnit: 'Adicionar uma unidade',

            removeUnit: 'Remover uma unidade'

        },

        en: {

            location: 'BURGER RESTAURANT · TIANGUÁ, CE',

            flavor: 'Flavor',

            orbit: 'in orbit.',

            description: 'Explore the digital burger menu.',

            viewMenu: 'View menu',

            menu: 'Menu',

            contact: 'Contact',

            notice:
                'Conceptual demo · illustrative products and prices · planned cart functionality simulated here.',

            all: 'All',

            classics: 'Classics',

            specials: 'Specials',

            add: '+ Add',

            footer:
                'Orders via WhatsApp. No real orders are sent in this demo.',

            cart: 'Cart (simulation)',

            viewCart: 'View cart',

            yourCart: 'Your cart',

            empty: 'Your cart is empty.',

            checkout: 'Simulate WhatsApp order',

            continue: 'Continue shopping',

            sent: 'Demo: no real order was sent.',

            item: 'item',

            items: 'items',

            total: 'Total',

            openMenu: 'Open menu',

            addUnit: 'Add one item',

            removeUnit: 'Remove one item'

        }

    };

    function mt(key) {

        return mobileDictionary[getLanguage()][key];

    }


    /* ==================================================
       04. PRODUTOS DEMONSTRATIVOS
    ================================================== */

    const products = [

        {

            name: 'Órbita Clássico',

            enName: 'Órbita Classic',

            pt: 'Pão brioche, blend 160 g, queijo e molho da casa',

            en: 'Brioche bun, 160 g beef patty, cheese and house sauce',

            price: 32,

            category: 'c'

        },

        {

            name: 'Supernova',

            illustration: 'double',

            enName: 'Supernova',

            pt: 'Blend duplo, cheddar e bacon crocante',

            en: 'Double beef patty, cheddar and crispy bacon',

            price: 39,

            category: 'e'

        },

        {

            name: 'Nebulosa',

            enName: 'Nebulosa',

            pt: 'Blend, queijo e cebola caramelizada',

            en: 'Beef patty, cheese and caramelized onions',

            price: 34,

            category: 'e'

        },

        {

            name: 'Galáxia',

            enName: 'Galáxia',

            pt: 'Blend 160 g, queijo, alface e tomate',

            en: '160 g beef patty, cheese, lettuce and tomato',

            price: 30,

            category: 'c'

        },

        {

            name: 'Eclipse',

            enName: 'Eclipse',

            pt: 'Blend, queijo, pimenta e molho especial',

            en: 'Beef patty, cheese, pepper and special sauce',

            price: 36,

            category: 'e'

        },

        {

            name: 'Cometa',

            enName: 'Cometa',

            pt: 'Blend, queijo prato e maionese defumada',

            en: 'Beef patty, prato cheese and smoked mayonnaise',

            price: 31,

            category: 'c'

        }

    ];

    function productName(product) {

        return getLanguage() === 'en'

            ? product.enName

            : product.name;

    }

    function money(value) {

        return new Intl.NumberFormat(

            getLanguage() === 'en' ? 'en-US' : 'pt-BR',

            {

                style: 'currency',

                currency: 'BRL'

            }

        ).format(value);

    }


    /* ==================================================
       05. ILUSTRAÇÕES DO CARDÁPIO
    ================================================== */

    function burgerArtwork(variant) {
        const double = variant === 'double';
        const patty = `
            <path fill="#69361B" d="M18 48h64q9 0 9 7t-9 7H18q-9 0-9-7t9-7Z"/>
            <path stroke="#935432" stroke-width="1.5" fill="none" d="M16 54q4-3 12-2m44 1q9-1 12 2"/>
        `;
        const cheese = `
            <path fill="#F7B522" d="M12 48h76q0 4-5 4H69q-8 0-15 7-4 4-8 0-7-7-15-7H17q-5 0-5-4Z"/>
            <path fill="none" stroke="#FFD36A" stroke-width="1.1" d="M37 52q6 2 10 6"/>
        `;
        const bacon = `
            <path fill="#BD4528" d="M7 47q4-5 10-2l4 2q4 2 8 0l8-3v5l-7 4q-5 2-10 0l-5-3q-3-1-6 1Zm56-3 8 3q4 2 8 0l4-2q6-3 10 2l-2 4q-3-2-6-1l-5 3q-5 2-10 0l-7-4Z"/>
            <path fill="none" stroke="#F99B67" stroke-width="1.4" d="M11 47q3-1 8 2t12 0m38 0q7 3 12 0t8-2"/>
        `;

        return `
            <g transform="${double ? 'translate(4 3) scale(.92)' : 'translate(0 0)'}">
                <ellipse cx="50" cy="69" rx="45" ry="4" fill="#120907" opacity=".45"/>
                <g stroke="#321805" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <path fill="#E98A25" d="M11 59h78q1 10-11 10H22q-12 0-11-10Z"/>
                    <path stroke="#F9AD4B" stroke-width="1.5" fill="none" d="M16 63q3 3 8 3h49"/>
                    ${patty}
                    ${cheese}
                    ${variant === 'bacon' ? bacon : ''}
                    ${double ? `<g transform="translate(0 -10)">${patty}${cheese}</g>` : ''}
                    <g transform="translate(0 ${double ? -10 : 0})">
                        <path fill="#D7462C" d="M12 39h76q3 0 3 5t-5 5H14q-5 0-5-5t3-5Z"/>
                        <path fill="none" stroke="#F98455" stroke-width="1.4" d="M15 44h18m34 0h17"/>
                        <path fill="#659C28" d="M12 33h76q7 0 7 5t-6 5q-5 0-10-3-3-2-7 0-6 5-13 1-4-3-8 0-5 4-11 0-4-3-8 0-6 4-13 0-3-2-7 0-7 4-7-3 0-5 7-5Z"/>
                        <path fill="none" stroke="#9BC443" stroke-width="1.4" d="M10 38q3-3 8-1m64 0q5-2 8 1"/>
                        <path fill="#F19D30" d="M11 33C11 24 25 8 50 8S89 24 89 33q0 4-5 4H16q-5 0-5-4Z"/>
                        <path fill="#D77B1F" stroke="none" d="M13 32c8 3 52 4 69-2l3-2 2 5q0 2-3 2H16q-3 0-3-3Z"/>
                        <path fill="none" stroke="#FFD183" stroke-width="1.7" d="M16 29C21 18 34 12 49 11"/>
                        <path fill="none" stroke="#FFE0A7" stroke-width="2.1" d="m25 27 2-2m7-6 2-1m8 9 2-2m4-9 1 2m11 1 2 1m-4 7 2 2m11-5 2 2"/>
                    </g>
                </g>
            </g>
            ${variant === 'hero' ? `
                <path fill="none" stroke="#FFB253" stroke-width="2.2" stroke-linecap="round"
                    d="m84 13 2-6m4 10 5-4m-2 10 5-1"/>
            ` : ''}
        `;
    }

    function burgerImage(variant, attributes, viewBox = '0 0 100 75') {
        return `<svg viewBox="${viewBox}" aria-hidden="true" ${attributes}>
            ${burgerArtwork(variant)}
        </svg>`;
    }


    /* ==================================================
       06. ESTADO DA DEMONSTRAÇÃO MOBILE
    ================================================== */

    const phonePanel = $('#phonepanel');

    const phoneButton = $('#phonebtn');

    const mobileHost = $('#mobilehost');

    const mobileDialog = $('#mobiledialog');

    const fullHost = $('#fullhost');

    const mobileApp = document.createElement('div');

    mobileApp.className = 'mobile-host od';

    const quantities = products.map(() => 0);

    let mounted = false;

    let currentFilter = '';

    let cartOpen = false;

    let menuOpen = false;

    let toastTimer;


    /* ==================================================
       07. CONSTRUÇÃO DO IPHONE INTERATIVO
    ================================================== */

    function renderMobile(scrollPosition = 0) {

        const top = mobileDialog.open ? 0 : 47;

        const cards = products.map((product, index) => `

            <div
                class="od-c"
                data-k="${product.category}"
            >

                <div>

                    ${burgerImage(product.illustration ?? 'classic', 'width="62"')}

                </div>

                <div style="flex:1">

                    <h3>${productName(product)}</h3>

                    <p>${product[getLanguage()]}</p>

                    <b>${money(product.price)}</b>

                    <button
                        class="od-add"
                        data-add="${index}"
                        type="button"
                    >${mt('add')}</button>

                </div>

            </div>

        `).join('');

        mobileApp.innerHTML = `

            <div class="od-s" style="top:${top}px">

                <header class="od-h">

                    <b>ÓRBITA <i>088</i></b>

                    <button
                        class="od-mb"
                        type="button"
                        aria-label="${mt('openMenu')}"
                        aria-expanded="${menuOpen}"
                    >☰</button>

                </header>

                <nav class="od-nv ${menuOpen ? 'on' : ''}">

                    <button data-go="odc" type="button">
                        ${mt('menu')}
                    </button>

                    <button data-go="odf" type="button">
                        ${mt('contact')}
                    </button>

                </nav>

                <section class="od-hero">

                    <small>${mt('location')}</small>

                    <h1>

                        ${mt('flavor')}<br>

                        <i>${mt('orbit')}</i>

                    </h1>

                    <p>${mt('description')}</p>

                    <div class="od-bg">

                        ${burgerImage('hero', 'width="150"', '-2 -3 112 84')}

                    </div>

                    <button
                        class="od-cta"
                        data-go="odc"
                        type="button"
                    >${mt('viewMenu')}</button>

                </section>

                <div class="od-n">

                    ${mt('notice')}

                </div>

                <section class="od-sec" id="odc">

                    <h2>${mt('menu')}</h2>

                    <div class="od-ch">

                        <button data-filter="" type="button">
                            ${mt('all')}
                        </button>

                        <button data-filter="c" type="button">
                            ${mt('classics')}
                        </button>

                        <button data-filter="e" type="button">
                            ${mt('specials')}
                        </button>

                    </div>

                    ${cards}

                </section>

                <footer class="od-f" id="odf">

                    <b>${mt('contact')}</b><br>

                    ${mt('footer')}

                </footer>

                <div class="od-bar">

                    <span>

                        ${mt('cart')}

                        <b></b>

                    </span>

                    <button
                        class="od-cart"
                        type="button"
                        aria-expanded="${cartOpen}"
                    >${mt('viewCart')}</button>

                </div>

                <div
                    class="od-cartpanel"
                    ${cartOpen ? '' : 'hidden'}
                >

                    <h3>${mt('yourCart')}</h3>

                    <div class="od-items"></div>

                    <p class="od-total"></p>

                    <button class="od-wa" type="button">
                        ${mt('checkout')}
                    </button>

                    <button class="od-closecart" type="button">
                        ${mt('continue')}
                    </button>

                </div>

            </div>

            <div class="od-t" role="status"></div>

        `;

        applyFilter();

        renderCart();

        mobileApp.querySelector('.od-s').scrollTop =
            scrollPosition;

    }


    /* ==================================================
       08. FILTROS
    ================================================== */

    function applyFilter() {

        mobileApp.querySelectorAll('[data-filter]')
            .forEach(button => {

                const active =

                    button.dataset.filter === currentFilter;

                button.classList.toggle('on', active);

                button.setAttribute(
                    'aria-pressed',
                    String(active)
                );

            });

        mobileApp.querySelectorAll('.od-c')
            .forEach(card => {

                card.hidden =

                    currentFilter !== '' &&

                    card.dataset.k !== currentFilter;

            });

    }


    /* ==================================================
       09. CARRINHO
    ================================================== */

    function renderCart() {

        const count = quantities.reduce(
            (sum, value) => sum + value,
            0
        );

        const total = quantities.reduce(

            (sum, value, index) =>

                sum + value * products[index].price,

            0

        );

        const bar = mobileApp.querySelector('.od-bar');

        const panel = mobileApp.querySelector('.od-cartpanel');

        bar.classList.toggle('on', count > 0);

        bar.querySelector('b').textContent =

            `${count} ${count === 1 ? mt('item') : mt('items')} · ${money(total)}`;

        panel.querySelector('.od-items').innerHTML =

            quantities.map((quantity, index) => {

                if (!quantity) return '';

                const product = products[index];

                return `

                    <div class="od-item">

                        <span>

                            ${productName(product)}<br>

                            <small>
                                ${money(product.price * quantity)}
                            </small>

                        </span>

                        <div>

                            <button
                                data-minus="${index}"
                                type="button"
                                aria-label="${mt('removeUnit')}"
                            >−</button>

                            <b>${quantity}</b>

                            <button
                                data-plus="${index}"
                                type="button"
                                aria-label="${mt('addUnit')}"
                            >+</button>

                        </div>

                    </div>

                `;

            }).join('') || `<p>${mt('empty')}</p>`;

        panel.querySelector('.od-total').textContent =

            `${mt('total')}: ${money(total)}`;

        panel.querySelector('.od-wa').disabled =
            count === 0;

    }


    /* --------------------------------------------------
       09.1. Abrir e fechar o carrinho
    -------------------------------------------------- */

    function toggleCart(open) {

        cartOpen = open;

        mobileApp.querySelector('.od-cartpanel').hidden =
            !open;

        mobileApp.querySelector('.od-cart').setAttribute(

            'aria-expanded',

            String(open)

        );

        renderCart();

        if (open) {

            mobileApp.querySelector('.od-closecart')
                .focus();

        }

    }


    /* --------------------------------------------------
       09.2. Notificações
    -------------------------------------------------- */

    function notify(message) {

        const toast = mobileApp.querySelector('.od-t');

        toast.textContent = message;

        toast.classList.add('on');

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {

            toast.classList.remove('on');

        }, 2200);

    }


    /* ==================================================
       10. EVENTOS DO IPHONE
    ================================================== */

    mobileApp.addEventListener('click', event => {

        const button = event.target.closest('button');

        if (!button) return;


        /* 10.1. Menu interno */

        if (button.matches('.od-mb')) {

            menuOpen = !menuOpen;

            mobileApp.querySelector('.od-nv')
                .classList.toggle('on', menuOpen);

            button.setAttribute(
                'aria-expanded',
                String(menuOpen)
            );

        }


        /* 10.2. Navegação interna */

        if (button.hasAttribute('data-go')) {

            const section = mobileApp.querySelector(

                '#' + button.dataset.go

            );

            menuOpen = false;

            mobileApp.querySelector('.od-nv')
                .classList.remove('on');

            mobileApp.querySelector('.od-mb')
                .setAttribute('aria-expanded', 'false');

            mobileApp.querySelector('.od-s').scrollTo({

                top: section.offsetTop - 55,

                behavior: reduced ? 'auto' : 'smooth'

            });

        }


        /* 10.3. Filtros */

        if (button.hasAttribute('data-filter')) {

            currentFilter = button.dataset.filter;

            applyFilter();

        }


        /* 10.4. Adicionar produtos */

        if (button.hasAttribute('data-add')) {

            quantities[Number(button.dataset.add)]++;

            renderCart();

        }


        /* 10.5. Alterar quantidades */

        if (
            button.hasAttribute('data-plus') ||
            button.hasAttribute('data-minus')
        ) {

            const plus = button.hasAttribute('data-plus');

            const index = Number(

                plus

                    ? button.dataset.plus

                    : button.dataset.minus

            );

            quantities[index] = Math.max(

                0,

                quantities[index] + (plus ? 1 : -1)

            );

            renderCart();

            const nextButton = mobileApp.querySelector(

                `[data-${plus ? 'plus' : 'minus'}="${index}"]`

            );

            (
                nextButton ||
                mobileApp.querySelector('.od-closecart')
            ).focus();

        }


        /* 10.6. Carrinho e pedido */

        if (button.matches('.od-cart')) {

            toggleCart(true);

        }

        if (button.matches('.od-closecart')) {

            toggleCart(false);

        }

        if (button.matches('.od-wa')) {

            notify(mt('sent'));

        }

    });


    /* ==================================================
       11. ABRIR E FECHAR DEMONSTRAÇÃO
    ================================================== */

    function updatePhoneButton() {

        phoneButton.textContent = phonePanel.hidden

            ? t('testMobile')

            : t('closeMobile');

        phoneButton.setAttribute(

            'aria-expanded',

            String(!phonePanel.hidden)

        );

    }

    phoneButton.addEventListener('click', () => {

        phonePanel.hidden = !phonePanel.hidden;

        if (!phonePanel.hidden && !mounted) {

            mobileHost.append(mobileApp);

            renderMobile();

            mounted = true;

        }

        updatePhoneButton();

    });


    /* ==================================================
       12. MODO TELA CHEIA
    ================================================== */

    $('#mobilefull').addEventListener('click', () => {

        if (!mounted) return;

        const scroller = mobileApp.querySelector('.od-s');

        const position = scroller.scrollTop;

        fullHost.append(mobileApp);

        scroller.style.top = '0px';

        mobileDialog.showModal();

        scroller.scrollTop = position;

        $('#mobileclose').focus();

    });

    $('#mobileclose').addEventListener('click', () => {

        mobileDialog.close();

    });

    mobileDialog.addEventListener('close', () => {

        const scroller = mobileApp.querySelector('.od-s');

        const position = scroller.scrollTop;

        mobileHost.append(mobileApp);

        scroller.style.top = '47px';

        scroller.scrollTop = position;

        $('#mobilefull').focus();

    });


    /* ==================================================
       13. ATUALIZAÇÃO DE IDIOMA
    ================================================== */

    window.addEventListener('rfdev:languagechange', () => {

        renderProducts();

        updateAutoButton();

        updatePhoneButton();

        if (mounted) {

            const position = mobileApp
                .querySelector('.od-s').scrollTop;

            renderMobile(position);

        }

        requestAnimationFrame(() => {

            show(step);

        });

    });


    /* ==================================================
       14. INICIALIZAÇÃO
    ================================================== */

    $('.burger').innerHTML = burgerArtwork('hero');

    renderProducts();

    updateAutoButton();

    updatePhoneButton();

    show(0);

})();
