const statoRete = document.getElementById('stato-rete');
const btnAzione = document.getElementById('btn-azione');

function aggiornaStatoConnessione() {
    if (navigator.onLine) {
        statoRete.textContent = 'Connessione attiva (online)';
        statoRete.classList.remove('offline');
    } else {
        statoRete.textContent = 'Modalità offline (risorse servite dalla cache)';
        statoRete.classList.add('offline');
    }
}

btnAzione.addEventListener('click', () => {
    statoRete.textContent = 'Azione eseguita correttamente anche in PWA!';
});

window.addEventListener('online', aggiornaStatoConnessione);
window.addEventListener('offline', aggiornaStatoConnessione);
aggiornaStatoConnessione();

if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
        try {
            await navigator.serviceWorker.register('./sw.js', { scope: './' });
        } catch (errore) {
            console.error('Registrazione Service Worker fallita:', errore);
        }
    });
}