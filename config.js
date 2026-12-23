window.APP_CONFIG = {
  SUPABASE_URL: 'https://jbpznghjoincnqcojwbd.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpicHpuZ2hqb2luY25xY29qd2JkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNDgwMDksImV4cCI6MjExMjgyNDAwOX0.2lobMotVtdIvmz9zj-K32Zwr90Z8WxEckhPEmJumo7s',
  SYNC_CHANNEL: 'pos-sync-signal',
  TIMEZONE: 'America/Fortaleza',
  CATEGORIES: ['Todos', 'Espetos', 'Caldos', 'Bebidas', 'Acompanhamentos', 'Sobremesas']
};

window.esc = function (v) {
  return String(v ?? '').replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
};

window.formatBRL = function (value) {
  return (Number(value) || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
};

window.getLocalDateISO = function (date) {
  const d = date || new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

window.formatDateBR = function (isoStr) {
  if (!isoStr) return '';
  const parts = String(isoStr).split('-');
  if (parts.length !== 3) return isoStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

window.showToast = function (message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const styles = {
    success: 'bg-emerald-950/95 border-emerald-500/60 text-emerald-200',
    error: 'bg-red-950/95 border-red-500/60 text-red-200',
    warning: 'bg-amber-950/95 border-amber-500/60 text-amber-200',
    info: 'bg-stone-900/95 border-stone-700 text-stone-200'
  };
  const icons = {
    success: 'fa-circle-check text-emerald-400',
    error: 'fa-circle-xmark text-red-400',
    warning: 'fa-triangle-exclamation text-amber-400',
    info: 'fa-circle-info text-sky-400'
  };
  const el = document.createElement('div');
  el.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-xl text-xs font-semibold transition-all duration-300 ${styles[type] || styles.info}`;
  el.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${esc(message)}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    setTimeout(() => el.remove(), 300);
  }, 3400);
};

window.createSupabaseAppClient = function () {
  return window.supabase.createClient(
    window.APP_CONFIG.SUPABASE_URL,
    window.APP_CONFIG.SUPABASE_ANON_KEY
  );
};
