const btnTopo = document.getElementById("topo");
window.addEventListener("scroll", () => {
  btnTopo.style.display = window.scrollY > 300 ? "block" : "none";
});

btnTopo.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


const imagens = [
  { src: 'pmarvin1.jpeg', legenda: 'Atividades infantis' },
  { src: 'pmarvin2.jpeg', legenda: 'Integrantes Marvin' },
  { src: 'pmarvin13.jpeg', legenda: 'Grupo de Estudo Leonardo' },
  { src: 'pmarvin4.jpeg', legenda: 'Oficina de violino' },
  { src: 'pmarvin14.jpeg', legenda: 'Oficina de música' },
  { src: 'pmarvin6.jpeg', legenda: 'Apresentação Boi-Bumbá' },
  { src: 'pmarvin7.jpeg', legenda: 'Atividades infantis' },
  { src: 'pmarvin8.jpeg', legenda: 'Grupo de Estudo Leonardo' },
  { src: 'pmarvin9.jpeg', legenda: 'Rodas de conversa' },
  { src: 'pmarvin15.jpg', legenda: 'Rodas de conversa' },
  { src: 'pmarvin17.jpg', legenda: 'Rodas de conversa' }, 
  { src: 'pmarvin18.jpg', legenda: 'Rodas de conversa' },
  { src: 'pmarvin19.jpg', legenda: 'Rodas de conversa' },
  { src: 'pmarvin20.jpg', legenda: 'Rodas de conversa' },
  { src: 'pmarvin21.jpg', legenda: 'Rodas de conversa' },
  { src: 'pmarvin22.jpg', legenda: 'Rodas de conversa' },
];


const carrossel = document.getElementById('carrossel');
let indiceAtual = 0;

// Insere as imagens no carrossel
imagens.forEach(img => {
  const imageElement = document.createElement('img');
  imageElement.src = img.src;
  imageElement.alt = img.legenda;
  carrossel.appendChild(imageElement);
});

const totalImagens = imagens.length;

const btnPrev = document.getElementById('prev');
const btnNext = document.getElementById('next');

function atualizarCarrossel() {
  const deslocamento = -indiceAtual * 641; // largura da imagem
  carrossel.style.transform = `translateX(${deslocamento}px)`;
}

btnPrev.addEventListener('click', () => {
  indiceAtual = (indiceAtual - 1 + totalImagens) % totalImagens;
  atualizarCarrossel();
});

btnNext.addEventListener('click', () => {
  indiceAtual = (indiceAtual + 1) % totalImagens;
  atualizarCarrossel();
});

const btnVoltar = document.getElementById('btnVoltar');

btnVoltar.addEventListener('click', () => {
  indiceAtual = 0;
  atualizarCarrossel();
});

let touchStartX = 0;
let touchEndX = 0;

carrossel.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

carrossel.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleGesture();
});

function handleGesture() {
  const swipeDistance = touchEndX - touchStartX;
  const minSwipeDistance = 50; // ajustar conforme preferir

  if (swipeDistance > minSwipeDistance) {
    // Swipe para direita - voltar
    indiceAtual = (indiceAtual - 1 + totalImagens) % totalImagens;
    atualizarCarrossel();
  } else if (swipeDistance < -minSwipeDistance) {
    // Swipe para esquerda - avançar
    indiceAtual = (indiceAtual + 1) % totalImagens;
    atualizarCarrossel();
  }
}

// Inicializa
atualizarCarrossel();

function criarFormularioContato() {
  const section = document.createElement('section');
  section.id = 'contato';

  const titulo = document.createElement('h2');
  titulo.innerText = 'Entre em contato conosco.';

  const form = document.createElement('form');
  form.action = 'https://formsubmit.co/marvinprojetomarvin@gmail.com'; // Substitua pelo seu e-mail real
  form.method = 'POST';

  // Nome
  const labelNome = document.createElement('label');
  labelNome.setAttribute('for', 'nome');
  labelNome.innerText = 'Nome:';

  const inputNome = document.createElement('input');
  inputNome.type = 'text';
  inputNome.name = 'nome';
  inputNome.id = 'nome';
  inputNome.required = true;

  // Mensagem
  const labelMsg = document.createElement('label');
  labelMsg.setAttribute('for', 'mensagem');
  labelMsg.innerText = 'Mensagem:';

  const textarea = document.createElement('textarea');
  textarea.name = 'mensagem';
  textarea.id = 'mensagem';
  textarea.required = true;

  // Botão
  const botao = document.createElement('input');
  botao.type = 'submit';
  botao.value = 'Enviar';

  // Montar tudo
  form.appendChild(labelNome);
  form.appendChild(inputNome);
  form.appendChild(labelMsg);
  form.appendChild(textarea);
  form.appendChild(botao);

  section.appendChild(titulo);
  section.appendChild(form);

  document.querySelector('main').appendChild(section);
}

criarFormularioContato(); // Chama a função para inserir o formulário na página

