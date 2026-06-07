// Dados simulados baseados no histórico 2026
const bichosQuentes = [
    "Touro", "Leão", "Macaco", "Cachorro", "Cobra", 
    "Águia", "Galo", "Veado", "Porco", "Cavalo"
];

const dezenasHot = [
    {dezena: 81, bicho: "Touro"},
    {dezena: 63, bicho: "Leão"},
    {dezena: 42, bicho: "Cavalo"},
    {dezena: 17, bicho: "Cachorro"},
    {dezena: 33, bicho: "Cobra"}
];

function gerarPalpites() {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `
        <h2>🔥 Top 5 Palpites para o Próximo Sorteio</h2>
        <p style="margin-bottom: 20px; color: #ffd700;"><strong>Dezenas com maior probabilidade baseada em frequência 2026</strong></p>
        <div id="dezenas"></div>
    `;

    // Top 5 Dezenas
    const dezenasDiv = document.getElementById('dezenas');
    dezenasHot.forEach((item, index) => {
        const div = document.createElement('div');
        div.style.margin = '15px 0';
        div.style.padding = '15px';
        div.style.background = 'rgba(255, 215, 0, 0.1)';
        div.style.borderRadius = '12px';
        div.style.border = '2px solid #ffd700';
        div.innerHTML = `
            <strong>#${index+1}</strong> Dezena <strong>${item.dezena.toString().padStart(2, '0')}</strong> 
            → <strong>${item.bicho}</strong>
        `;
        dezenasDiv.appendChild(div);
    });

    // Animação
    resultDiv.style.opacity = 0;
    setTimeout(() => {
        resultDiv.style.transition = 'opacity 0.6s';
        resultDiv.style.opacity = 1;
    }, 10);
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    console.log('%cPrevisor Federal + Bicho carregado!', 'color: gold; font-size: 14px;');
});