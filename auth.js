// ============================================
// auth.js — Gerenciador de sessão Encanto
// Inclua em TODAS as páginas do site
// ============================================

function estaLogado() {
  return !!localStorage.getItem('sessaoEncanto');
}

function getSessao() {
  return JSON.parse(localStorage.getItem('sessaoEncanto') || 'null');
}

function logout() {
  localStorage.removeItem('sessaoEncanto');
  window.location.href = 'index.html';
}

function exigirLogin(paginaAtual) {
  if (!estaLogado()) {
    window.location.href = 'auth.html?redirect=' + encodeURIComponent(paginaAtual) + '&motivo=compra';
    return false;
  }
  return true;
}

// ── MENU DO PERFIL ──
// Chame renderizarMenu() no DOMContentLoaded de cada página
function renderizarMenu() {
  const sessao = getSessao();

  // Atualiza link de auth no nav desktop e mobile
  const navAuth      = document.getElementById('navAuth');
  const navAuthMob   = document.getElementById('navAuthMobile');

  if (!sessao) {
    // Não logado — mostra "Entrar"
    if (navAuth)    { navAuth.textContent    = 'Entrar'; navAuth.href    = 'auth.html'; }
    if (navAuthMob) { navAuthMob.textContent = 'Entrar'; navAuthMob.href = 'auth.html'; }
    return;
  }

  const primeiroNome = sessao.nome.split(' ')[0];
  const inicial      = primeiroNome.charAt(0).toUpperCase();

  // Monta botão com dropdown no nav desktop
  if (navAuth) {
    navAuth.outerHTML = `
      <div id="navUserMenu" style="position:relative;display:inline-block">
        <button id="navUserBtn" style="
          background:none;border:1.5px solid var(--border);
          border-radius:50px;padding:.35rem .9rem .35rem .5rem;
          display:flex;align-items:center;gap:.5rem;
          cursor:pointer;font-family:'Jost',sans-serif;
          font-size:.75rem;font-weight:500;letter-spacing:.15em;
          text-transform:uppercase;color:var(--dark);
          transition:border-color .2s;
        "
        onmouseover="this.style.borderColor='var(--sage)'"
        onmouseout="this.style.borderColor='var(--border)'"
        onclick="toggleDropdown(event)">
          <span style="
            width:26px;height:26px;background:var(--sage);
            border-radius:50%;display:inline-flex;
            align-items:center;justify-content:center;
            color:white;font-size:.75rem;font-weight:600;
            flex-shrink:0;
          ">${inicial}</span>
          ${primeiroNome}
        </button>
        <div id="navDropdown" style="
          display:none;position:absolute;top:calc(100% + .6rem);right:0;
          background:white;border:1px solid var(--border);
          border-radius:10px;padding:.5rem;min-width:190px;
          box-shadow:0 12px 30px rgba(44,36,22,.12);z-index:9999;
        ">
          <div style="padding:.5rem .9rem .8rem;border-bottom:1px solid var(--border);margin-bottom:.4rem">
            <p style="font-size:.7rem;color:#9a8e80;letter-spacing:.08em">Olá,</p>
            <p style="font-size:.88rem;font-weight:500;color:var(--dark)">${sessao.nome}</p>
          </div>
          <a href="meus-pedidos.html" style="
            display:flex;align-items:center;gap:.6rem;
            padding:.6rem .9rem;font-size:.78rem;color:var(--dark);
            text-decoration:none;border-radius:6px;
            transition:background .2s;
          "
          onmouseover="this.style.background='var(--cream)'"
          onmouseout="this.style.background='transparent'">
            📦 Meus pedidos
          </a>
          <div style="height:1px;background:var(--border);margin:.4rem 0"></div>
          <button onclick="logout()" style="
            display:flex;width:100%;align-items:center;gap:.6rem;
            padding:.6rem .9rem;font-size:.78rem;color:var(--pink);
            background:none;border:none;cursor:pointer;
            font-family:'Jost',sans-serif;border-radius:6px;
            transition:background .2s;text-align:left;
          "
          onmouseover="this.style.background='rgba(212,133,122,.06)'"
          onmouseout="this.style.background='transparent'">
            ↩ Sair da conta
          </button>
        </div>
      </div>`;
  }

  // Atualiza mobile
  if (navAuthMob) {
    navAuthMob.textContent = primeiroNome;
    navAuthMob.href        = 'meus-pedidos.html';
  }
}

function toggleDropdown(e) {
  e.stopPropagation();
  const dd = document.getElementById('navDropdown');
  if (!dd) return;
  dd.style.display = dd.style.display === 'none' ? 'block' : 'none';
}

// Fecha dropdown ao clicar fora
document.addEventListener('click', () => {
  const dd = document.getElementById('navDropdown');
  if (dd) dd.style.display = 'none';
});

// Renderiza automaticamente quando o DOM carregar
document.addEventListener('DOMContentLoaded', renderizarMenu);