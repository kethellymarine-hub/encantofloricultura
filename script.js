// ============================================
// script.js — Encanto Floricultura
// ============================================

// Mapa local de imagens — igual ao catálogo
const IMGS = {
  'Rosas Vermelhas':       'rosas-vermelhas.jpg',
  'Rosas Cor de Rosa':     'rosas-rosa.jpg',
  'Rosas Brancas':         'rosas-brancas.jpg',
  'Mini Rosas':            'mini-rosas.jpg',
  'Buquê de Rosas Mistas': 'rosas-mistas.jpg',
  'Lírios Brancos':        'lirios.jpg',
  'Tulipas Coloridas':     'tulipas.jpg',
  'Lavanda':               'lavanda.jpg',
  'Cravos Coloridos':      'cravos.jpg',
  'Margaridas':            'margaridas.jpg',
  'Girassóis':             'girassois.jpg',
  'Buquê Campestre':       'campestre.jpg',
  'Helicônias':            'heliconia.jpg',
  'Antúrios Vermelhos':    'anthurio.jpg',
  'Flores do Campo':       'campo.jpg',
  'Peônias Rosas':         'peonias.jpg',
  'Orquídeas':             'orquideas.jpg',
  'Arranjo Nupcial':       'nupcial.jpg',
  'Buquê Premium':         'premium.jpg',
  'Cesta de Flores Luxo':  'cesta.jpg',
};

// ── COMPRAR (vai para produto.html com o produto escolhido) ──
function comprar(produto) {
  localStorage.setItem('produtoEscolhido', produto);
  window.location.href = 'produto.html';
}

// ── FINALIZAR COMPRA DO CARRINHO ──
function finalizarCompra() {
  const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
  if (carrinho.length === 0) { alert('Seu carrinho está vazio!'); return; }
  if (typeof exigirLogin === 'function' && !exigirLogin('index.html')) return;
  // Marca que veio do carrinho — produto.html vai mostrar todos os itens
  localStorage.setItem('finalizarCarrinho', 'true');
  window.location.href = 'produto.html';
}

// ── CARRINHO LATERAL ──
function abrirCarrinho() {
  const carrinhoBox = document.getElementById('carrinho');
  if (!carrinhoBox) return;
  carrinhoBox.classList.toggle('ativo');
}

// Fecha carrinho ao clicar fora
document.addEventListener('click', e => {
  const carrinhoBox = document.getElementById('carrinho');
  const btn = document.querySelector('.carrinho-btn');
  if (!carrinhoBox) return;
  if (!carrinhoBox.contains(e.target) && !btn?.contains(e.target)) {
    carrinhoBox.classList.remove('ativo');
  }
});

// ── ANIMAÇÃO DO CARRINHO ──
function animarCarrinho(event, nome, preco) {
  event.stopPropagation();
  const btn    = event.currentTarget;
  const card   = btn.closest('.card');
  if (!card) return;
  const img    = card.querySelector('.img-produto');
  const carBtn = document.querySelector('.carrinho-btn');
  if (!img || !carBtn) return;

  const imgSrc   = img.src;
  const imgRect  = img.getBoundingClientRect();
  const btnRect  = carBtn.getBoundingClientRect();

  // Clone circular que voa para o carrinho
  const clone = document.createElement('div');
  clone.style.cssText = `
    position:fixed;
    width:${imgRect.width * 0.3}px;
    height:${imgRect.width * 0.3}px;
    top:${imgRect.top + imgRect.height * 0.35}px;
    left:${imgRect.left + imgRect.width * 0.35}px;
    border-radius:50%;
    overflow:hidden;
    z-index:9999;
    pointer-events:none;
    box-shadow:0 8px 25px rgba(44,36,22,.35);
    border:3px solid white;
    transition:all 0.7s cubic-bezier(0.25,0.46,0.45,0.94);
    opacity:1;
  `;
  const cloneImg = document.createElement('img');
  cloneImg.src = imgSrc;
  cloneImg.style.cssText = 'width:100%;height:100%;object-fit:cover;';
  clone.appendChild(cloneImg);
  document.body.appendChild(clone);

  // Pulsa botão +
  btn.style.transform  = 'scale(0.82)';
  btn.style.background = 'var(--sage)';
  btn.style.color      = 'white';
  setTimeout(() => { btn.style.transform=''; btn.style.background=''; btn.style.color=''; }, 200);

  // Voa para o carrinho
  requestAnimationFrame(() => requestAnimationFrame(() => {
    clone.style.top    = (btnRect.top + btnRect.height / 2 - 14) + 'px';
    clone.style.left   = (btnRect.left + btnRect.width / 2 - 14) + 'px';
    clone.style.width  = '28px';
    clone.style.height = '28px';
    clone.style.opacity = '0.5';
  }));

  setTimeout(() => {
    clone.remove();
    adicionarCarrinho(nome, preco, imgSrc);
    pulsarBotaoCarrinho();
  }, 720);
}

