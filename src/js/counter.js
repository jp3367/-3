/**
 * Contador en vivo del tiempo juntos
 */
export function initCounter() {
    const el = document.getElementById('counterValue');
    if (!el) return;

    const startDate = new Date(2026, 5, 8, 11, 20, 0);

    function update() {
        const now = new Date();
        const diff = now.getTime() - startDate.getTime();

        if (diff <= 0) {
            el.textContent = '0 dias, 0 horas';
            return;
        }

        const totalSegundos = Math.floor(diff / 1000);
        const totalMinutos = Math.floor(totalSegundos / 60);
        const totalHoras = Math.floor(totalMinutos / 60);

        const dias = Math.floor(totalHoras / 24);
        const horas = totalHoras % 24;

        el.textContent = `${dias} dias, ${horas} horas`;
    }

    update();
    setInterval(update, 60000);
}
