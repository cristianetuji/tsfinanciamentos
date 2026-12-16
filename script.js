
// ==================================================
// 1. ELEMENTOS GERAIS (NAVBAR, MENU E VOLTAR AO TOPO)
// ==================================================
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const homeSection = document.getElementById('home');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY;
  const heroHeight = homeSection ? homeSection.offsetHeight : 600;

  if (navbar) {
    if (scrollPos > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  if (scrollTopBtn) {
    if (scrollPos > heroHeight * 0.8) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }
});

const hamburgerBtn = document.getElementById('hamburgerBtn');
if (hamburgerBtn && navLinks) {
  hamburgerBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Ajuste dinâmico do espaço ao redor do logo central
function ajustarEspacoLogo() {
  const leftItems = document.querySelectorAll('.nav-links li.nav-left');
  const rightItems = document.querySelectorAll('.nav-links li.nav-right');
  const logoBadge = document.querySelector('.logo-badge');

  document.querySelectorAll('.nav-links li').forEach((li) => {
    li.style.paddingRight = '';
    li.style.paddingLeft = '';
  });

  if (window.innerWidth > 768 && logoBadge) {
    const badgeWidth = logoBadge.offsetWidth;
    const espacamento = (badgeWidth / 2) + 20;

    const lastLeft = leftItems.length > 0 ? leftItems.item(leftItems.length - 1) : null;
    const firstRight = rightItems.length > 0 ? rightItems.item(0) : null;

    if (lastLeft) lastLeft.style.paddingRight = `${espacamento}px`;
    if (firstRight) firstRight.style.paddingLeft = `${espacamento}px`;
  }
}

window.addEventListener('load', ajustarEspacoLogo);
window.addEventListener('resize', ajustarEspacoLogo);

// Menu mobile
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      navLinks.classList.toggle('active');
    }
  });
}

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    if (navLinks) navLinks.classList.remove('active');
  });
});

// ==================================================
// 2. CARROSSEL HERO (SWIPER)
// ==================================================
if (typeof Swiper !== 'undefined') {
  new Swiper('.heroSwiper', {
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    effect: 'slide',
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
}

// ==================================================
// 3. MODAL DE SIMULAÇÃO & CAMPOS CONDICIONAIS
// ==================================================
const modalSimulacao = document.getElementById('modalSimulacao');
const simCategoria = document.getElementById('simCategoria');
const grupoVeiculo = document.getElementById('grupoVeiculo');
const grupoImplemento = document.getElementById('grupoImplemento');
const grupoImovel = document.getElementById('grupoImovel');

const simModelo = document.getElementById('simModelo');
const simAno = document.getElementById('simAno');
const simPlaca = document.getElementById('simPlaca');
const simIptu = document.getElementById('simIptu');
const iptuNomeArquivo = document.getElementById('iptuNomeArquivo');

const simCpf = document.getElementById('simCpf');
const cpfErro = document.getElementById('cpfErro');
const simCelular = document.getElementById('simCelular');
const simValorBem = document.getElementById('simValorBem');
const simEntrada = document.getElementById('simEntrada');
const simFinanciado = document.getElementById('simFinanciado');
const leadForm = document.getElementById('leadSimulacaoForm');

function atualizarCamposCategoria() {
  if (!simCategoria) return;

  const cat = simCategoria.value;
  const ehImovel = (cat === 'Imóveis');
  const ehImplemento = (cat === 'Implementos Rodoviários');

  if (grupoVeiculo) grupoVeiculo.style.display = ehImovel ? 'none' : 'grid';
  if (simModelo) simModelo.required = !ehImovel;
  if (simAno) simAno.required = !ehImovel;

  if (grupoImplemento) grupoImplemento.style.display = ehImplemento ? 'block' : 'none';
  if (simPlaca) simPlaca.required = ehImplemento;

  if (grupoImovel) grupoImovel.style.display = ehImovel ? 'block' : 'none';
  if (simIptu) simIptu.required = ehImovel;
}

function abrirModalSimulacao(categoria) {
  if (!modalSimulacao || !simCategoria) return;

  if (categoria) {
    const existe = Array.from(simCategoria.options).some((opt) => opt.value === categoria);
    simCategoria.value = existe ? categoria : 'Geral';
  }
  atualizarCamposCategoria();
  modalSimulacao.classList.add('active');
  modalSimulacao.setAttribute('aria-hidden', 'false');
}

function fecharModalSimulacao() {
  if (!modalSimulacao) return;
  modalSimulacao.classList.remove('active');
  modalSimulacao.setAttribute('aria-hidden', 'true');
}

if (modalSimulacao) {
  modalSimulacao.addEventListener('click', (e) => {
    if (e.target === modalSimulacao) {
      fecharModalSimulacao();
    }
  });
}

if (simCategoria) {
  simCategoria.addEventListener('change', atualizarCamposCategoria);
}

if (simIptu && iptuNomeArquivo) {
  simIptu.addEventListener('change', () => {
    const arquivo = simIptu.files.item(0);
    if (arquivo) {
      iptuNomeArquivo.textContent = `Arquivo selecionado: ${arquivo.name} (anexe esta foto no WhatsApp após enviar).`;
      iptuNomeArquivo.style.color = '#065f46';
    } else {
      iptuNomeArquivo.textContent = 'Nenhum arquivo selecionado.';
      iptuNomeArquivo.style.color = '#64748b';
    }
  });
}

// ==================================================
// 4. CÁLCULO AUTOMÁTICO DO VALOR A FINANCIAR
// ==================================================
function atualizarValorFinanciado() {
  if (!simValorBem || !simEntrada || !simFinanciado) return;

  const bem = parseFloat(simValorBem.value) || 0;
  const entrada = parseFloat(simEntrada.value) || 0;
  const financiado = Math.max(0, bem - entrada);

  simFinanciado.value = financiado.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

if (simValorBem && simEntrada) {
  simValorBem.addEventListener('input', atualizarValorFinanciado);
  simEntrada.addEventListener('input', atualizarValorFinanciado);
}

// ==================================================
// 5. MÁSCARAS E VALIDAÇÃO MATEMÁTICA DE CPF
// ==================================================
function validarCPF(cpf) {
  const limpo = cpf.replace(/\D/g, '');

  if (limpo.length !== 11 || /^(\d)\1{10}$/.test(limpo)) {
    return false;
  }

  let soma = 0;
  for (let i = 0; i < 9; i += 1) {
    soma += parseInt(limpo.charAt(i), 10) * (10 - i);
  }
  let resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(limpo.charAt(9), 10)) return false;

  soma = 0;
  for (let i = 0; i < 10; i += 1) {
    soma += parseInt(limpo.charAt(i), 10) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;

  return resto === parseInt(limpo.charAt(10), 10);
}

if (simCpf) {
  simCpf.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    e.target.value = v;

    if (cpfErro) cpfErro.style.display = 'none';
    simCpf.classList.remove('input-error');
  });

  simCpf.addEventListener('blur', () => {
    if (simCpf.value.trim() !== '' && !validarCPF(simCpf.value)) {
      if (cpfErro) cpfErro.style.display = 'block';
      simCpf.classList.add('input-error');
    }
  });
}

if (simCelular) {
  simCelular.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    v = v.replace(/^(\d{2})(\d)/g, '($1) $2');
    v = v.replace(/(\d{5})(\d{4})$/, '$1-$2');
    e.target.value = v;
  });
}

