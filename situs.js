// Kepala dan kaki situs yang sama di semua halaman.
// Pemakaian: <body data-akar="../" data-hal="dashboard">
(function(){
  const b = document.body, akar = b.dataset.akar || '', hal = b.dataset.hal || 'beranda';
  const menu = [['beranda','Beranda',''],['dashboard','Dashboard','dashboard/'],['digitaltwin','Digital Twin','digitaltwin/'],['teknis','Detail Teknis','teknis/']];
  const logo = `<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" rx="8" fill="#1e7a46"/>
    <path d="M11 6.5h8l-4 5z" fill="#fff"/>
    <path d="M5.5 17c2.3-2.4 4.2-2.4 6.3 0s4 2.4 6.3 0 4.1-2.4 6.4 0" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M5.5 22.5c2.3-2.4 4.2-2.4 6.3 0s4 2.4 6.3 0 4.1-2.4 6.4 0" stroke="#8fd0ff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;
  const kepala = document.createElement('header'); kepala.className = 'situs';
  kepala.innerHTML = `<div class="isi"><a class="logo" href="${akar}">${logo}<span>SURUT</span></a>
    <nav class="menu">${menu.map(([k, n, h]) => `<a href="${akar}${h}"${k === hal ? ' class="aktif"' : ''}>${n}</a>`).join('')}</nav>
    <span class="lencana">Replay April 2026</span></div>`;
  b.prepend(kepala);
  const kaki = document.createElement('footer');
  kaki.innerHTML = `<div class="isi"><div><b>SURUT</b> · Institut Teknologi Bandung<br>Karya LKTI LOKASI OU Festival 12. Konsep akademik, tidak berafiliasi dengan BBWS Citarum atau BPBD.</div>
    <div>Data: BBWS Citarum (AWLR, ARR, FFWS) · Topografi FABDEM 30 m (CC BY-NC-SA 4.0)<br>Nama wilayah © kontributor OpenStreetMap (ODbL)</div></div>`;
  b.append(kaki);
})();
