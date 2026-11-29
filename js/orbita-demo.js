
/* ==================================================
   RF.DEV | ÓRBITA 088
   Arquivo: orbita-demo.js

   Demonstração conceitual da plataforma comercial.

   Não utiliza iframe e não envia pedidos reais.
   Produtos e preços são meramente ilustrativos.
================================================== */


/* ==================================================
   01. COMPONENTES VISUAIS
================================================== */

const OD_BURGER = w => `

    <svg viewBox="0 0 80 60"
         width="${w}"
         aria-hidden="true">

        <path
            d="M8 28a32 24 0 0 1 64 0z"
            fill="#E08A2E"
        />

        <circle cx="26" cy="15" r="1.6" fill="#F5D9A8"/>
        <circle cx="40" cy="11" r="1.6" fill="#F5D9A8"/>
        <circle cx="54" cy="16" r="1.6" fill="#F5D9A8"/>

        <rect x="6" y="30" width="68" height="5"
              rx="2.5" fill="#6EBF3A"/>

        <rect x="8" y="35" width="64" height="9"
              rx="4.5" fill="#5A2E1B"/>

        <rect x="6" y="44" width="68" height="4"
              rx="2" fill="#F5C242"/>

        <path
            d="M8 48h64a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8z"
            fill="#E08A2E"
        />

    </svg>

`;


/* ==================================================
   02. DADOS DOS PRODUTOS
================================================== */

/*
    Estrutura:

    [Nome, Descrição, Preço, Categoria]

    c = Clássicos
    e = Especiais
*/

const OD_P = [

    [
        'Órbita Clássico',
        'Pão brioche, blend 160 g, queijo e molho da casa',
        32,
        'c'
    ],

    [
        'Supernova',
        'Blend duplo, cheddar e bacon crocante',
        39,
        'e'
    ],

    [
        'Nebulosa',
        'Blend, queijo e cebola caramelizada',
        34,
        'e'
    ],

    [
        'Galáxia',
        'Blend 160 g, queijo, alface e tomate',
        30,
        'c'
    ],

    [
        'Eclipse',
        'Blend, queijo, pimenta e molho especial',
        36,
        'e'
    ],

    [
        'Cometa',
        'Blend, queijo prato e maionese defumada',
        31,
        'c'
    ]

];


/* ==================================================
   03. ESTILIZAÇÃO DA DEMONSTRAÇÃO
================================================== */

