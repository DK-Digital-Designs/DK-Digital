import './styles/main.css';
import { initForms } from './scripts/forms';

const processData = [
    {
        phase: 'Step one',
        title: 'We sit down and talk it through',
        desc: "You tell us what your business does and what's not working. We ask a lot of questions, then come back with what we'd build, what it costs, and how long it takes — before anyone commits to anything.",
        items: ['What you actually need', "What it'll cost", "When you'll have it"],
    },
    {
        phase: 'Step two',
        title: 'We show you what it will look like',
        desc: "We put together the layout and the look before we write the real code, so you can say 'not that, this' while changing it is still cheap and easy.",
        items: ['How the pages fit together', 'The look and feel', 'Your feedback, then changes'],
    },
    {
        phase: 'Step three',
        title: 'We build it properly',
        desc: "This is the part we're good at. It gets built to work on phones, to load fast, and to be readable by the next person who touches it. We check in as we go so there are no surprises at the end.",
        items: ['Works on every phone', 'Forms that reach your inbox', 'Fast, not bloated'],
    },
    {
        phase: 'Step four',
        title: 'We put it live and make sure it works',
        desc: 'We get it onto your domain, click every link, send a test through every form, and check it on real phones before we tell you it is done.',
        items: ['Live on your domain', 'Everything tested', 'You can see your visitors'],
    },
    {
        phase: 'Step five',
        title: 'It belongs to you',
        desc: "You get the code, the logins, and notes written in plain English. Nothing is locked to us — if you ever want someone else to take over, they can. We're still around if you need us.",
        items: ['The code is yours', 'Plain-English notes', "We're here if you need us"],
    },
];

function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const nav = document.getElementById('primaryNav');
    if (!toggle || !nav) return;

    const close = () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
    };

    toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));

    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') close();
    });
}

function initProcessPanel() {
    const steps = Array.from(document.querySelectorAll('[data-step]'));
    const panel = document.getElementById('processPanel');
    const phase = document.getElementById('processPhase');
    const title = document.getElementById('processTitle');
    const desc = document.getElementById('processDesc');
    const list = document.getElementById('processList');
    if (!steps.length || !panel || !phase || !title || !desc || !list) return;

    const setStep = (index) => {
        const data = processData[index];
        if (!data) return;

        steps.forEach((step, stepIndex) => {
            const active = stepIndex === index;
            step.classList.toggle('active', active);
            step.setAttribute('aria-selected', String(active));
        });

        panel.style.opacity = '0';
        panel.style.transform = 'translateY(10px)';

        window.setTimeout(() => {
            phase.textContent = data.phase;
            title.textContent = data.title;
            desc.textContent = data.desc;
            list.replaceChildren(
                ...data.items.map((item) => {
                    const element = document.createElement('span');
                    element.className = 'panel-item';
                    element.textContent = item;
                    return element;
                }),
            );
            panel.style.opacity = '1';
            panel.style.transform = 'none';
        }, 160);
    };

    steps.forEach((step) => {
        step.addEventListener('click', () => setStep(Number(step.dataset.step)));
    });
}

function initScrollReveal() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -60px 0px' },
    );

    targets.forEach((target) => observer.observe(target));
}

function initFooterYear() {
    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
}

document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initProcessPanel();
    initScrollReveal();
    initFooterYear();
    initForms();
});
