// Dados simulados baseados no histórico 2026
const bichosQuentes = [
    "Touro", "Leão", "Macaco", "Cachorro", "Cobra", 
    "Águia", "Galo", "Veado", "Porco", "Cavalo"
];

const dezenasHot = [
    {dezena: 42, bicho: "Cavalo"},
    {dezena: 81, bicho: "Touro"},
    {dezena: 63, bicho: "Leão"},
    {dezena: 17, bicho: "Cachorro"},
    {dezena: 33, bicho: "Cobra"},
    {dezena: 05, bicho: "Águia"},
    {dezena: 49, bicho: "Galo"},
    {dezena: 93, bicho: "Veado"}
];

function gerarPalpites() {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `
        <h2>🔥 Palpites para o Próximo Sorteio</h2>
        <p><strong>Bichos Mais Quentes (Frequência Alta):</strong></p>
        <div class="bichos-container"></div>
        
        <p style="margin-top: 25px;"><strong>Dezenas Recomendadas:</strong></p>
        <div id="dezenas"></div>
    `;

    // Bichos quentes
    const container = resultDiv.querySelector('.bichos-container');
    bichosQuentes.forEach(bicho => {
        const el = document.createElement('div');
        el.className = 'bicho';
        el.textContent = bicho;
        container.appendChild(el);
    });

    // Dezenas
    const dezenasDiv = document.getElementById('dezenas');
    dezenasHot.forEach(item => {
        const div = document.createElement('div');
        div.style.margin = '10px 0';
        div.style.fontSize = '1.2rem';
        div.innerHTML = `Dezena <strong>${item.dezena.toString().padStart(2, '0')}</strong> → <strong>${item.bicho}</strong>`;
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