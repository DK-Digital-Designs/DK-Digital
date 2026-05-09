import './styles/main.css';
import { initForms } from './scripts/forms';

const processData = [
    {
        phase: '[ PHASE_01_SCOPE ]',
        title: 'Scope and blueprint',
        desc: 'We define goals, pages, features, timeline, and handover expectations before production work starts.',
        items: ['Goals and audience', 'Feature and page map', 'Estimate and milestones'],
    },
    {
        phase: '[ PHASE_02_DESIGN ]',
        title: 'Interface and content system',
        desc: 'We map the page flow, visual language, content hierarchy, and interaction patterns before committing production code.',
        items: ['Information architecture', 'Responsive layout direction', 'Component system'],
    },
    {
        phase: '[ PHASE_03_BUILD ]',
        title: 'Production implementation',
        desc: 'The site or system is built with responsive structure, accessibility basics, performance discipline, and clean handover in mind.',
        items: ['Responsive implementation', 'Forms and integrations', 'Performance pass'],
    },
    {
        phase: '[ PHASE_04_LAUNCH ]',
        title: 'Deploy and verify',
        desc: 'We connect deployment, test forms and links, check key mobile views, and make sure the site is ready for real traffic.',
        items: ['Deployment setup', 'Analytics baseline', 'Launch checks'],
    },
    {
        phase: '[ PHASE_05_HANDOVER ]',
        title: 'Ownership and next steps',
        desc: 'You receive the relevant access, code, deployment notes, and clear guidance for future updates or ongoing care.',
        items: ['Code and asset ownership', 'Documentation notes', 'Optional support path'],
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
