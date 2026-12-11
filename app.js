const btnSaluto = document.getElementById('btn-saluto');
const messaggio = document.getElementById('messaggio');

btnSaluto.addEventListener('click', () => {
    messaggio.textContent = 'Aggiornamento eseguito nel browser via JavaScript!';
});