/* Dashboard Program CSA JAPESDA — skrip bersama */
(function () {
  // ---------- Navigasi ----------
  const page = document.body.dataset.page;
  document.querySelectorAll('.nav a').forEach(a => {
    if (a.dataset.p === page) a.classList.add('on');
  });
  const burger = document.querySelector('.burger');
  if (burger) burger.addEventListener('click', () => document.querySelector('.nav').classList.toggle('open'));

  // ---------- Format angka Indonesia ----------
  window.fmt = (v, d = 0) => Number(v).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });

  // ---------- Animasi muncul + hitung naik ----------
  const countUp = el => {
    const end = parseFloat(el.dataset.count), dec = parseInt(el.dataset.dec || '0', 10);
    const pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    const t0 = performance.now(), dur = 1300;
    const step = t => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + fmt(end * e, dec) + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add('in');
      el.querySelectorAll('[data-count]').forEach(countUp);
      el.querySelectorAll('.bar i[data-w]').forEach(b => (b.style.width = b.dataset.w + '%'));
      io.unobserve(el);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // ---------- Lightbox gambar ----------
  const lb = document.createElement('div');
  lb.id = 'lb';
  lb.innerHTML = '<img alt=""><p></p>';
  document.body.appendChild(lb);
  lb.addEventListener('click', () => lb.classList.remove('on'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('on'); });
  document.querySelectorAll('img.zoom').forEach(img => {
    img.addEventListener('click', () => {
      lb.querySelector('img').src = img.src;
      lb.querySelector('p').textContent = img.alt || '';
      lb.classList.add('on');
    });
  });

  // ---------- Bawaan Chart.js ----------
  if (window.Chart) {
    Chart.defaults.font.family = 'Inter, "Segoe UI", system-ui, Arial, sans-serif';
    Chart.defaults.color = '#5f6b63';
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.tooltip.backgroundColor = '#1d3a2a';
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.maintainAspectRatio = false;
  }
  window.C = { hutan: '#1d3a2a', hutan2: '#2c5a40', daun: '#4f8a5b', muda: '#a9c9a7', emas: '#d39b2a', emas2: '#efcf87', tanah: '#b5562f', abu: '#c9c3b3' };

  // ---------- Peta (Leaflet) ----------
  window.makeMap = (id, opt = {}) => {
    const map = L.map(id, { scrollWheelZoom: false, zoomControl: true });
    const sat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19, attribution: 'Citra © Esri, Maxar, Earthstar Geographics'
    });
    const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '© OpenStreetMap'
    });
    (opt.base === 'osm' ? osm : sat).addTo(map);
    map._bases = { 'Citra satelit': sat, 'Peta jalan (OSM)': osm };
    map.on('click', () => map.scrollWheelZoom.enable());
    map.on('mouseout', () => map.scrollWheelZoom.disable());
    return map;
  };
  window.pctColor = p => p === null ? '#999' : p === 0 ? '#b5562f' : p <= 25 ? '#efcf87' : p <= 50 ? '#8fc28a' : '#1d6b3a';
})();
