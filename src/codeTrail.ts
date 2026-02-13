
export function initCodeTrails() {
    const keywords = [
        'const', 'let', 'var', 'async', 'await', 'function', 'class',
        'return', 'if', 'else', 'import', 'export', 'try', 'catch',
        'interface', 'type', 'boolean', 'string', 'number', '=>',
        '{}', '[]', '()', '!', '?', ':', ';', 'null', 'undefined',
        'true', 'false', 'void', 'public', 'private', 'static'
    ];

    let lastX = 0;
    let lastY = 0;
    let lastTime = 0;
    const throttleMs = 15;
    const minDistance = 5;

    // Add event listener directly to document
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        const distance = Math.hypot(e.clientX - lastX, e.clientY - lastY);

        if (now - lastTime > throttleMs && distance > minDistance) {
            createKeyword(e.clientX, e.clientY);
            lastX = e.clientX;
            lastY = e.clientY;
            lastTime = now;
        }
    });

    function createKeyword(x: number, y: number) {
        const el = document.createElement('div');
        const keyword = keywords[Math.floor(Math.random() * keywords.length)];

        el.className = 'code-trail-keyword';
        el.textContent = keyword;

        const offsetX = (Math.random() - 0.5) * 40;
        const offsetY = (Math.random() - 0.5) * 40;

        el.style.left = `${x + offsetX}px`;
        el.style.top = `${y + offsetY}px`;
        el.style.position = 'fixed';
        el.style.pointerEvents = 'none';
        el.style.fontFamily = 'monospace';
        el.style.fontWeight = 'bold';
        el.style.zIndex = '9999';
        el.style.fontSize = `${Math.floor(Math.random() * 6) + 12}px`;
        el.style.transform = `rotate(${Math.random() * 20 - 10}deg)`;
        el.style.transition = 'all 1s ease-out';
        el.style.opacity = '0.7';

        // Random syntax colors
        const colors = [
            '#c084fc', // Purple
            '#818cf8', // Indigo
            '#34d399', // Green
            '#f472b6', // Pink
            '#60a5fa'  // Blue
        ];
        el.style.color = colors[Math.floor(Math.random() * colors.length)];

        document.body.appendChild(el);

        // Trigger animation
        requestAnimationFrame(() => {
            el.style.opacity = '0';
            el.style.transform = `translateY(${Math.random() * 50 + 20}px) scale(0.5) rotate(${Math.random() * 60 - 30}deg)`;
        });

        setTimeout(() => {
            if (document.body.contains(el)) {
                document.body.removeChild(el);
            }
        }, 1000);
    }
}
