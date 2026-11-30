
/* ==================================================
   RF.DEV | PORTFÓLIO PROFISSIONAL 2.0
   Arquivo: barbearia-demo.js
================================================== */

(() => {

    'use strict';


    /* ==================================================
       01. CONFIGURAÇÕES
    ================================================== */

    const $ = selector => document.querySelector(selector);

    const { t, getLanguage } = window.RFDEV;

    const terminal = $('#term');

    const toggle = $('#termauto');

    const controls = $('#termsteps');

    const TYPE_SPEED = 14;

    const LINE_DELAY = 85;

    const STEP_DELAY = 1200;

    const reduced = matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;


    /* ==================================================
       02. FUNCIONALIDADES EM PORTUGUÊS E INGLÊS
    ================================================== */

    const samples = {

        pt: [

            [

                'Cadastro',

                'Cliente: Gabriel\n' +
                'Telefone: informado\n\n' +
                '✓ Cliente cadastrado.'

            ],

            [

                'Agendar',

                'Cliente: Gabriel\n' +
                'Serviço: Corte\n' +
                'Horário: 08:00\n\n' +
                '✓ Agendamento confirmado.'

            ],

            [

                'Horários livres',

                '08:00 — Ocupado\n' +
                '09:00 — Disponível\n' +
                '10:00 — Disponível'

            ],

            [

                'Conflito',

                'Horário solicitado: 08:00\n\n' +
                '✗ Horário já ocupado.'

            ],

            [

                'Cancelar',

                'Cliente: Gabriel\n' +
                'Buscando agendamento...\n\n' +
                '✓ Cancelamento realizado.'

            ],

            [

                'Reagendar',

                'Horário anterior: 08:00\n' +
                'Novo horário: 10:00\n\n' +
                '✓ Reagendamento realizado.'

            ],

            [

                'Validação',

                'Horário informado: 25:00\n\n' +
                '✗ Horário inválido.'

            ]

        ],


        /* --------------------------------------------------
           02.1. Inglês
        -------------------------------------------------- */

        en: [

            [

                'Register',

                'Client: Gabriel\n' +
                'Phone: provided\n\n' +
                '✓ Client registered.'

            ],

            [

                'Book appointment',

                'Client: Gabriel\n' +
                'Service: Haircut\n' +
                'Time: 08:00\n\n' +
                '✓ Appointment confirmed.'

            ],

            [

                'Available times',

                '08:00 — Booked\n' +
                '09:00 — Available\n' +
                '10:00 — Available'

            ],

            [

                'Conflict',

                'Requested time: 08:00\n\n' +
                '✗ Time slot already booked.'

            ],

            [

                'Cancel',

                'Client: Gabriel\n' +
                'Searching appointment...\n\n' +
                '✓ Appointment canceled.'

            ],

            [

                'Reschedule',

                'Previous time: 08:00\n' +
                'New time: 10:00\n\n' +
                '✓ Appointment rescheduled.'

            ],

            [

                'Validation',

                'Entered time: 25:00\n\n' +
                '✗ Invalid time.'

            ]

        ]

    };


    /* ==================================================
       03. ESTADO DA ANIMAÇÃO
    ================================================== */

    let step = -1;

    let playing = !reduced;

    let sequence = 0;

    let typingTimer;

    let nextStep = 0;

    const buttons = [];

    const announcement = document.createElement('div');

    announcement.className = 'sr-only';

    announcement.setAttribute('role', 'status');

    terminal.after(announcement);

    function currentSamples() {

        return samples[getLanguage()];

    }


    /* ==================================================
       04. DIGITAÇÃO PROGRESSIVA
    ================================================== */

    function runTerminal(name, message) {

        clearTimeout(typingTimer);

        const run = ++sequence;

        nextStep = Infinity;

        terminal.replaceChildren();

        announcement.textContent = '';

        const output = document.createElement('span');

        const cursor = document.createElement('span');

        cursor.className = 'typing-cursor';

        cursor.setAttribute('aria-hidden', 'true');

        terminal.append(output, cursor);

        const lines = [

            [

                '❯ ' + name + '\n\n',

                'accent'

            ],

            ...message.split('\n').map(line => [

                line + '\n',

                line.startsWith('✓')

                    ? 'success'

                    : line.startsWith('✗')

                        ? 'error'

                        : ''

            ]),

            [

                '\n❯ ',

                'accent'

            ]

        ];

        let row = 0;

        let position = 0;

        let node;


        /* 04.1. Digitação */

        function type() {

            if (run !== sequence) return;

            if (row >= lines.length) {

                announcement.textContent =

                    name + ': ' + message;

                nextStep = performance.now() + STEP_DELAY;

                return;

            }

            const [line, color] = lines[row];

            const characters = Array.from(line);

            if (position === 0) {

                node = document.createElement('span');

                node.className = color;

                output.append(node);

            }

            if (reduced) {

                node.textContent = line;

                position = characters.length;

            } else {

                node.textContent += characters[position];

                position++;

            }

            if (position >= characters.length) {

                row++;

                position = 0;

            }

            typingTimer = setTimeout(

                type,

                reduced

                    ? 0

                    : position === 0

                        ? LINE_DELAY

                        : TYPE_SPEED

            );

        }

        type();

    }


    /* ==================================================
       05. SELEÇÃO DE FUNCIONALIDADES
    ================================================== */

    function select(index) {

        const list = currentSamples();

        step = index;

        buttons.forEach((button, i) => {

            const active = i === index;

            button.classList.toggle('active', active);

            button.setAttribute(
                'aria-pressed',
                String(active)
            );

        });

        runTerminal(

            list[index][0],

            list[index][1]

        );

    }


    /* --------------------------------------------------
       05.1. Construção dos botões
    -------------------------------------------------- */

    function renderButtons() {

        controls.replaceChildren();

        buttons.length = 0;

        currentSamples().forEach(([name], index) => {

            const button = document.createElement('button');

            button.type = 'button';

            button.className = 'btn';

            button.textContent = name;

            button.setAttribute(
                'aria-pressed',
                String(index === step)
            );

            button.classList.toggle(

                'active',

                index === step

            );

            button.addEventListener('click', () => {

                select(index);

            });

            controls.append(button);

            buttons.push(button);

        });

    }


    /* ==================================================
       06. CONTROLE AUTOMÁTICO
    ================================================== */

    function updateToggle() {

        toggle.textContent = playing

            ? t('pause')

            : t('play');

        toggle.setAttribute(
            'aria-pressed',
            String(playing)
        );

    }

    toggle.addEventListener('click', () => {

        playing = !playing;

        updateToggle();

        if (

            playing &&

            nextStep !== Infinity

        ) {

            nextStep = performance.now() + STEP_DELAY;

        }

    });


    /* ==================================================
       07. REPETIÇÃO AUTOMÁTICA
    ================================================== */

    setInterval(() => {

        const rect = terminal.getBoundingClientRect();

        const visible =

            rect.bottom > 0 &&

            rect.top < innerHeight;

        if (

            playing &&

            visible &&

            !document.hidden &&

            performance.now() >= nextStep

        ) {

            select(

                (step + 1) % currentSamples().length

            );

        }

    }, 100);


    /* ==================================================
       08. APRESENTAÇÃO INICIAL
    ================================================== */

    function showIntroduction() {

        clearTimeout(typingTimer);

        sequence++;

        terminal.replaceChildren();

        const command = document.createElement('span');

        command.className = 'accent';

        command.textContent =
            '❯ python barbearia_v1.py\n\n';

        const message = document.createElement('span');

        message.textContent = getLanguage() === 'en'

            ? 'Barbershop management system.\nSelect a feature below.\n\n'

            : 'Sistema de gerenciamento de barbearia.\nSelecione uma funcionalidade abaixo.\n\n';

        const cursor = document.createElement('span');

        cursor.className = 'typing-cursor';

        cursor.setAttribute('aria-hidden', 'true');

        terminal.append(command, message, cursor);

        nextStep = performance.now() + STEP_DELAY;

    }


    /* ==================================================
       09. ATUALIZAÇÃO DO IDIOMA
    ================================================== */

    window.addEventListener('rfdev:languagechange', () => {

        clearTimeout(typingTimer);

        sequence++;

        renderButtons();

        updateToggle();

        if (step >= 0) {

            select(step);

        } else {

            showIntroduction();

        }

    });


    /* ==================================================
       10. INICIALIZAÇÃO
    ================================================== */

    renderButtons();

    updateToggle();

    showIntroduction();

})();
