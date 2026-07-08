const phrases = [
    'Automating build and release pipelines.',
    'Optimizing infrastructure with IaC.',
    'Securing cloud-native applications.',
    'Delivering high-quality DevOps results.'
];

const typedText = document.getElementById('typed-text');
let phraseIndex = 0;
let charIndex = 0;

function typePhrase() {
    const currentPhrase = phrases[phraseIndex];
    if (charIndex < currentPhrase.length) {
        typedText.textContent += currentPhrase.charAt(charIndex);
        charIndex += 1;
        setTimeout(typePhrase, 75);
    } else {
        setTimeout(erasePhrase, 1800);
    }
}

function erasePhrase() {
    const currentPhrase = phrases[phraseIndex];
    if (charIndex > 0) {
        typedText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex -= 1;
        setTimeout(erasePhrase, 45);
    } else {
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typePhrase, 300);
    }
}

function openIntro() {
    const modal = document.getElementById('introModal');
    modal.classList.add('active');
    setModalContent('intro');
}

function closeIntro() {
    const modal = document.getElementById('introModal');
    modal.classList.remove('active');
}

function setModalContent(type) {
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = '';

    const details = {
        projects: {
            title: 'Cloud Delivery Track Record',
            description: 'Over the last 18 months I have built and launched 24 cloud automation projects for real applications, including Kubernetes deploys, Azure infrastructure provisioning, and production-ready release mechanics.',
            stats: [
                { label: 'Projects shipped', value: '24' },
                { label: 'Average sprint delivery', value: '6 days' },
                { label: 'Documentation repos', value: '18' }
            ],
            chart: { values: [68, 76, 85, 93, 100], maxLabel: 'Delivery quality' }
        },
        pipelines: {
            title: 'CI/CD Pipeline Health',
            description: 'I design and maintain 12 GitHub Actions pipelines that span build, test, security scanning, and deployment a across containerized services and infrastructure code.',
            stats: [
                { label: 'Active pipelines', value: '12' },
                { label: 'Average build time', value: '10m' },
                { label: 'Successful releases', value: '99.2%' }
            ],
            chart: { values: [55, 62, 79, 88, 96], maxLabel: 'Pipeline maturity' }
        },
        uptime: {
            title: 'Service Reliability Focus',
            description: 'This is about the production environment I support: 99.9% availability, regular incident analysis, and a monitoring stack tuned for fast recovery and alert precision.',
            stats: [
                { label: 'Availability target', value: '99.9%' },
                { label: 'Incidents this quarter', value: '3' },
                { label: 'Mean time to recover', value: '14m' }
            ],
            chart: { values: [78, 86, 92, 97, 100], maxLabel: 'Resilience' }
        },
        intro: {
            title: 'Personal Engineering Highlights',
            description: 'These metrics reflect a real DevOps journey: automating cloud releases, making deployment pipelines visible, and creating a polished portfolio experience that feels built, not templated.',
            stats: [
                { label: 'Years in DevOps', value: '3+' },
                { label: 'Tools I use', value: 'Azure, GitHub, Docker' },
                { label: 'Primary focus', value: 'Automation & reliability' }
            ],
            chart: { values: [40, 60, 75, 88, 100], maxLabel: 'Impact' }
        }
    };

    const detail = details[type] || details.intro;
    modalTitle.textContent = detail.title;
    modalBody.appendChild(createParagraph(detail.description));
    modalBody.appendChild(createDetailGrid(detail.stats));
    modalBody.appendChild(createChartCard(detail.chart));
    animateChartFills();
}

function createParagraph(text) {
    const p = document.createElement('p');
    p.textContent = text;
    return p;
}

function createDetailGrid(stats) {
    const container = document.createElement('div');
    container.className = 'detail-row';
    stats.forEach(stat => {
        const item = document.createElement('div');
        item.innerHTML = `<div class="detail-label">${stat.label}</div><div class="detail-value">${stat.value}</div>`;
        container.appendChild(item);
    });
    return container;
}

function createChartCard(chart) {
    const card = document.createElement('div');
    card.className = 'chart-card';
    card.innerHTML = `
        <h3>${chart.maxLabel} progress</h3>
        <div class="chart-bar"><div class="chart-fill" style="width: 0" data-fill="${chart.values[chart.values.length - 1]}%"></div></div>
        <div class="chart-values"><span>Start</span><span>Goal</span></div>
    `;
    return card;
}

function animateChartFills() {
    document.querySelectorAll('.chart-fill').forEach(el => {
        const width = el.dataset.fill || '0%';
        requestAnimationFrame(() => {
            el.style.width = width;
        });
    });
}

function toggleTheme() {
    const root = document.documentElement;
    const isLight = root.classList.toggle('light-mode');
    localStorage.setItem('preferred-theme', isLight ? 'light' : 'dark');
}

function loadTheme() {
    const preferredTheme = localStorage.getItem('preferred-theme');
    if (preferredTheme === 'light') {
        document.documentElement.classList.add('light-mode');
    }
}

function animateSkillBars() {
    document.querySelectorAll('.skill-bar span').forEach(el => {
        const width = el.dataset.width || '0%';
        requestAnimationFrame(() => {
            el.style.width = width;
        });
    });
}

function updateYear() {
    document.getElementById('current-year').textContent = new Date().getFullYear();
}

function animateCounters() {
    const targets = [
        { id: 'projects-count', value: 24 },
        { id: 'pipelines-count', value: 12 }
    ];

    targets.forEach(({ id, value }) => {
        const element = document.getElementById(id);
        let counter = 0;
        const step = Math.max(1, Math.floor(value / 40));
        const interval = setInterval(() => {
            counter += step;
            element.textContent = counter >= value ? value : counter;
            if (counter >= value) {
                clearInterval(interval);
            }
        }, 35);
    });
}

function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });
    reveals.forEach(el => observer.observe(el));
}

function initPage() {
    updateYear();
    loadTheme();
    revealOnScroll();
    typePhrase();
    animateCounters();
    animateSkillBars();
    bindStatActions();
}

function bindStatActions() {
    document.querySelectorAll('.stat-action').forEach(button => {
        button.addEventListener('click', () => {
            const statType = button.dataset.stat;
            setModalContent(statType);
            openIntro();
        });
    });
}

window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeIntro();
    }
});

window.addEventListener('DOMContentLoaded', initPage);