const simNascimento = document.getElementById('simNascimento'); 
if (simNascimento) { 
  simNascimento.addEventListener('input', (e) =&gt; { 
    let v = e.target.value.replace(/\\D/g, '').slice(0, 8); 
    v = v.replace(/(\\d{2})(\\d)/, '$1/$2'); 
    v = v.replace(/(\\d{2})\\/(\\d{2})(\\d)/, '$1/$2/$3'); 
    e.target.value = v; 
  }); 
}

// ==================================================
// 6. ENVIO DO FORMULÁRIO PARA O WHATSAPP DA TS
// ==================================================
if (leadForm) {
  leadForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (simCpf && !validarCPF(simCpf.value)) {
      if (cpfErro) cpfErro.style.display = 'block';
      simCpf.classList.add('input-error');
      simCpf.focus();
      return;
    }

    const bem = parseFloat(simValorBem.value) || 0;
    const entrada = parseFloat(simEntrada.value) || 0;
    if (entrada >= bem) {
      alert('O valor da entrada precisa ser menor que o valor do bem.');
      return;
    }

    const cat = simCategoria.value;
    const renda = parseFloat(document.getElementById('simRenda').value) || 0;

    const linhas = [
      '*Nova Solicitação de Simulação - TS Financiamentos*',
      `• *Categoria:* ${cat}`,
      `• *Nome:* ${document.getElementById('simNome').value.trim()}`,
      `• *CPF:* ${simCpf.value.trim()}`,
      `• *Data de Nascimento:* ${document.getElementById('simNascimento').value}`,
      `• *Celular:* ${simCelular.value.trim()}`,
      `• *E-mail:* ${document.getElementById('simEmail').value.trim()}`,
      `• *Renda Mensal:* ${renda.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`,
    ];

    if (cat !== 'Imóveis') {
      linhas.push(`• *Modelo:* ${simModelo.value.trim()}`);
      linhas.push(`• *Ano:* ${simAno.value.trim()}`);
    }

    if (cat === 'Implementos Rodoviários') {
      linhas.push(`• *Placa do Caminhão:* ${simPlaca.value.trim().toUpperCase()}`);
    }

    const arquivoIptu = simIptu ? simIptu.files.item(0) : null;
    if (cat === 'Imóveis' && arquivoIptu) {
      linhas.push(`• *Capa do IPTU:* ${arquivoIptu.name} (enviando imagem em seguida)`);
    }

    linhas.push(`• *Valor do Bem:* ${bem.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`);
    linhas.push(`• *Entrada:* ${entrada.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`);
    linhas.push(`• *Valor a Financiar:* ${simFinanciado.value}`);

    const feedback = document.getElementById('formFeedback');
    if (feedback) feedback.style.display = 'block';

    const numeroWhats = '551144552973';
    const urlWhats = `https://wa.me/${numeroWhats}?text=${encodeURIComponent(linhas.join('\n'))}`;
    window.open(urlWhats, '_blank');
  });
}
