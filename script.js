/* =========================================
   1. ROLAGEM SUAVE DOS LINKS (Âncoras)
   ========================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        // Pega o destino do link clicado e faz a rolagem suave
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

/* =========================================
   2. ANIMAÇÃO DE ELEMENTOS AO ROLAR (Scroll Reveal)
   ========================================= */
// Seleciona todos os elementos no HTML que têm a classe 'hidden'
const hiddenElements = document.querySelectorAll('.hidden');

// Cria o observador que verifica se o elemento apareceu na tela
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // Se o elemento estiver visível na tela
        if (entry.isIntersecting) {
            entry.target.classList.add('show'); // Adiciona a classe que revela o elemento
        }
    });
}, {
    threshold: 0.1 // A animação dispara quando 10% do elemento aparece na tela
});

// Diz ao observador para ficar vigiando todos os elementos selecionados
hiddenElements.forEach((el) => observer.observe(el));
