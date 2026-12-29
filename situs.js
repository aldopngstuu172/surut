// Kepala dan kaki situs yang sama di semua halaman.
// Pemakaian: <body data-akar="../" data-hal="dashboard">
(function(){
  const b = document.body, akar = b.dataset.akar || '', hal = b.dataset.hal || 'beranda';
  const menu = [['beranda','Beranda',''],['dashboard','Dashboard','dashboard/'],['digitaltwin','Digital Twin','digitaltwin/'],['teknis','Detail Teknis','teknis/']];
  const logo = `<img src="${akar}gambar/logo_surut_kecil.png" alt="SURUT">`;
  const kepala = document.createElement('header'); kepala.className = 'situs';
  kepala.innerHTML = `<div class="isi"><a class="logo" href="${akar}">${logo}</a>
    <nav class="menu">${menu.map(([k, n, h]) => `<a href="${akar}${h}"${k === hal ? ' class="aktif"' : ''}>${n}</a>`).join('')}</nav>
    <span class="lencana">Replay April 2026</span></div>`;
  b.prepend(kepala);
  const kaki = document.createElement('footer');
  kaki.innerHTML = `<div class="isi"><div><b>SURUT</b> · Institut Teknologi Bandung<br>Karya LKTI LOKASI OU Festival 12. Konsep akademik, tidak berafiliasi dengan BBWS Citarum atau BPBD.</div>
    <div>Data: BBWS Citarum (AWLR, ARR, FFWS) · Topografi FABDEM 30 m (CC BY-NC-SA 4.0)<br>Nama wilayah © kontributor OpenStreetMap (ODbL)</div></div>`;
  b.append(kaki);
})();