function pulsarBotaoCarrinho() {
  const btn = document.querySelector('.carrinho-btn');
  if (!btn) return;
  btn.style.transform  = 'scale(1.3)';
  btn.style.background = 'var(--sage)';
  setTimeout(() => { btn.style.transform = 'scale(1)'; }, 200);
  setTimeout(() => { btn.style.background = ''; }, 450);
}

// ── ADICIONAR AO CARRINHO ──
function adicionarCarrinho(nome, preco, imgSrc) {
  const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
  // Usa o mapa local de imagens, ou a imgSrc passada
  const img = IMGS[nome] || imgSrc || '';
  carrinho.push({ nome, preco, img });
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
  atualizarCarrinho();
}

// ── ATUALIZAR PAINEL DO CARRINHO ──
function atualizarCarrinho() {
  const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
  const contador = document.getElementById('contador');
  const lista    = document.getElementById('itensCarrinho');
  const totalEl  = document.getElementById('total');

  // Atualiza contador com animação
  if (contador) {
    contador.innerText = carrinho.length;
    contador.style.transform = 'scale(1.6)';
    setTimeout(() => { contador.style.transform = 'scale(1)'; }, 280);
  }

  if (!lista) return;

  // Carrinho vazio
  if (carrinho.length === 0) {
    lista.innerHTML = `
      <div style="text-align:center;padding:2.5rem 1rem;color:#9a8e80">
        <div style="font-size:2.8rem;margin-bottom:.8rem;opacity:.5">🌸</div>
        <p style="font-size:.85rem;font-weight:500">Seu carrinho está vazio</p>
        <p style="font-size:.75rem;margin-top:.3rem">Adicione flores para começar!</p>
      </div>`;
    if (totalEl) totalEl.innerHTML = '';
    return;
  }

  // Renderiza todos os itens
  lista.innerHTML = carrinho.map((produto, index) => `
    <div class="itemCarrinho" style="
      display:flex;align-items:center;gap:.8rem;
      padding:.9rem 0;border-bottom:1px solid var(--border);
      animation:slideIn .3s ease ${index * 0.05}s both;
    ">
      <div style="
        width:52px;height:52px;border-radius:8px;
        overflow:hidden;flex-shrink:0;
        border:1px solid var(--border);background:white;
        display:flex;align-items:center;justify-content:center;
      ">
        <img src="${produto.img || IMGS[produto.nome] || ''}"
          style="width:100%;height:100%;object-fit:contain;padding:3px"
          onerror="this.parentElement.innerHTML='🌸'">
      </div>
      <div style="flex:1;min-width:0">
        <p style="font-size:.82rem;font-weight:500;color:var(--dark);
          white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
          ${produto.nome}
        </p>
        <p style="font-size:.78rem;color:var(--sage);margin-top:.1rem">
          R$ ${produto.preco},00
        </p>
      </div>
      <button onclick="removerItem(${index})" style="
        background:none;border:none;cursor:pointer;
        color:#c5b8ac;font-size:.9rem;padding:.2rem;
        transition:color .2s;flex-shrink:0;
      " onmouseover="this.style.color='var(--pink)'"
         onmouseout="this.style.color='#c5b8ac'">✕</button>
    </div>`).join('');

  // Total com todos os itens
  const soma = carrinho.reduce((acc, p) => acc + Number(p.preco), 0);
  const qtd  = carrinho.length;

  if (totalEl) {
    totalEl.innerHTML = `
      <div style="padding:.8rem 0 .4rem">
        <div style="display:flex;justify-content:space-between;
          font-size:.78rem;color:#9a8e80;margin-bottom:.4rem">
          <span>${qtd} ${qtd === 1 ? 'item' : 'itens'}</span>
          <span>R$ ${soma},00</span>
        </div>
        <div style="display:flex;justify-content:space-between;
          align-items:center;padding-top:.6rem;
          border-top:1px solid var(--border)">
          <span style="font-size:.8rem;color:var(--dark);font-weight:500">Total</span>
          <span style="font-family:'Playfair Display',serif;
            font-size:1.25rem;color:var(--sage)">R$ ${soma},00</span>
        </div>
      </div>`;
  }
}

function removerItem(index) {
  const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
  carrinho.splice(index, 1);
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
  atualizarCarrinho();
}

// CSS de animação dos itens
const _style = document.createElement('style');
_style.textContent = `
  @keyframes slideIn {
    from { opacity:0; transform:translateX(12px); }
    to   { opacity:1; transform:translateX(0); }
  }
  #contador {
    transition: transform .28s cubic-bezier(.34,1.56,.64,1) !important;
  }
  .carrinho-btn {
    transition: background .3s, transform .22s cubic-bezier(.34,1.56,.64,1) !important;
  }
`;
document.head.appendChild(_style);

document.addEventListener('DOMContentLoaded', atualizarCarrinho);