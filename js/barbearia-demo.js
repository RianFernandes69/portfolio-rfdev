
/* ==================================================
   RF.DEV | SISTEMA DE GERENCIAMENTO DE BARBEARIA
   Arquivo: barbearia-demo.js

   Simulação em JavaScript inspirada no sistema
   desenvolvido em Python.

   Não executa o código Python real.
================================================== */


/* ==================================================
   01. CENÁRIOS DA DEMONSTRAÇÃO
================================================== */

const TS = [

    // Cadastro de cliente

    [
        'Cadastro de cliente',
        [
            ['in', 'Nome do cliente:', 'João Silva'],

            ['out', '<span class="ok">✓ Cliente cadastrado.</span>'],

            [
                'in',
                'Serviço [1] Corte  [2] Barba  [3] Corte + barba:',
                '3'
            ],

            [
                'out',
                '<span class="ok">✓ Serviço selecionado: Corte + barba</span>'
            ]
        ]
    ],

    // Agendamento

    [
        'Agendamento',
        [
            ['in', 'Data (DD/MM/AAAA):', '05/12/2026'],

            ['in', 'Horário (HH:MM):', '14:00'],

            [
                'out',
                '<span class="ok">✓ Agendamento confirmado: 05/12/2026 às 14:00</span>'
            ]
        ]
    ],

    // Consulta de horários disponíveis

    [
        'Horários livres',
        [
            [
                'in',
                'Consultar horários livres em (DD/MM/AAAA):',
                '05/12/2026'
            ],

            ['out', 'Horários disponíveis:'],

            [
                'out',
                '<span class="hl">09:00  10:00  11:00  15:00  16:00</span>'
            ]
        ]
    ],

    // Prevenção de conflitos

    [
        'Conflito',
        [
            ['in', 'Data (DD/MM/AAAA):', '05/12/2026'],

            ['in', 'Horário (HH:MM):', '14:00'],

            [
                'out',
                '<span class="er">✗ Horário indisponível. Escolha outro horário.</span>'
            ],

            [
                'out',
                'Sugestões: <span class="hl">15:00  16:00</span>'
            ]
        ]
    ],

    // Cancelamento

    [
        'Cancelamento',
        [
            ['in', 'Cancelar agendamento de:', 'João Silva'],

            [
                'out',
                '<span class="ok">✓ Agendamento de 05/12/2026 às 14:00 cancelado.</span>'
            ]
        ]
    ],

    // Reagendamento

    [
        'Reagendamento',
        [
            ['in', 'Reagendar agendamento de:', 'João Silva'],

            ['in', 'Novo horário (HH:MM):', '15:00'],

            [
                'out',
                '<span class="ok">✓ Reagendado para 05/12/2026 às 15:00.</span>'
            ]
        ]
    ],

    // Validação

    [
        'Validação',
        [
            ['in', 'Data (DD/MM/AAAA):', '31/02/2026'],

            [
                'out',
                '<span class="er">✗ Data inválida. Use o formato DD/MM/AAAA.</span>'
            ],

            ['in', 'Horário (HH:MM):', '25:99'],

            [
                'out',
                '<span class="er">✗ Horário inválido. Use o formato HH:MM.</span>'
            ]
        ]
    ]

];


/* ==================================================
   02. ESTADO E CONFIGURAÇÕES
================================================== */

let tk = 0;

let tidx = 0;

const rmo = matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;


/* ==================================================
   03. FUNÇÕES AUXILIARES
================================================== */

const wait = ms => new Promise(resolve => {

    setTimeout(resolve, rmo ? 0 : ms);

});


/* ==================================================
   04. EXECUÇÃO DA DEMONSTRAÇÃO
================================================== */

async function runT(i) {

    const b = document.getElementById('tbody');

    if (!b || !TS[i]) return;

    const my = ++tk;

    tidx = i;

    b.innerHTML =
        '<div class="d">$ python barbearia_v1.py</div>';


    /* ----------------------------------------------
       04.1. Atualização da navegação
    ---------------------------------------------- */

    document.querySelectorAll('#ttabs button')
        .forEach((x, j) => {

            x.classList.toggle('on', j === i);

            x.setAttribute('aria-selected', j === i);

        });

    await wait(350);


    /* ----------------------------------------------
       04.2. Processamento das mensagens
    ---------------------------------------------- */

    for (const [k, txt, val] of TS[i][1]) {

        if (my !== tk) return;

        const d = document.createElement('div');

        b.append(d);


        /* ------------------------------------------
           04.3. Simulação de entrada de dados
        ------------------------------------------ */

        if (k === 'in') {

            d.innerHTML =
                `<span class="pr">❯</span> ${txt} <span class="v"></span><i class="cu"></i>`;

            const v = d.querySelector('.v');

            for (const c of val) {

                if (my !== tk) return;

                v.textContent += c;

                await wait(55);

            }

            d.querySelector('.cu').remove();

            await wait(320);

        }


        /* ------------------------------------------
           04.4. Respostas simuladas
        ------------------------------------------ */

        else {

            d.innerHTML = txt;

            await wait(420);

        }

        b.scrollTop = b.scrollHeight;

    }


    /* ----------------------------------------------
       04.5. Finalização
    ---------------------------------------------- */

    if (my === tk) {

        b.insertAdjacentHTML(

            'beforeend',

            '<div><span class="pr">❯</span> <i class="cu"></i></div>'

        );

        b.scrollTop = b.scrollHeight;

    }

}


/* ==================================================
   05. CRIAÇÃO DOS BOTÕES INTERATIVOS
================================================== */

function initTerminal() {

    const t = document.getElementById('ttabs');

    const term = document.getElementById('term');

    if (!t || !term) return;

    t.innerHTML = TS.map((x, i) =>

        `<button type="button" role="tab" aria-selected="false" data-terminal="${i}">${x[0]}</button>`

    ).join('');


    /* ----------------------------------------------
       05.1. Eventos dos botões
    ---------------------------------------------- */

    t.querySelectorAll('button').forEach(button => {

        button.addEventListener('click', () => {

            runT(Number(button.dataset.terminal));

        });

    });


    /* ----------------------------------------------
       06. OBSERVAÇÃO DA VISIBILIDADE
    ---------------------------------------------- */

    if ('IntersectionObserver' in window) {

        const io = new IntersectionObserver(

            entries => {

                if (entries[0].isIntersecting) {

                    io.disconnect();

                    if (tk === 0) {

                        runT(0);

                    }

                }

            },

            {
                threshold: .3
            }

        );

        io.observe(term);

    } else {

        runT(0);

    }

}


/* ==================================================
   FIM DO ARQUIVO BARBEARIA-DEMO.JS
================================================== */