const OD_CSS = `

    /* ==============================================
       03.1. Contêiner principal
    ============================================== */

    .od {
        position: absolute;
        inset: 0;
        background: #0a0a0b;
        color: #f3f4f6;
        font: 14px/1.45 Inter, system-ui, sans-serif;
        overflow: hidden;
    }

    .od * {
        box-sizing: border-box;
        margin: 0;
    }


    /* ==============================================
       03.2. Área de rolagem
    ============================================== */

    .od-s {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        overflow-y: auto;
        overflow-x: hidden;
        scrollbar-width: none;
        overscroll-behavior: contain;
        scroll-behavior: smooth;
    }

    .od-s::-webkit-scrollbar {
        display: none;
    }


    /* ==============================================
       03.3. Cabeçalho
    ============================================== */

    .od-h {
        position: sticky;
        top: 0;
        z-index: 3;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 18px;
        background: #0a0a0bf2;
        border-bottom: 1px solid #D4A24C33;
    }

    .od-h b {
        font: 700 17px 'Space Grotesk', Inter, sans-serif;
        letter-spacing: .04em;
    }

    .od-h i {
        font-style: normal;
        color: #F97316;
    }


    /* ==============================================
       03.4. Menu mobile
    ============================================== */

    .od-mb {
        background: none;
        border: 1px solid #D4A24C66;
        color: #D4A24C;
        border-radius: 8px;
        width: 38px;
        height: 34px;
        font-size: 17px;
        cursor: pointer;
    }

    .od-nv {
        display: none;
        position: sticky;
        top: 58px;
        z-index: 3;
        background: #16161af5;
        border-bottom: 1px solid #D4A24C33;
        padding: 6px 10px;
    }

    .od-nv.on {
        display: block;
    }

    .od-nv a {
        display: block;
        padding: 11px 8px;
        color: #f3f4f6;
        cursor: pointer;
        border-bottom: 1px solid #ffffff12;
        text-decoration: none;
    }


    /* ==============================================
       03.5. Hero da hamburgueria
    ============================================== */

    .od-hero {
        padding: 26px 20px 28px;

        background:
            radial-gradient(
                90% 60% at 80% 30%,
                #F9731633,
                transparent 70%
            ),
            #0a0a0b;

        text-align: left;
    }

    .od-hero small {
        color: #D4A24C;
        font: 500 11px 'JetBrains Mono', monospace;
        letter-spacing: .12em;
    }

    .od-hero h1 {
        font: 700 40px/1.02 'Space Grotesk', Inter, sans-serif;
        margin: 10px 0;
    }

    .od-hero h1 i {
        font-style: normal;
        color: #F97316;
    }

    .od-hero p {
        color: #9ca3af;
        max-width: 230px;
    }

    .od-bg {
        display: flex;
        justify-content: center;
        margin: 12px 0 4px;
    }


    /* ==============================================
       03.6. Botões compartilhados
    ============================================== */

    .od-cta,
    .od-add,
    .od-wa {
        border: 0;
        border-radius: 10px;
        font: 600 14px Inter, sans-serif;
        cursor: pointer;
    }

    .od-cta {
        background: #F97316;
        color: #111;
        padding: 12px 18px;
        margin-top: 10px;
    }


    /* ==============================================
       03.7. Cardápio
    ============================================== */

    .od-sec {
        padding: 18px 18px 8px;
    }

    .od-sec h2 {
        font: 700 22px 'Space Grotesk', sans-serif;
        margin-bottom: 10px;
    }


    /* ==============================================
       03.8. Filtros de categorias
    ============================================== */

    .od-ch {
        display: flex;
        gap: 8px;
        margin-bottom: 12px;
    }

    .od-ch button {
        background: #16161a;
        color: #9ca3af;
        border: 1px solid #ffffff1f;
        border-radius: 999px;
        padding: 6px 14px;
        font: 500 13px Inter;
        cursor: pointer;
    }

    .od-ch button.on {
        background: #D4A24C;
        color: #111;
        border-color: #D4A24C;
    }


    /* ==============================================
       03.9. Cards dos produtos
    ============================================== */

    .od-c {
        display: flex;
        gap: 12px;
        background: #16161a;
        border: 1px solid #D4A24C2a;
        border-radius: 14px;
        padding: 12px;
        margin-bottom: 10px;
        align-items: center;
    }

    .od-c > div:first-child {
        width: 78px;
        flex: none;
        background: #0a0a0b;
        border-radius: 10px;
        padding: 8px;
    }

    .od-product-info {
        flex: 1;
        min-width: 0;
    }

    .od-c h3 {
        font: 700 16px 'Space Grotesk', sans-serif;
    }

    .od-c p {
        color: #9ca3af;
        font-size: 12px;
        margin: 2px 0 6px;
    }

    .od-c b {
        color: #D4A24C;
    }


    /* ==============================================
       03.10. Adição ao carrinho
    ============================================== */

    .od-add {
        background: #F97316;
        color: #111;
        padding: 6px 12px;
        margin-left: 10px;
        font-size: 13px;
    }

    .od-add:active {
        transform: scale(.95);
    }


    /* ==============================================
       03.11. Rodapé
    ============================================== */

    .od-f {
        padding: 18px;
        color: #9ca3af;
        font-size: 12px;
    }

    .od-f b {
        color: #D4A24C;
    }


    /* ==============================================
       03.12. Aviso conceitual
    ============================================== */

    .od-n {
        margin: 0 18px 10px;
        padding: 8px 10px;
        border: 1px dashed #D4A24C66;
        border-radius: 10px;
        color: #D4A24C;
        font: 500 11px 'JetBrains Mono', monospace;
    }


    /* ==============================================
       03.13. Barra do carrinho
    ============================================== */

    .od-bar {
        position: sticky;
        bottom: 0;
        z-index: 3;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        padding: 10px 14px 30px;
        background: #16161a;
        border-top: 1px solid #D4A24C55;
        transform: translateY(110%);
        transition: transform .3s;
    }

    .od-bar.on {
        transform: none;
    }

    .od-bar span {
        font-size: 12px;
        color: #9ca3af;
    }

    .od-bar b {
        color: #D4A24C;
        display: block;
        font-size: 15px;
    }

    .od-wa {
        background: #22c55e;
        color: #06210f;
        padding: 10px 12px;
    }


    /* ==============================================
       03.14. Notificações
    ============================================== */

    .od-t {
        position: absolute;
        left: 16px;
        right: 16px;
        bottom: 90px;
        z-index: 5;
        background: #DC2626;
        color: #fff;
        border-radius: 10px;
        padding: 10px 12px;
        font-size: 12px;
        opacity: 0;
        transform: translateY(10px);
        transition: .25s;
        pointer-events: none;
    }

    .od-t.on {
        opacity: 1;
        transform: none;
    }


    /* ==============================================
       03.15. Acessibilidade
    ============================================== */

    @media (prefers-reduced-motion: reduce) {

        .od-s {
            scroll-behavior: auto;
        }

        .od-bar,
        .od-t {
            transition: none;
        }

    }

`;


