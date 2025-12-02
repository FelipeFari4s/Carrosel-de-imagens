const slides = document.getElementById('slides');
const imagens = document.querySelectorAll('.slides img');
const btnEsq = document.getElementById('esq');
const btnDir = document.getElementById('dir');

let index = 0;

function showImagem(){
    slides.style.transform = `translateX(${-index * 100}%)`;
}

btnDir.addEventListener('click', () => {
  index = (index + 1) % imagens.length;
  showImagem();
});

btnEsq.addEventListener('click', () => {
  index = (index - 1 + imagens.length) % imagens.length;
  showImagem();
});