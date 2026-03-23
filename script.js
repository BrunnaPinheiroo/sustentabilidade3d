// Selecionamos o botão e o corpo (body) do site
const btn = document.getElementById('transform-btn');
const body = document.body;

// Adicionamos um evento de clique
btn.addEventListener('click', () => {
    
    // Verifica se o site está com o tema terra
    if (body.classList.contains('theme-earth')) {
        // Muda para o tema verde
        body.classList.remove('theme-earth');
        body.classList.add('theme-green');
        
        // Muda o texto do botão e mostra um alerta legal
        btn.innerText = "Mundo Transformado! 🌳";
        alert("Parabéns! Você iniciou a transformação sustentável.");
    } else {
        // Volta para o marrom (para poder testar de novo)
        body.classList.remove('theme-green');
        body.classList.add('theme-earth');
        btn.innerText = "Transformar Mundo 🌿";
    }
});