/* ==================================================
   04. MONTAGEM DA DEMONSTRAÇÃO
================================================== */

function mountDemo(el, top = 0) {

    if (!el) return;


    /* ----------------------------------------------
       04.1. Carregamento dos estilos
    ---------------------------------------------- */

    if (!document.getElementById('od-css')) {

        const s = document.createElement('style');

        s.id = 'od-css';

        s.textContent = OD_CSS;

        document.head.append(s);

    }


    /* ----------------------------------------------
       04.2. Configuração do contêiner
    ---------------------------------------------- */

    el.classList.add('od');

    el.setAttribute('data-nt', '');


    /* ----------------------------------------------
       04.3. Geração dos cards
    ---------------------------------------------- */

    const cards = OD_P.map((p, i) => `

        <div class="od-c" data-k="${p[3]}">

            <div>

                ${OD_BURGER(62)}

            </div>

            <div class="od-product-info">

                <h3>${p[0]}</h3>

                <p>${p[1]}</p>

                <b>R$ ${p[2]},00</b>

                <button
                    type="button"
                    class="od-add"
                    data-i="${i}"
                    aria-label="Adicionar ${p[0]}"
                >+ Adicionar</button>

            </div>

        </div>

    `).join('');


    /* ==================================================
       05. ESTRUTURA HTML
    ================================================== */

    el.innerHTML = `

        <div class="od-s" style="top:${top}px">


            <!-- 05.1. Cabeçalho -->

            <header class="od-h">

                <b>ÓRBITA <i>088</i></b>

                <button
                    type="button"
                    class="od-mb"
                    aria-label="Abrir menu"
                    aria-expanded="false"
                >☰</button>

            </header>


            <!-- 05.2. Navegação -->

            <nav class="od-nv">

                <a href="#odc" data-g="odc">Cardápio</a>

                <a href="#odf" data-g="odf">Contato</a>

            </nav>


            <!-- 05.3. Hero -->

            <section class="od-hero">

                <small>HAMBURGUERIA · TIANGUÁ, CE</small>

                <h1>Sabor<br>em <i>órbita</i>.</h1>

                <p>Cardápio digital da hamburgueria.</p>

                <div class="od-bg">

                    ${OD_BURGER(150)}

                </div>

                <button
                    type="button"
                    class="od-cta"
                    data-g="odc"
                >Ver cardápio</button>

            </section>


            <!-- 05.4. Aviso -->

            <div class="od-n">
                Demonstração conceitual · itens e valores ilustrativos · carrinho planejado, simulado aqui
            </div>


            <!-- 05.5. Cardápio -->

            <section class="od-sec" id="odc">

                <h2>Cardápio</h2>

                <div class="od-ch">

                    <button type="button" class="on" data-f=""
                            aria-pressed="true">Todos</button>

                    <button type="button" data-f="c"
                            aria-pressed="false">Clássicos</button>

                    <button type="button" data-f="e"
                            aria-pressed="false">Especiais</button>

                </div>

                ${cards}

            </section>


            <!-- 05.6. Rodapé -->

            <footer class="od-f" id="odf">

                <b>Contato</b><br>

                Pedidos pelo WhatsApp. Nesta demonstração nenhum pedido é enviado.

            </footer>


            <!-- 05.7. Carrinho -->

            <div class="od-bar">

                <span>
                    Carrinho (simulação)
                    <b>0 itens · R$ 0,00</b>
                </span>

                <button
                    type="button"
                    class="od-wa"
                >Pedir no WhatsApp</button>

            </div>

        </div>


        <!-- 05.8. Notificações -->

        <div class="od-t" role="status"></div>

    `;


    /* ==================================================
       06. ELEMENTOS E ESTADO
    ================================================== */

    const s = el.querySelector('.od-s');

    const bar = el.querySelector('.od-bar');

    const toast = el.querySelector('.od-t');

    const menu = el.querySelector('.od-nv');

    const menuButton = el.querySelector('.od-mb');

    let n = 0;

    let tot = 0;

    let tt;


    /* ==================================================
       07. SISTEMA DE NOTIFICAÇÕES
    ================================================== */

    const say = message => {

        toast.textContent = message;

        toast.classList.add('on');

        clearTimeout(tt);

        tt = setTimeout(() => {

            toast.classList.remove('on');

        }, 2200);

    };


    /* ==================================================
       08. CONTROLE DO MENU
    ================================================== */

    menuButton.onclick = e => {

        const open = menu.classList.toggle('on');

        e.currentTarget.setAttribute(
            'aria-expanded',
            open
        );

    };


    /* ==================================================
       09. INTERAÇÕES DA DEMONSTRAÇÃO
    ================================================== */

    el.onclick = e => {


        /* ----------------------------------------------
           09.1. Navegação
        ---------------------------------------------- */

        const g = e.target.closest('[data-g]');

        if (g) {

            e.preventDefault();

            const t = el.querySelector(
                '#' + g.dataset.g
            );

            if (t) {

                s.scrollTo({

                    top: Math.max(0, t.offsetTop - 60)

                });

            }

            menu.classList.remove('on');

            menuButton.setAttribute(
                'aria-expanded',
                'false'
            );

        }


        /* ----------------------------------------------
           09.2. Adição de produtos
        ---------------------------------------------- */

        const a = e.target.closest('.od-add');

        if (a) {

            const product = OD_P[Number(a.dataset.i)];

            if (!product) return;

            n++;

            tot += product[2];

            bar.classList.add('on');

            bar.querySelector('b').textContent =
                `${n} ${n > 1 ? 'itens' : 'item'} · R$ ${tot},00`;

        }


        /* ----------------------------------------------
           09.3. Filtro de categorias
        ---------------------------------------------- */

        const f = e.target.closest('[data-f]');

        if (f) {

            el.querySelectorAll('.od-ch button')
                .forEach(button => {

                    const active = button === f;

                    button.classList.toggle(
                        'on',
                        active
                    );

                    button.setAttribute(
                        'aria-pressed',
                        active
                    );

                });

            el.querySelectorAll('.od-c')
                .forEach(card => {

                    card.style.display =

                        !f.dataset.f ||
                        card.dataset.k === f.dataset.f

                            ? ''

                            : 'none';

                });

        }


        /* ----------------------------------------------
           09.4. Pedido conceitual pelo WhatsApp
        ---------------------------------------------- */

        if (e.target.closest('.od-wa')) {

            say(
                'Demonstração: nenhum pedido é enviado.'
            );

        }

    };

}


/* ==================================================
   FIM DO ARQUIVO ORBITA-DEMO.JS
================================================== */
