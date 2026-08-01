/**
 * Petalas flotantes en el hero
 */
export function createPetals() {
    const container = document.getElementById('petals');
    if (!container) return;

    const petalCount = 15;

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');

        const size = Math.random() * 8 + 8;
        const left = Math.random() * 100;
        const duration = Math.random() * 10 + 12;
        const delay = Math.random() * 15;
        const hue = Math.random() > 0.5 ? '348' : '20';
        const sat = Math.random() * 20 + 70;
        const light = Math.random() * 10 + 85;

        petal.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            background: hsl(${hue}, ${sat}%, ${light}%);
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
        `;

        container.appendChild(petal);
    }
}

export function initClosingParticles() {
    const closing = document.getElementById('closing');
    if (!closing) return;

    const container = document.createElement('div');
    container.className = 'closing-particles';
    closing.prepend(container);

    const colors = [
        '#d4a574', '#e8a0b4', '#f5c8d0', '#fae1c4', '#ffe8d6',
        '#c9a88c', '#f0b8c8', '#eac4b0', '#f5d4c0', '#dbb8a4'
    ];

    for (let i = 0; i < 25; i++) {
        const p = document.createElement('div');
        p.classList.add('c-particle');

        const size = Math.random() * 8 + 6;
        const left = Math.random() * 100;
        const duration = Math.random() * 10 + 12;
        const delay = Math.random() * 15;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const shapes = ['50%', '2px', '40% 60%'];
        const br = shapes[Math.floor(Math.random() * shapes.length)];

        p.style.cssText = `
            width: ${size}px;
            height: ${size * (Math.random() * 0.6 + 0.6)}px;
            left: ${left}%;
            background: ${color};
            border-radius: ${br};
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
            box-shadow: 0 0 6px ${color}88;
        `;

        container.appendChild(p);
    }
}

export function initCats() {
    const sections = document.querySelectorAll('.cat-container');
    sections.forEach((section) => {
        const count = parseInt(section.dataset.catCount) || 2;
        const avoidCenter = section.dataset.avoidCenter !== 'false';

        for (let i = 0; i < count; i++) {
            const wrapper = document.createElement('div');
            wrapper.className = 'float-cat';

            const size = Math.random() * 20 + 30;
            const delay = Math.random() * 6;
            const duration = Math.random() * 5 + 5;
            const mirror = Math.random() > 0.5;

            let left, top;
            const edge = section.dataset.edge || 'normal';
            if (edge === 'tight') {
                const corner = i % 4;
                switch (corner) {
                    case 0: left = 2 + Math.random() * 14;  top = 2 + Math.random() * 14;  break;
                    case 1: left = 84 + Math.random() * 14; top = 2 + Math.random() * 14;  break;
                    case 2: left = 2 + Math.random() * 14;  top = 84 + Math.random() * 14; break;
                    case 3: left = 84 + Math.random() * 14; top = 84 + Math.random() * 14; break;
                }
            } else if (avoidCenter) {
                const side = i % 4;
                switch (side) {
                    case 0: left = 2 + Math.random() * 18;  top = 5 + Math.random() * 50; break;
                    case 1: left = 80 + Math.random() * 18; top = 5 + Math.random() * 50; break;
                    case 2: left = 5 + Math.random() * 20;  top = 60 + Math.random() * 30; break;
                    case 3: left = 75 + Math.random() * 20; top = 60 + Math.random() * 30; break;
                }
            } else {
                left = Math.random() * 80 + 10;
                top = Math.random() * 80 + 10;
            }

            const cat = document.createElement('div');
            cat.className = 'float-cat-inner';
            if (mirror) cat.style.transform = 'scaleX(-1)';

            cat.innerHTML = `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 18L9 6L20 14"/>
                <path d="M34 18L39 6L28 14"/>
                <ellipse cx="24" cy="24" rx="13" ry="11"/>
                <circle cx="19" cy="22" r="2" fill="currentColor" stroke="none"/>
                <circle cx="29" cy="22" r="2" fill="currentColor" stroke="none"/>
                <path d="M20 30Q24 34 28 30"/>
                <path d="M24 35Q28 42 33 39" stroke-width="1.3" opacity="0.6"/>
            </svg>`;

            wrapper.appendChild(cat);

            wrapper.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${left}%;
                top: ${top}%;
                animation-delay: ${delay}s;
                animation-duration: ${duration}s;
            `;

            section.appendChild(wrapper);
        }
    });
}
