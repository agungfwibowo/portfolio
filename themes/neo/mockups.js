/* Screenshot proyek yang ditulis ulang sebagai HTML/CSS, supaya bisa punya reveal (gambar biasa tidak bisa).
   Kunci = nama berkas screenshot di js/data.js. Proyek tanpa entri di sini tetap memakai gambar.
   Tiap tampilan dibangun pada kanvas tetap 1100 × 619 (sama dengan screenshot) lalu diskalakan oleh main.js.
   Elemen kelas .mr = ikut reveal berurutan (urutan dari --i); .mb = latar, tidak ikut reveal. */
(function () {
  var W = 1100, H = 619;

  // font hanya dimuat bila tampilan ini dipakai
  if (!document.getElementById('mock-fonts')) {
    var lk = document.createElement('link');
    lk.id = 'mock-fonts'; lk.rel = 'stylesheet';
    lk.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700;800&family=Nunito+Sans:ital,wght@0,400;0,600;0,700;0,800;1,800&family=Playfair+Display:wght@600;700&family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800;1,800&family=Russo+One&display=swap';
    document.head.appendChild(lk);
  }

  var css = [
    '.mock{position:relative;overflow:hidden;background:#0A0B3A}',
    '.mock-stage{position:absolute;left:0;top:0;width:' + W + 'px;height:' + H + 'px;transform:scale(var(--s,1));transform-origin:0 0;',
    'font-family:Poppins,system-ui,sans-serif;color:#fff;overflow:hidden;-webkit-user-select:none;user-select:none}',
    '.mock-stage *{box-sizing:border-box}',
    '.mock-stage .mr,.mock-stage .mb{position:absolute}',
    '.mock-stage .tx{white-space:nowrap}',
    /* reveal: sebelum .play elemen disembunyikan, sesudahnya muncul berurutan */
    '.mock:not(.play) .mr{opacity:0;translate:0 16px}',
    '.mock:not(.play) .mr.pop{translate:0;scale:.86}',
    '.mock:not(.play) .mr.fall{translate:0 -14px}',
    '.mock.play .mr{transition:opacity .6s cubic-bezier(.16,1,.3,1),translate .7s cubic-bezier(.16,1,.3,1),scale .7s cubic-bezier(.16,1,.3,1);transition-delay:calc(var(--i,0) * 70ms)}',
    /* layar laptop: engsel di sisi bawah, tutup membuka ke atas; garis kecepatan memanjang ke kanan */
    '.mock .mr.lid{transform-origin:50% 100%}',
    '.mock .mr.lid{transform:skewX(-16deg) scaleY(1)}',
    '.mock:not(.play) .mr.lid{translate:0 10px;transform:skewX(-40deg) scaleY(.4)}',
    '.mock.play .mr.lid{transition:opacity .6s ease,transform 1.1s cubic-bezier(.34,1.3,.5,1) calc(var(--i,0) * 70ms),translate 1.1s cubic-bezier(.16,1,.3,1) calc(var(--i,0) * 70ms)}',
    '.mock .lid i{transform-origin:0 50%}',
    '.mock:not(.play) .lid i{scale:0 1}',
    '.mock.play .lid i{transition:scale .7s cubic-bezier(.16,1,.3,1) calc(var(--i,0) * 70ms + .5s)}',
    '@media (prefers-reduced-motion:reduce){.mock:not(.play) .mr{opacity:1;translate:0;scale:1}.mock.play .mr{transition:none}}',
    /* bagian khas Clarias */
    '.m-logo{display:block;width:140px;text-align:center}',
    '.m-logo b{display:block;font:400 28px/1 "Russo One",Poppins,sans-serif;letter-spacing:-.5px;color:#fff;-webkit-text-stroke:5px #0A0B3A;paint-order:stroke fill;transform:skewX(-8deg)}',
    '.m-logo i{display:block;margin:1px auto 0;width:78px;font:700 5.5px/9px Poppins,sans-serif;letter-spacing:.9px;background:#0A0B3A;color:#fff;border-radius:2px;font-style:normal}',
    '.m-nav{font:600 11px/32px Poppins,sans-serif;color:#C9CBE6;text-align:center;border-radius:16px}',
    '.m-nav.on{color:#fff}',
    '.m-nav.pill{background:#2A2D6B;color:#fff}',
    '.m-btn-o{display:flex;align-items:center;justify-content:center;background:#FF8A00;color:#fff;font:600 10px Poppins,sans-serif;border-radius:16px;box-shadow:0 6px 14px rgba(255,138,0,.4)}',
    '.m-blue{background:#0B5FFF}',
    '.m-fire{font:400 30px/1 "Russo One",Poppins,sans-serif;color:rgba(255,255,255,.5);letter-spacing:1px}',
    '.m-ml{font:800 36px/.92 Poppins,sans-serif;letter-spacing:-1px;color:#D6B26A;text-transform:uppercase;background:linear-gradient(180deg,#F0D698,#B88A3E);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}',
    '.m-ml small{display:block;font:700 9px Poppins,sans-serif;letter-spacing:11px;margin-top:4px}',
    '.m-price{font:500 28px/1 Poppins,sans-serif;display:flex;align-items:center;gap:10px}',
    '.m-beli{background:#fff;color:#0B5FFF;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font:700 10px Poppins,sans-serif}',
  ].join('');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- pembantu ---------- */
  function b(cls, x, y, w, h, style, html, i) {
    return '<div class="' + cls + '" style="left:' + x + 'px;top:' + y + 'px;' +
      (w != null ? 'width:' + w + 'px;' : '') + (h != null ? 'height:' + h + 'px;' : '') +
      (style ? style.replace(/"/g, "'").replace(/;?\s*$/, ';') : '') + (i != null ? '--i:' + i + ';' : '') + '">' + (html || '') + '</div>';
  }
  function bg(x, y, w, h, style) { return b('mb', x, y, w, h, style, ''); }
  function shape(kind, x, y, s, rot, op) {
    var d = kind === 'hex' ? '<polygon points="50,4 92,27 92,73 50,96 8,73 8,27"/>'
          : kind === 'tri' ? '<polygon points="50,8 94,90 6,90"/>'
          : '<circle cx="50" cy="50" r="42"/>';
    return '<svg class="mb" style="left:' + x + 'px;top:' + y + 'px;width:' + s + 'px;height:' + s + 'px;rotate:' + rot + 'deg;opacity:' + op + '" viewBox="0 0 100 100" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round">' + d + '</svg>';
  }
  var GEM = '<svg width="20" height="18" viewBox="0 0 20 18" aria-hidden="true"><path d="M5 1h10l4 5-9 11L1 6z" fill="#4FD8FF"/><path d="M1 6h18L10 17z" fill="#1E9BE0"/><path d="M5 1l2 5h6l2-5" fill="#BDF0FF"/></svg>';
  var BASKET = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#0B5FFF" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M2 6h12l-1.2 7H3.2zM5 6l2-3M11 6L9 3"/></svg>';
  var USER = '<svg width="24" height="24" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a3.4 3.4 0 1 1 0 6.800A3.400 3.400 0 0 1 12 6zm0 13.200a8 8 0 0 1-6-2.800c.1-2 4-3.100 6-3.100s5.900 1.100 6 3.100a8 8 0 0 1-6 2.800z"/></svg>';

  function logo(i) { return b('mr fall', 94, 33, 140, 40, '', '<span class="m-logo"><b>CLARIAS</b><i>GAMING SHOP</i></span>', i); }
  // posisi tengah tiap menu (px) menyesuaikan screenshot
  function navLink(label, cx, on, pill, i) { return b('mr fall m-nav' + (on ? ' on' : '') + (pill ? ' pill' : ''), cx - 42, 36, 84, 32, '', label, i); }

  /* ---------- Clarias · Home ---------- */
  function clariasHome() {
    var s = bg(0, 0, W, H, 'background:#0A0B3C') +
      bg(0, 0, W, 512, 'background:radial-gradient(ellipse 45% 70% at 45% 45%,rgba(96,120,220,.38),rgba(10,11,60,0) 70%),#0A0B3C') +
      bg(0, 0, W, 512, 'background:url(assets/clarias-hero.webp) center/cover no-repeat;opacity:.7;mix-blend-mode:screen') +
      bg(0, 512, W, 120, 'background:#2B2E5E');
    s += shape('hex', 120, 560, 150, 10, .09) + shape('hex', 940, 590, 150, -8, .09) + shape('tri', 690, 560, 130, 0, .08);
    s += logo(0) + navLink('Home', 630, true, true, 1) + navLink('Cek Pesanan', 758, false, false, 2) + navLink('Redeem', 891, false, false, 3);
    s += b('mr fall', 979, 40, 24, 24, '', USER, 4);
    s += b('mr', 94, 138, null, null, 'font:800 40px/1.1 Poppins,sans-serif;letter-spacing:-1px;white-space:nowrap', 'TOP UP DIAMOND', 4);
    s += b('mr', 94, 195, null, null, 'font:700 22px/1.2 Poppins,sans-serif;color:#FF8A00;white-space:nowrap', 'MOBILE LEGENDS', 5);
    s += b('mr', 94, 240, 480, 66, 'font:400 11px/21.500px Poppins,sans-serif;color:#C9CBE6', 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Donec odio. Quisque volutpat mattis eros. Nullam malesuada erat ut turpis. Suspendisse urna nibh, viverra non, semper suscipit, posuere a, pede.', 6);
    s += b('mr m-btn-o', 94, 327, 131, 30, '', 'Top UP Sekarang', 7);
    s += b('mr pop', 651, 182, 306, 100, '', '<div class="m-ml">Mobile<br>Legends<small>BANG BANG</small></div>', 5);
    s += b('mr pop', 47, 232, 32, 32, 'border-radius:50%;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;font-size:8px', '◀', 8);
    s += b('mr pop', 1021, 231, 32, 32, 'border-radius:50%;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;font-size:8px', '▶', 8);
    function card(x, y, w, h, color, brand, price, rec, i) {
      var bw = rec ? 62 : 54, bh = rec ? 82 : 70;
      return b('mr pop', x, y, w, h, 'border-radius:24px;overflow:hidden;background:' + color + ';', '' +
        '<div class="m-fire" style="position:absolute;left:16px;top:12px;' + (brand === 'ML' ? 'font:800 22px/1 Poppins;letter-spacing:-1px;color:rgba(255,255,255,.4)' : '') + '">' + (brand === 'ML' ? 'MOBILE LEGENDS' : 'FREE FIRE') + '</div>' +
        (rec ? '<div style="position:absolute;left:30px;top:53px;width:90px;height:28px;border-radius:14px;background:#0B5FFF;font:600 9px/28px Poppins;text-align:center">Recomended</div>' : '') +
        '<div class="m-price" style="position:absolute;left:' + (rec ? 38 : 34) + 'px;top:' + (rec ? 118 : 112) + 'px;font-size:' + (rec ? 34 : 28) + 'px">' + (rec ? '<span style="transform:scale(1.200)">' + GEM + '</span>' : GEM) + price + '</div>' +
        '<div class="m-beli" style="position:absolute;right:' + (rec ? 28 : 26) + 'px;top:' + (rec ? 103 : 91) + 'px;width:' + bw + 'px;height:' + bh + 'px">' + BASKET + 'Beli</div>', i);
    }
    s += card(94, 422, 276, 187, '#0B5FFF', 'FF', '36.500', false, 7);
    s += card(396, 413, 308, 209, '#FF8A00', 'FF', '5.000', true, 8);
    s += card(730, 422, 276, 187, '#0B5FFF', 'ML', '1000', false, 9);
    return s;
  }

  /* ---------- Versi modern: tata letak dan isi mengikuti proyek aslinya, tampilannya dibuat ulang ---------- */
  var CARD = 'background:#fff;border:1px solid #E5E9F0;border-radius:14px;box-shadow:0 1px 2px rgba(15,23,42,.04);';
  function icon(color) { return '<span style="display:block;width:16px;height:16px;border-radius:5px;border:2px solid ' + color + '"></span>'; }

  /* STARS Mandiri: sistem informasi rumah sakit */
  function starsShell(title, sub, active) {
    var F = 'font-family:Inter,Poppins,system-ui,sans-serif;';
    var s = bg(0, 0, W, H, 'background:#F1F5F9;' + F);
    s += bg(0, 0, 220, H, 'background:#fff;border-right:1px solid #E2E8F0');
    s += b('mr', 24, 20, 170, 30, 'display:flex;align-items:center;gap:10px;color:#0F172A;' + F, '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.500l3 6.800 7.400.7-5.600 4.900 1.700 7.300L12 17.400 5.500 21.200l1.700-7.300L1.600 9l7.400-.7z" fill="#F59E0B"/></svg><b style="font-size:19px;letter-spacing:.5px">STARS</b>', 0);
    var items = ['Antrian', 'Antrian Farmasi', 'Berkas Kembali', 'Distribusi RM', 'Hasil Mikrobiologi Klinik', 'Jadwal Operasi', 'Laboratorium', 'Monitoring Status', 'Penunjang', 'Poli'];
    items.forEach(function (t, k) {
      var on = k === active;
      s += b('mr', 12, 74 + k * 40, 196, 36, 'display:flex;align-items:center;gap:12px;padding:0 12px;border-radius:10px;font:500 12.500px Inter,Poppins,sans-serif;white-space:nowrap;' +
        (on ? 'background:rgba(245,158,11,.14);color:#B45309' : 'color:#64748B'), icon(on ? '#D97706' : '#94A3B8') + t, 1 + k * .6);
    });
    s += b('mr', 12, 548, 196, 52, 'display:flex;align-items:center;gap:10px;padding:0 10px;border-radius:12px;background:#F1F5F9;color:#0F172A;font:500 11.500px Inter,Poppins,sans-serif', '<span style="width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#F59E0B,#EA580C);display:block"></span><span>Novalina Simbolon<br><small style="color:#059669;font-size:10px">● Online</small></span>', 7);
    s += bg(220, 0, 880, 64, 'background:#fff;border-bottom:1px solid #E2E8F0');
    s += b('mr fall', 248, 12, null, null, F + 'color:#0F172A', '<b style="font-size:17px">' + title + '</b><br><span style="font-size:10.500px;color:#64748B">' + sub + '</span>', 1);
    s += b('mr fall', 790, 16, 220, 32, 'border:1px solid #E2E8F0;background:#F8FAFC;border-radius:16px;padding:0 14px;display:flex;align-items:center;font:400 11px Inter,Poppins,sans-serif;color:#94A3B8', 'Cari pasien, berkas, jadwal…', 2);
    s += b('mr fall', 1030, 16, 32, 32, 'border-radius:50%;background:linear-gradient(135deg,#F59E0B,#EA580C)', '', 2);
    return s;
  }

  function starsModern() {
    var F = 'font-family:Inter,Poppins,system-ui,sans-serif;';
    var s = starsShell('Dashboard', 'Sistem Informasi Manajemen Rumah Sakit', 0);
    var stats = [['Antrian hari ini', '128', '+12%', '#16A34A'], ['Tempat tidur terisi', '86%', '+3%', '#16A34A'], ['Jadwal operasi', '7', 'hari ini', '#64748B'], ['Hasil lab menunggu', '23', '-5', '#DC2626']];
    stats.forEach(function (c, k) {
      s += b('mr pop', 248 + k * 210, 88, 194, 96, CARD + F, '<div style="padding:16px 18px"><div style="font-size:11px;color:#64748B">' + c[0] + '</div><div style="display:flex;align-items:baseline;gap:8px;margin-top:8px"><b style="font-size:28px;color:#0F172A;letter-spacing:-1px">' + c[1] + '</b><span style="font-size:10.500px;font-weight:600;color:' + c[3] + '">' + c[2] + '</span></div></div>', 3 + k);
    });
    var bars = [30, 44, 62, 80, 96, 88, 70, 76, 58, 40, 28, 18], bh = '';
    bars.forEach(function (h, k) { bh += '<i style="flex:1;height:' + h + '%;border-radius:5px 5px 2px 2px;background:' + (k === 4 ? '#F59E0B' : '#E2E8F0') + ';display:block"></i>'; });
    s += b('mr', 248, 200, 440, 190, CARD + F, '<div style="padding:16px 18px;height:100%;display:flex;flex-direction:column"><b style="font-size:13px;color:#0F172A">Antrian per jam</b><span style="font-size:10.500px;color:#64748B;margin-top:2px">Puncak 10.00 · 96 pasien</span><div style="flex:1;display:flex;align-items:flex-end;gap:8px;margin-top:14px">' + bh + '</div></div>', 7);
    var mon = [['Poli Anak', 72], ['Poli Jantung', 91], ['Laboratorium', 54], ['Farmasi', 38]], mh = '';
    mon.forEach(function (m) { mh += '<div style="margin-top:12px"><div style="display:flex;justify-content:space-between;font-size:11px;color:#334155"><span>' + m[0] + '</span><b>' + m[1] + '%</b></div><div style="height:6px;border-radius:3px;background:#EEF2F6;margin-top:6px"><div style="width:' + m[1] + '%;height:100%;border-radius:3px;background:linear-gradient(90deg,#FBBF24,#F59E0B)"></div></div></div>'; });
    s += b('mr', 704, 200, 368, 190, CARD + F, '<div style="padding:16px 18px"><b style="font-size:13px;color:#0F172A">Monitoring status</b>' + mh + '</div>', 8);
    var rows = [['A-014', 'R. H.', 'Poli Jantung', 'Menunggu', '#B45309', '#FEF3C7'], ['A-015', 'S. N.', 'Poli Anak', 'Dipanggil', '#047857', '#D1FAE5'], ['A-016', 'M. P.', 'Laboratorium', 'Selesai', '#475569', '#E2E8F0']], rh = '';
    rows.forEach(function (r) { rh += '<div style="display:grid;grid-template-columns:90px 1fr 1fr 110px;align-items:center;height:40px;border-top:1px solid #EEF2F6;font-size:11.500px;color:#334155"><b>' + r[0] + '</b><span>' + r[1] + '</span><span>' + r[2] + '</span><span style="justify-self:start;padding:3px 10px;border-radius:10px;font-weight:600;font-size:10.500px;color:' + r[4] + ';background:' + r[5] + '">' + r[3] + '</span></div>'; });
    s += b('mr', 248, 406, 824, 190, CARD + F, '<div style="padding:16px 18px"><b style="font-size:13px;color:#0F172A">Antrian pasien terbaru</b><div style="margin-top:10px">' + rh + '</div></div>', 9);
    return s;
  }

  /* STARS · List Data Registrasi + konfirmasi cetak kartu */
  function starsRegistrasi() {
    var F = 'font-family:Inter,Poppins,system-ui,sans-serif;';
    var s = starsShell('List Data Registrasi', 'Beranda / Registrasi', 0);
    s += b('mr', 248, 84, 824, 520, CARD + F, '', 3);
    s += b('mr', 268, 98, null, null, F + 'font:600 13px Inter;color:#0F172A', 'Showing 1–10 of 1,491 items', 3);
    ['＋', '↻', 'Semua'].forEach(function (t, k) { s += b('mr', 760 + k * 44 + (k === 2 ? 10 : 0), 92, k === 2 ? 74 : 34, 30, F + 'border:1px solid #E2E8F0;border-radius:8px;font:600 11px/28px Inter;text-align:center;color:#475569', t, 3); });
    var cols = ['#', 'Nomor Registrasi', 'No. RM · Nama', 'Tanggal', 'Poli', 'Cara Bayar', ''];
    s += b('mr', 268, 140, 784, 30, F + 'background:#F8FAFC;border-radius:8px;display:grid;grid-template-columns:34px 150px 160px 120px 90px 90px 1fr;align-items:center;padding:0 12px;font:600 10.500px Inter;color:#475569', cols.map(function (c) { return '<span>' + c + '</span>'; }).join(''), 4);
    var rows = [['1', '02020421120', '00850916 · K. S.', '22-12-2021', 'Obgyn', 'BPJS'], ['2', '02120121120', '00850983 · D. M.', '22-12-2021', 'Bedah', 'Umum'], ['3', '02010321120', '00843618 · S. A.', '22-12-2021', 'Bedah', 'BPJS'], ['4', '02120121121', '00836799 · R. P.', '22-12-2021', 'Anak', 'BPJS']];
    rows.forEach(function (r, k) {
      s += b('mr', 268, 178 + k * 52, 784, 46, F + 'display:grid;grid-template-columns:34px 150px 160px 120px 90px 90px 1fr;align-items:center;padding:0 12px;border-bottom:1px solid #EEF2F6;font:500 11px Inter;color:#334155', r.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '<span style="justify-self:end;padding:6px 12px;border-radius:8px;background:#E0F2FE;color:#0369A1;font-weight:600;font-size:10.500px">Cetak Kartu</span>', 5 + k * .5);
    });
    s += bg(220, 64, 880, 555, 'background:rgba(15,23,42,.45)');
    s += b('mr pop', 340, 96, 520, 430, 'background:#fff;border-radius:20px;box-shadow:0 30px 80px rgba(15,23,42,.35);' + F, '<div style="padding:20px 26px"><b style="font-size:15px;color:#0F172A">Konfirmasi Cetak</b></div>', 8);
    s += b('mr pop', 414, 150, 372, 218, 'border-radius:18px;overflow:hidden;background:linear-gradient(135deg,#fff 0%,#EEF5FF 55%,#DCEBFF 100%);box-shadow:0 18px 40px rgba(37,99,235,.2);border:1px solid #DBEAFE;' + F,
      '<svg viewBox="0 0 372 80" width="372" height="52" preserveAspectRatio="none" style="position:absolute;left:0;top:80px" aria-hidden="true"><path d="M0 40C60 8 120 70 190 38S310 10 372 34V80H0Z" fill="#2563EB" opacity=".9"/><path d="M0 52C70 24 130 78 200 50S320 28 372 50V80H0Z" fill="#60A5FA" opacity=".7"/></svg>' +
      '<div style="position:absolute;left:20px;top:16px;font:800 13px/1.2 Inter;color:#0F172A;letter-spacing:.3px">RUMAH SAKIT UMUM PUSAT<br><span style="font-size:22px;letter-spacing:0">H. ADAM MALIK</span><br><span style="font-size:11px;letter-spacing:4px;color:#475569">MEDAN</span></div>' +
      '<div style="position:absolute;left:20px;top:134px;font:600 15px/1.4 Inter;color:#1E293B">PERDEMUN T.<br><span style="font-weight:500;font-size:12px;color:#475569">00.84.53.88</span></div>' +
      '<div style="position:absolute;left:20px;bottom:10px;font:500 10px/1.4 Inter;color:#64748B">12-08-1955<br>Laki-Laki</div>' +
      '<div style="position:absolute;right:20px;bottom:14px;width:150px;height:34px;background:repeating-linear-gradient(90deg,#0F172A 0 2px,#fff 2px 4px,#0F172A 4px 5px,#fff 5px 8px)"></div>', 9);
    [['Berbayar', '#F59E0B', 414], ['Non-Berbayar', '#16A34A', 520], ['Batal', '#EF4444', 654]].forEach(function (c, k) {
      s += b('mr pop', c[2], 394, c[0] === 'Berbayar' ? 96 : c[0] === 'Batal' ? 72 : 120, 38, F + 'border-radius:10px;background:' + c[1] + ';font:600 11.500px/38px Inter;text-align:center', c[0], 10 + k);
    });
    return s;
  }

  /* STARS · E-MR IRJ (rekam medis elektronik rawat jalan) */
  function starsEMR() {
    var F = 'font-family:Inter,Poppins,system-ui,sans-serif;';
    var s = starsShell('E-MR IRJ', 'Beranda / E-MR IRJ', 0);
    s += b('mr', 248, 84, 824, 110, CARD + F, '', 3);
    s += b('mr', 272, 98, null, null, F + 'color:#0F172A', '<b style="font-size:16px;letter-spacing:.5px">00843618</b><br><b style="font-size:13px;font-weight:500">S. A.</b><br><span style="font-size:11px;color:#64748B">51 Thn 0 bln 2 hr · Perempuan · Status hidup</span>', 4);
    s += b('mr', 760, 98, 288, 84, F + 'text-align:right;font-size:11px;color:#64748B;line-height:1.7', '<b style="font-size:15px;color:#0F766E">Bedah</b><br>Masuk · 22 Des 2021 15:19<br><span style="display:inline-block;margin-top:2px;padding:2px 10px;border-radius:10px;background:#E0F2FE;color:#0369A1;font-weight:700">BPJS</span>', 4);
    var tabs = ['Rekam Medis', 'Layanan', 'Work Order', 'UTD', 'E-Resep', 'Gas Medis', 'Diagnosa', 'Kondisi Akhir', 'Konsul', 'Resume Medis'];
    var th = ''; tabs.forEach(function (t, k) { th += '<span style="padding:7px 12px;border-radius:9px;font:600 11px Inter;white-space:nowrap;' + (k === 0 ? 'background:#F59E0B;color:#fff' : 'color:#475569') + '">' + t + '</span>'; });
    s += b('mr', 248, 208, 824, 46, CARD + 'display:flex;align-items:center;gap:2px;padding:0 8px;', th, 5);
    var sub = ['Anamnesis', 'Pemeriksaan', 'CPPT', 'Anamnesis ACP', 'Pengkajian Awal'];
    s += b('mr', 248, 270, 186, 340, CARD, sub.map(function (t, k) { return '<div style="margin:8px;padding:10px 12px;border-radius:9px;font:600 11.500px Inter;' + (k === 0 ? 'background:#FEF3C7;color:#B45309' : 'color:#475569') + '">' + t + '</div>'; }).join(''), 6);
    s += b('mr', 450, 270, 622, 64, 'background:#FFFBEB;border:1px solid #FCD34D;border-radius:14px;' + F, '<div style="padding:12px 18px;color:#92400E"><b style="font-size:13px">Perhatian!</b><br><span style="font-size:11.500px">Anamnesa Awal harus diisi.</span></div>', 7);
    s += b('mr', 450, 348, 622, 262, CARD + F, '<div style="padding:16px 20px"><b style="font-size:14px;color:#0F172A">Konsul dari Radioterapy</b><div style="height:1px;background:#EEF2F6;margin:12px 0"></div><span style="font-size:11px;color:#64748B">Alasan konsul</span><br><b style="font-size:12.500px;color:#1E293B">Terapi</b><div style="margin-top:14px;font-size:11px;color:#64748B">Keluhan utama</div><div style="height:44px;margin-top:6px;border:1px solid #E2E8F0;border-radius:10px;background:#F8FAFC"></div></div>', 8);
    return s;
  }


  /* Kuala Tanjung Industrial Estate: company profile kawasan industri */
  function ktieModern() {
    var F = 'font-family:Poppins,system-ui,sans-serif;';
    var s = bg(0, 0, W, H, 'background:linear-gradient(160deg,#0B3B47 0%,#06222B 55%,#04141A 100%);' + F);
    s += bg(0, 0, W, H, 'background:url(assets/ktie-hero.webp) center/cover no-repeat;opacity:.85');
    s += bg(0, 0, W, H, 'background:repeating-linear-gradient(90deg,rgba(14,165,183,.10) 0 46px,rgba(0,0,0,0) 46px 52px),repeating-linear-gradient(0deg,rgba(255,255,255,.04) 0 22px,rgba(0,0,0,0) 22px 26px);opacity:.7');
    s += bg(0, 0, W, H, 'background:linear-gradient(90deg,rgba(4,20,26,.92) 0%,rgba(4,20,26,.55) 55%,rgba(4,20,26,.15) 100%)');
    s += b('mr fall', 48, 26, null, null, F + 'display:flex;align-items:center;gap:10px', '<span style="width:34px;height:34px;border-radius:50%;border:3px solid #0EA5B7;border-right-color:#F43F5E;border-bottom-color:#22C55E;display:block"></span><span style="font-size:11px;line-height:1.25;font-weight:600">Prima<br>Pengembangan Kawasan</span>', 0);
    ['KTIE', 'ABOUT', 'GALLERY', 'ARTICLES & NEWS', 'CAREER', 'CONTACT'].forEach(function (t, k) {
      s += b('mr fall', 440 + [0, 62, 140, 222, 366, 446][k], 38, null, null, F + 'font-size:10.500px;font-weight:600;letter-spacing:1.2px;white-space:nowrap;' + (k === 0 ? 'color:#2DD4E8' : 'color:#E2E8F0'), t, 1 + k * .5);
    });
    s += b('mr fall', 1012, 30, 44, 28, F + 'border:1px solid rgba(255,255,255,.4);border-radius:14px;font:600 10.500px/26px Poppins;text-align:center', 'EN', 4);
    s += b('mr', 48, 150, null, null, F + 'padding:5px 14px;border-radius:14px;background:rgba(14,165,183,.2);border:1px solid rgba(45,212,232,.5);font-size:10.500px;font-weight:600;letter-spacing:1.5px;color:#7DE7F4', 'PT PRIMA PENGEMBANGAN KAWASAN', 4);
    s += b('mr', 48, 192, 700, 140, F + 'font:700 62px/1.04 Poppins,sans-serif;letter-spacing:-2px', 'Kuala Tanjung<br>Industrial Estate', 5);
    s += b('mr', 48, 340, 470, 52, F + 'font:400 15px/1.6 Poppins,sans-serif;color:#CBD5E1', 'Located in Malacca Strait, with the competence to serve large scale ships.', 6);
    s += b('mr', 48, 408, null, null, 'display:flex;gap:12px;' + F, '<span style="padding:0 24px;height:42px;line-height:42px;border-radius:21px;background:#0EA5B7;font:600 12px/42px Poppins;box-shadow:0 8px 22px rgba(14,165,183,.4)">View the Area</span><span style="padding:0 24px;height:42px;border-radius:21px;border:1px solid rgba(255,255,255,.45);font:600 12px/40px Poppins">▶ Watch video</span>', 7);
    var st = [['-17', 'LWS', 'Depth'], ['2.85', 'm', 'Trestle'], ['60 × 500', 'm', 'Berth'], ['110', 'km', 'from Medan City']];
    s += b('mr', 48, 488, 1004, 92, 'background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:18px;backdrop-filter:blur(8px);', '', 8);
    st.forEach(function (t, k) {
      s += b('mr', 80 + k * 250, 506, 220, 60, F, '<div style="font:700 28px/1 Poppins;letter-spacing:-1px;color:#2DD4E8">' + t[0] + ' <small style="font-size:14px;color:#E2E8F0">' + t[1] + '</small></div><div style="font-size:11px;color:#94A3B8;margin-top:6px;letter-spacing:.5px">' + t[2] + '</div>', 9 + k);
    });
    return s;
  }

  /* PROBIS UPHK Medan: portal prosedur SOP dan IK */
  function probisModern() {
    var F = 'font-family:Poppins,system-ui,sans-serif;';
    var s = bg(0, 0, W, H, 'background:linear-gradient(150deg,#0E8A99 0%,#0A6270 48%,#073B49 100%);' + F);
    s += bg(0, 0, W, H, 'background:url(assets/probis-bg.webp) center/cover no-repeat;opacity:.45;mix-blend-mode:soft-light');
    s += b('mr fall', 1000, 36, 58, 68, 'background:#FFD60A;border-radius:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 13px/1 Poppins;color:#0A4C93;letter-spacing:1px;box-shadow:0 8px 20px rgba(0,0,0,.25)', '<svg width="28" height="32" viewBox="0 0 28 32" aria-hidden="true"><path d="M17 1L5 18h8l-3 13 14-19h-9z" fill="#E11D2E"/></svg>PLN', 0);
    s += b('mr', 0, 96, W, 24, F + 'text-align:center;font:600 12px/24px Poppins;letter-spacing:6px;color:#8FE3EE', 'PLN · UNIT PELAKSANA PENGATURAN BEBAN', 1);
    s += b('mr', 0, 132, W, 130, F + 'text-align:center;font:700 54px/1.1 Poppins;letter-spacing:6px;text-shadow:0 6px 24px rgba(0,0,0,.25)', 'PROBIS<br>UPHK MEDAN', 2);
    s += b('mr', 340, 290, 420, 44, F + 'border-radius:22px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);backdrop-filter:blur(8px);display:flex;align-items:center;padding:0 20px;font:400 12.500px Poppins;color:#D1F3F7', '⌕&nbsp;&nbsp;Cari SOP atau IK…', 3);
    [['SOP', 'Standar Operasional Prosedur', 300], ['IK', 'Instruksi Kerja', 560]].forEach(function (c, k) {
      s += b('mr pop', c[2], 366, 240, 156, F + 'border-radius:24px;background:linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,.08));border:1px solid rgba(255,255,255,.35);backdrop-filter:blur(10px);box-shadow:0 18px 40px rgba(0,0,0,.18);padding:22px 24px;',
        '<b style="display:block;font:800 40px/1 Poppins;font-style:italic;letter-spacing:-1px">' + c[0] + '</b><span style="display:block;margin-top:8px;font-size:12px;color:#D1F3F7">' + c[1] + '</span><span style="position:absolute;left:24px;bottom:20px;font:600 11px Poppins;letter-spacing:1px">BUKA →</span>', 4 + k);
    });
    s += b('mr', 0, 580, W, 18, F + 'text-align:center;font:400 10px/18px Poppins;letter-spacing:2px;color:#B6E6EC', '© Copyright PT. PLN (Persero) 2020', 7);
    return s;
  }


  /* ---------- Sisa proyek ---------- */
  var PUR = '#3B0A45';
  var CHEV = '<svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round" style="margin-left:5px;vertical-align:-1px" aria-hidden="true"><path d="M1.500 3.500L5 7l3.500-3.500"/></svg>';

  /* Faria · ManageBac+ */
  function fariaMB() {
    var F = 'font-family:Nunito Sans,Poppins,system-ui,sans-serif;';
    var s = bg(0, 0, W, H, 'background:#fff;' + F) + bg(0, 0, W, 34, 'background:' + PUR);
    s += b('mr fall', 14, 3, 52, 28, '', '<img src="assets/faria-logo.png" width="52" height="28" alt="" style="display:block">', 0);
    [['Learning', 702, 1], ['Admissions', 769, 0], ['School-to-Home', 852, 0], ['Online Courses', 943, 0], ['Curriculum Planning', 1033, 0]].forEach(function (l, k) {
      s += b('mr fall', l[1] - 70, 0, 140, 34, F + 'text-align:center;font:' + (l[2] ? 700 : 500) + ' 10.500px/34px Nunito Sans,sans-serif;' + (l[2] ? 'color:#fff' : 'color:#E7D6EC'), '<span style="display:inline-block;height:34px;' + (l[2] ? 'border-bottom:2px solid #F6B93B' : '') + '">' + l[0] + '</span>', 1 + k * .4);
    });
    s += bg(9, 40, 1082, 498, 'border-radius:30px;background:radial-gradient(ellipse 22% 38% at 0% 38%,#F8DD55,rgba(248,221,85,0)),radial-gradient(ellipse 40% 42% at 50% 105%,#EA3FA8,rgba(234,63,168,0)),radial-gradient(ellipse 30% 40% at 100% 0%,#F7873B,rgba(247,135,59,0)),radial-gradient(ellipse 20% 25% at 0% 100%,#E7A2D8,rgba(231,162,216,0)),#F0719A');
    s += b('mr fall', 61, 47, 978, 46, 'border-radius:23px;background:rgba(255,255,255,.88);box-shadow:0 6px 20px rgba(120,40,80,.12)', '', 1);
    s += b('mr fall', 70, 54, 153, 30, '', '<img src="assets/managebac-logo.png" width="153" height="30" alt="" style="display:block">', 2);
    [['Solutions' + CHEV, 391], ['Learn' + CHEV, 468], ['Resources' + CHEV, 552], ['Blog', 620], ['Explore Bundles', 698]].forEach(function (l, k) {
      s += b('mr fall', l[1] - 60, 59, 120, 20, F + 'text-align:center;font:500 11.500px/20px Nunito Sans;color:' + PUR, l[0], 2 + k * .3);
    });
    s += b('mr fall', 897, 59, 60, 20, F + 'font:600 11.500px/20px Nunito Sans;color:' + PUR, 'Sign In', 3);
    s += b('mr fall', 948, 55, 82, 28, F + 'border-radius:14px;background:' + PUR + ';font:700 10.500px/28px Nunito Sans;text-align:center', 'Get a Demo', 3);
    s += b('mr', 0, 158, W, 130, F + 'text-align:center;color:' + PUR + ';font:700 55px/57px Nunito Sans,sans-serif;letter-spacing:-1.200px', 'Discover our<br>Next-Generation Platform', 4);
    s += b('mr', 0, 280, W, 52, F + 'text-align:center;color:' + PUR + ';font:400 16.500px/23px Nunito Sans,sans-serif', 'From curriculum to communication our enhanced platform ManageBac+<br>is a smarter way to run your school.', 5);
    s += b('mr pop', 354, 365, 250, 44, F + 'border:1.500px solid #F6B93B;border-radius:22px;color:#F6B93B;font:600 14px/41px Nunito Sans;text-align:center', 'Download the ManageBac+ Guide', 6);
    s += b('mr pop', 614, 365, 132, 44, F + 'border-radius:22px;background:' + PUR + ';font:600 14.500px/44px Nunito Sans;text-align:center', 'Get a Demo →', 6);
    var quick = ['Create Unit Planner', 'Add Assessment Task', 'Create Discussion', 'Add Resources'], qh = '';
    s += b('mr', 137, 462, 826, 170, 'background:#fff;border-radius:10px 10px 0 0;box-shadow:0 -4px 22px rgba(60,10,70,.18)', '', 7);
    s += b('mr', 137, 462, 826, 36, F + 'display:flex;align-items:center;gap:12px;padding:0 14px;color:#2B2B3A;font:600 9.500px Nunito Sans;border-bottom:1px solid #E7E7EE', '<span>☰</span><svg width="22" height="22" viewBox="0 0 24 24" style="display:block;flex:none" aria-hidden="true"><defs><linearGradient id="fml" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8C24A"/><stop offset="1" stop-color="#F06BB0"/></linearGradient></defs><rect width="24" height="24" rx="3" fill="' + PUR + '"/><path d="M15.200 6.200c-3-.8-5.200.6-5.200 3.600V18M10 12.600h3.400" fill="none" stroke="url(#fml)" stroke-width="2.600" stroke-linecap="round"/></svg>Faria International School<span style="margin-left:auto;width:182px;height:20px;border:1px solid #D9D9E3;border-radius:4px;display:block"></span>', 8);
    s += b('mr', 192, 512, null, null, F + 'color:#2B2B3A', '<small style="font-size:9px;color:#7A7A8C">Thursday, November 07, 2024</small><br><b style="font-size:20px;letter-spacing:-.4px">Welcome, Sharon!</b>', 9);
    quick.forEach(function (q, k) { s += b('mr pop', 192 + k * 191, 558, 181, 40, F + 'background:#fff;border:1px solid #E7E7EE;border-radius:6px;font:700 9.500px/40px Nunito Sans;color:#2B2B3A;text-align:center', q + ' ⊕', 10 + k); });
    return s;
  }

  /* Kimy Kuky Cookies: versi modern */
  function kimyModern() {
    var F = 'font-family:Poppins,system-ui,sans-serif;';
    var s = bg(0, 0, W, H, 'background:#FBF6EE;' + F);
    s += b('mr fall', 18, 14, 62, 66, 'border:1.500px solid #B58B22;border-radius:14px;display:flex;align-items:center;justify-content:center;text-align:center;font:600 11px/1.1 Playfair Display,serif;color:#8A6A12;letter-spacing:1px', 'KIMY<br>KUKY', 0);
    ['Home', 'Kuky', 'About', 'Testimony', 'Article', 'Contact'].forEach(function (t, k) {
      s += b('mr fall', 516 + [0, 56, 112, 178, 266, 330][k], 30, null, null, F + 'font:500 12.500px/20px Poppins;letter-spacing:.5px;' + (k === 2 ? 'color:#8A6A12;border-bottom:2px solid #B58B22' : 'color:#4A4036'), t, 1 + k * .4);
    });
    s += b('mr fall', 902, 22, 92, 36, F + 'background:#fff;border-radius:10px;box-shadow:0 4px 14px rgba(74,64,54,.1);font:600 12px/36px Poppins;text-align:center;color:#4A4036', 'Account' + CHEV, 3);
    s += b('mr fall', 1010, 30, 70, 20, F + 'font:500 12px/20px Poppins;color:#4A4036', '🛒 0 items', 3);
    s += b('mr', 60, 122, null, null, F + 'font:600 12px Poppins;letter-spacing:4px;color:#B58B22', 'OUR STORY', 4);
    s += b('mr', 60, 148, 520, 80, 'font:700 76px/1 Playfair Display,serif;color:#8A6A12;letter-spacing:-1px', 'About', 5);
    s += b('mr', 60, 244, 460, 70, F + 'font:400 15px/1.7 Poppins;color:#5A4E42', 'Small-batch premium cookies, baked fresh and boxed to be gifted. Every flavour starts from real butter, real chocolate, and a lot of patience.', 6);
    s += b('mr pop', 640, 96, 400, 232, 'border-radius:140px 140px 20px 20px;background:url(assets/kimy-hero.webp) center/cover,linear-gradient(160deg,#F4D9B5,#D9A66A 60%,#9C6B3A);box-shadow:0 24px 50px rgba(120,80,30,.25)', '', 5);
    var tones = [['#F2E0E3', '#E8B9C2'], ['#E9DFD0', '#C9A57A'], ['#3E2F28', '#6B4E3D'], ['#F0C9D0', '#D98F9E'], ['#2B221E', '#5A4334'], ['#EFD2D6', '#C98C98'], ['#E5D5C0', '#B88A5C'], ['#F4E6D6', '#D7B58A'], ['#F5E2C8', '#D29A5A'], ['#3A2C25', '#7A5A44'], ['#E9D8C5', '#A9815A'], ['#F1D8DC', '#D49AA6']];
    tones.forEach(function (t, k) {
      var r = Math.floor(k / 4), c = k % 4;
      s += b('mr pop', 60 + c * 254, 352 + r * 130, 242, 118, 'border-radius:16px;background:radial-gradient(circle at 70% 30%,' + t[0] + ',' + t[1] + ');overflow:hidden', '<i style="position:absolute;left:34%;top:24%;width:30%;height:56%;border-radius:8px;background:' + (k % 3 === 2 ? '#2A1F1B' : '#F6D5DA') + ';rotate:' + (k % 2 ? 8 : -6) + 'deg;box-shadow:0 8px 16px rgba(0,0,0,.2)"></i>', 7 + r * 2 + c * .4);
    });
    return s;
  }

  /* Barik · Home & Interior: versi modern */
  function barikModern() {
    var F = 'font-family:Poppins,system-ui,sans-serif;';
    var s = bg(0, 0, W, H, 'background:#0B0B0C;' + F);
    s += b('mr fall', 56, 22, 96, 44, 'background:#fff;border-radius:8px;color:#111;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 16px/1 Poppins;letter-spacing:2px', 'barik<small style="font:500 5.500px Poppins;letter-spacing:.5px;margin-top:2px">HOME & INTERIOR</small>', 0);
    ['Home', 'About Us', 'Projects' + CHEV, 'Blog', 'Contact Us'].forEach(function (t, k) {
      s += b('mr fall', 566 + [0, 76, 168, 262, 318][k], 34, null, null, F + 'font:500 11.500px/20px Poppins;letter-spacing:1px;' + (k === 0 ? 'color:#5BC0EB;border-bottom:2px solid #5BC0EB' : 'color:#E5E5E5'), t, 1 + k * .4);
    });
    s += b('mr', 56, 132, null, null, F + 'font:500 12px Poppins;letter-spacing:7px;color:#9A9A9A', 'DESIGN INTERIOR', 3);
    s += b('mr', 52, 156, 520, 120, F + 'font:200 104px/1 Poppins;letter-spacing:10px', 'BARIK', 4);
    s += b('mr', 56, 290, 440, 90, F + 'font:400 14px/1.75 Poppins;color:#BDBDBD', 'PT. Berkah Insan Kreatif is a consultant for interior design, architecture, and interior &amp; exterior construction. Established in 2016 in Medan, North Sumatra.', 5);
    s += b('mr pop', 600, 70, 470, 330, 'border-radius:22px;overflow:hidden;background:url(assets/barik-hero.webp) center/cover,linear-gradient(135deg,#2B2A2A,#5E4B3C 55%,#1A1A1C);box-shadow:0 30px 60px rgba(0,0,0,.5)', '', 4);
    s += b('mr', 620, 350, null, null, F + 'padding:8px 16px;border-radius:12px;background:rgba(0,0,0,.65);backdrop-filter:blur(6px);font:500 11px Poppins', 'Pertamina Lubricants Office', 6);
    [['Residential', 'Rumah Tinggal'], ['Commercial', 'Perkantoran'], ['Public Area', 'Tempat Umum']].forEach(function (c, k) {
      s += b('mr pop', 56 + k * 340, 452, 324, 140, 'border-radius:18px;overflow:hidden;background:linear-gradient(0deg,rgba(0,0,0,.72),rgba(0,0,0,.05)),linear-gradient(' + (130 + k * 30) + 'deg,#3A3530,#8A7357 55%,#2A2622)', '<div style="position:absolute;left:22px;bottom:18px;' + F + '"><b style="font:300 26px/1 Poppins;letter-spacing:.5px">' + c[0] + '</b><br><span style="font-size:11px;letter-spacing:3px;color:#BDBDBD">' + c[1].toUpperCase() + '</span></div>', 7 + k);
    });
    return s;
  }

  /* Skill Factory */
  function skillFactory() {
    var F = 'font-family:Poppins,system-ui,sans-serif;';
    var G = 'linear-gradient(90deg,#4F2BD9,#A01FD0)';
    var s = bg(0, 0, W, H, 'background:#FAFAFC;' + F) + bg(0, 0, W, 68, 'background:#fff;box-shadow:0 4px 18px rgba(30,20,80,.08)');
    s += b('mr fall', 82, 14, 120, 42, 'display:flex;align-items:center;gap:6px', '<span style="width:38px;height:38px;border-radius:10px;border:3px solid #FFC800;background:#fff;color:#5B2FD6;font:800 18px/32px Poppins;text-align:center;display:block">S</span><b style="font:700 16px/.95 Poppins;color:#5B2FD6">Skill<br>Factory</b>', 0);
    [['Home', 673, 1], ['Program', 735, 0], ['Kontak', 807, 0], ['Blog', 868, 0]].forEach(function (l, k) {
      s += b('mr fall', l[1] - 40, 26, 80, 18, F + 'text-align:center;font:600 10px/18px Poppins;' + (l[2] ? 'color:#4F2BD9' : 'color:#8A8A98'), l[0], 1 + k * .4);
    });
    s += b('mr fall', 904, 17, 129, 37, F + 'border-radius:12px;background:' + G + ';font:600 10px/37px Poppins;text-align:center', 'Daftar Sekarang', 3);
    s += b('mr', 77, 136, null, null, F + 'font:600 18px Poppins;color:#5B2FD6', 'Peluang karier terbuka lebar', 3);
    s += b('mr', 77, 170, 520, 150, F + 'font:700 42px/48px Poppins;color:#17171F;letter-spacing:-.5px', 'Indonesia Kekurangan<br>Tenaga Programmer<br>Handal', 4);
    s += b('mr', 77, 338, null, null, F + 'font:600 14.500px Poppins;color:#17171F', 'Bangun Karir Sebagai Programmer', 5);
    s += b('mr pop', 77, 382, 140, 41, F + 'border-radius:12px;background:' + G + ';font:600 11px/41px Poppins;text-align:center', 'Mulai Sekarang', 6);
    s += b('mr pop', 786, 185, 168, 168, 'border-radius:50%;background:linear-gradient(160deg,#8D6BF2,#6544E0)', '', 5);
    s += b('mr pop', 761, 182, 100, 70, 'background:linear-gradient(160deg,#E86490,#F0A050);clip-path:polygon(40% 0,100% 100%,0 100%)', '', 6);
    s += b('mr pop', 715, 207, 64, 38, F + 'border-radius:6px;background:#E6E6EA;color:#555;font:700 20px/36px Poppins;text-align:center', '&lt;&gt;', 6);
    s += b('mr lid', 676, 306, 211, 117, 'border-radius:12px;background:#33303F', '<i style="position:absolute;left:-8px;top:14px;width:96px;height:9px;border-radius:5px;background:linear-gradient(90deg,#B000D8,rgba(176,0,216,0))"></i><i style="position:absolute;left:-12px;top:34px;width:140px;height:9px;border-radius:5px;background:linear-gradient(90deg,#8B16C9,rgba(139,22,201,0))"></i><i style="position:absolute;left:-8px;top:54px;width:110px;height:9px;border-radius:5px;background:linear-gradient(90deg,#B000D8,rgba(176,0,216,0))"></i>', 7);
    s += b('mr', 570, 423, 296, 14, 'border-radius:7px;background:linear-gradient(90deg,#8E8E96,#D8D8DC)', '', 7);
    s += bg(1033, 130, 66, 90, 'background:radial-gradient(circle,#C9B8F5 3px,transparent 3.500px) 0 0/16px 16px');
    s += b('mr pop', 56, 545, 94, 94, 'border-radius:50%;background:#FFC800', '', 8);
    s += b('mr', 77, 580, 700, 80, F + 'font:700 40px/48px Poppins;color:#17171F', 'Kenapa harus <span style="color:#5B2FD6">Jadi Programmer?</span>', 8);
    return s;
  }

  /* Yuk Belajar */
  function yukBelajar() {
    var F = 'font-family:Montserrat,Poppins,system-ui,sans-serif;';
    var s = bg(0, 0, W, H, 'background:radial-gradient(ellipse 60% 80% at 20% 30%,#FFF200,rgba(255,242,0,0) 70%),linear-gradient(160deg,#FFE000,#FFC400 60%,#FF9A1A);' + F);
    s += '<svg class="mb" style="left:0;top:0;width:' + W + 'px;height:' + H + 'px" viewBox="0 0 1100 619" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.500"><path d="M-10 300C200 330 400 420 520 -10"/><path d="M0 520C300 440 700 640 1110 270"/><path d="M340 619C520 480 900 560 1110 380"/></svg>';
    s += b('mr', 103, 28, null, null, F + 'font:700 28px/36px Montserrat;color:#2C2C3C', 'Hallo, Ganesha Putra 1', 0);
    s += b('mr', 103, 76, null, null, F + 'font:400 11px/20px Montserrat;color:#8A7A3A', 'Apa yang mau dipelajari hari ini', 1);
    s += b('mr pop', 324, 70, 36, 34, 'border-radius:8px;background:#fff;box-shadow:0 4px 10px rgba(0,0,0,.12);text-align:center;font-size:13px;line-height:34px', '⌕', 1);
    s += b('mr', 385, 76, null, null, F + 'font:500 12px/20px Montserrat;color:#8A7A3A', 'Filter : <b style="color:#2C2C3C;font-size:10.500px">SEMUA' + CHEV + '</b>', 1);
    s += b('mr pop', 780, 30, 160, 62, F + 'border-radius:10px;background:#fff;box-shadow:0 6px 16px rgba(0,0,0,.1);padding:8px 14px 8px 52px;font:400 10.500px/15px Montserrat;color:#555', '<span style="position:absolute;left:14px;top:12px;width:26px;height:34px;border-radius:50% 50% 4px 4px;background:#F4A000"></span>Point <b style="float:right">5</b><br>Level <b style="float:right">1</b><br>Tropi <b style="float:right">0</b>', 2);
    s += b('mr pop', 948, 38, 49, 49, 'border-radius:50%;background:linear-gradient(135deg,#7A5A44,#C9A27A);border:2px solid #fff', '', 2);
    [['Sajian Materi', 103, 91, 1], ['Activity Graph', 206, 97, 0], ['Activity History', 315, 102, 0]].forEach(function (c, k) {
      s += b('mr pop', c[1], 148, c[2], 28, F + 'border-radius:8px;font:600 10.500px/28px Montserrat;text-align:center;' + (c[3] ? 'background:#2F9BE0;color:#fff' : 'background:#fff;color:#444;border:1px solid #D8D8D0'), c[0], 3 + k * .4);
    });
    s += b('mr pop', 103, 193, 282, 215, 'border-radius:16px;background:#fff;box-shadow:0 10px 26px rgba(0,0,0,.14);overflow:hidden', '<div style="height:130px;background:#D9486E;position:relative"><svg viewBox="0 0 280 130" width="282" height="130" aria-hidden="true"><g fill="#3A3F66"><rect x="78" y="22" width="14" height="70"/><rect x="180" y="22" width="14" height="70"/><rect x="74" y="60" width="22" height="30"/><rect x="176" y="60" width="22" height="30"/><rect x="92" y="38" width="88" height="7"/><rect x="0" y="60" width="280" height="3" opacity=".5"/><rect x="74" y="88" width="22" height="22"/><rect x="176" y="88" width="22" height="22"/></g></svg></div><div style="padding:14px 14px 0;' + F + '"><b style="font:700 13px Montserrat;color:#2C2C3C">Campuran - Kelas X <span style="color:#8A8A98">✔</span></b><div style="display:flex;justify-content:space-between;font:400 9px Montserrat;color:#777;margin-top:14px"><span>Progress Soal</span><span>1 dari 8</span></div><div style="height:9px;border-radius:5px;background:#E5E5E5;margin-top:6px"><div style="width:13%;height:100%;border-radius:5px;background:#F0564A"></div></div></div>', 6);
    s += b('mr', 0, 426, W, 16, F + 'text-align:center;font:400 10px Montserrat;color:#3A3A2A', 'Akhir halaman', 8);
    return s;
  }

  /* Project TV: dashboard perangkat */
  function projectTV() {
    var F = 'font-family:Poppins,system-ui,sans-serif;';
    var s = bg(0, 0, W, H, 'background:#fff;' + F) + bg(0, 0, 46, H, 'background:#2D8CFF');
    for (var i = 0; i < 8; i++) s += b('mr fall', 14, 94 + i * 40, 18, 18, 'border:2px solid rgba(255,255,255,.85);border-radius:5px', '', i * .4);
    s += b('mr', 80, 38, null, null, F + 'font:600 19px Poppins;color:#8B8FA0', 'Dashboard', 1);
    s += b('mr', 80, 88, null, null, F + 'font:600 14px Poppins;color:#8B8FA0', 'Console Data', 2);
    var c1 = [['Online Equipment', 890], ['Offline Equipment', 0], ['Wifi', 180], ['Tcpip', 530], ['GPRS', 130], ['Home', 40], ['Out Side', 230], ['Alarm Cod', 10]];
    c1.forEach(function (c, k) { s += b('mr pop', 80 + k * 134, 112, 126, 52, F + 'border-radius:8px;background:#2D8CFF;padding:8px 8px;font:600 10px/1.2 Poppins', c[0] + '<br><span style="font:500 10px Poppins;line-height:22px">' + c[1] + '&nbsp;&nbsp;Devices</span>', 3 + k * .3); });
    s += b('mr', 80, 182, null, null, F + 'font:600 14px Poppins;color:#8B8FA0', 'Device Type', 4);
    ['Door Gate Host|100', 'Fire Video Host|130', 'Intelligent Host|790', 'Net Camera Host|180', 'Video Host|530'].forEach(function (c, k) {
      var t = c.split('|'); s += b('mr pop', 80 + k * 134, 206, 126, 52, F + 'border-radius:8px;background:#2D8CFF;padding:8px 8px;font:600 10px/1.2 Poppins', t[0] + '<br><span style="font:500 10px Poppins;line-height:22px">' + t[1] + '&nbsp;&nbsp;Devices</span>', 5 + k * .3);
    });
    s += b('mr', 80, 276, null, null, F + 'font:600 14px Poppins;color:#8B8FA0', 'Access Source Data', 6);
    s += b('mr', 425, 276, null, null, F + 'font:600 14px Poppins;color:#8B8FA0', 'Weekly Alert Statistics', 6);
    s += b('mr', 80, 304, 334, 184, 'border-radius:10px;background:#fff;box-shadow:0 2px 14px rgba(0,0,0,.08)', '', 7);
    s += b('mr pop', 128, 316, 152, 152, 'border-radius:50%;background:conic-gradient(#8DE04F 0 30.6%,#F08A2B 30.6% 43.1%,#E04B3A 43.1% 53.4%,#3FA2E8 53.4% 100%);rotate:-90deg', '', 8);
    s += b('mr', 330, 326, 80, 60, F + 'font:400 9px/17px Poppins;color:#555', '<span style="color:#8DE04F">●</span> WeChat<br><span style="color:#3FA2E8">●</span> Phone<br><span style="color:#F08A2B">●</span> PC Dekstop<br><span style="color:#E04B3A">●</span> Chrome', 8);
    s += b('mr', 425, 304, 656, 184, 'border-radius:10px;background:#fff;box-shadow:0 2px 14px rgba(0,0,0,.08)', '', 7);
    s += '<svg class="mr" style="left:440px;top:312px;width:630px;height:168px;--i:8" viewBox="0 0 630 168" fill="none"><defs><linearGradient id="tvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2D8CFF" stop-opacity=".35"/><stop offset="1" stop-color="#2D8CFF" stop-opacity=".02"/></linearGradient></defs><g stroke="#E6E9F0"><path d="M50 20H620M50 48H620M50 76H620M50 104H620M50 132H620"/></g><path d="M60 22C110 22 130 112 165 112S230 58 270 58S350 98 380 98S440 24 485 24S560 148 590 148V150H60Z" fill="url(#tvg)"/><path d="M60 22C110 22 130 112 165 112S230 58 270 58S350 98 380 98S440 24 485 24S560 148 590 148" stroke="#2D8CFF" stroke-width="2.500"/><g fill="#fff" stroke="#2D8CFF" stroke-width="2"><circle cx="60" cy="22" r="3.500"/><circle cx="165" cy="112" r="3.500"/><circle cx="270" cy="58" r="3.500"/><circle cx="380" cy="98" r="3.500"/><circle cx="485" cy="24" r="3.500"/><circle cx="590" cy="148" r="3.500"/></g></svg>';
    s += b('mr', 80, 506, null, null, F + 'font:600 14px Poppins;color:#8B8FA0', 'Alarm Info', 9);
    s += b('mr pop', 170, 504, 70, 26, F + 'border-radius:5px;background:#2D8CFF;font:500 10px/26px Poppins;text-align:center', 'Filter ▽', 9);
    s += b('mr', 80, 546, 1001, 80, F + 'border-radius:10px;background:#fff;box-shadow:0 2px 14px rgba(0,0,0,.08);color:#444;font:600 10.500px Poppins;padding:14px 16px', '<span style="display:grid;grid-template-columns:140px 130px 110px 170px 130px 120px 1fr">' + ['Device Name', 'Device ID', 'Fault Type', 'Alarm Time', 'Address', 'Contact', 'Telephone'].map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</span>', 10);
    return s;
  }

  /* Amoz mineral water */
  function amoz() {
    var F = 'font-family:Montserrat,Poppins,system-ui,sans-serif;';
    var s = bg(0, 0, W, H, 'background:#fff;' + F) + bg(0, 0, W, 528, 'background:linear-gradient(180deg,#0A84F8,#2F8CE8 14%,#2F8CE8)');
    s += b('mr fall', 176, 8, 64, 54, 'border-radius:50%;background:#fff;color:#0B4FA8;font:800 15px/54px Montserrat;text-align:center;box-shadow:0 4px 10px rgba(0,0,0,.18)', 'AMOZ', 0);
    [['Home', 335, 1], ['Products', 428, 0], ['Why Amoz?', 537, 0], ['Event', 637, 0], ['Blog', 716, 0], ['Contact', 801, 0]].forEach(function (l, k) {
      s += b('mr fall', l[1] - 50, 26, 100, 18, F + 'text-align:center;font:' + (l[2] ? 700 : 500) + ' 11.500px/18px Montserrat;' + (l[2] ? 'border-bottom:2px solid #fff;width:36px;margin-left:32px' : ''), l[0], 1 + k * .3);
    });
    s += b('mr', 207, 196, null, null, F + 'font:800 84px/1 Montserrat;letter-spacing:-2px', 'AMOZ', 3);
    s += b('mr', 0, 270, 474, 16, F + 'text-align:right;font:400 11px Montserrat', 'Mineral Water', 4);
    s += b('mr', 207, 285, null, null, F + 'font:400 24px/1.2 Montserrat', 'Sumber Mata Air Alami', 5);
    s += b('mr pop', 380, 324, 94, 22, F + 'border-radius:11px;background:#fff;color:#0B4FA8;font:500 11px/22px Montserrat;text-align:center', 'Why Amoz?', 6);
    s += b('mr pop', 540, 178, 262, 262, 'border-radius:50%;background:#fff;box-shadow:0 0 0 14px rgba(11,79,168,.18)', '', 4);
    s += b('mr pop', 568, 150, 120, 300, 'rotate:14deg', '<svg viewBox="0 0 120 300" width="120" height="300" aria-hidden="true" style="display:block;overflow:visible;filter:drop-shadow(0 14px 18px rgba(0,50,130,.3))"><defs><linearGradient id="amW" x1="0" x2="1"><stop offset="0" stop-color="#CFE9FB"/><stop offset=".35" stop-color="#F4FBFF"/><stop offset=".7" stop-color="#DDF0FC"/><stop offset="1" stop-color="#B7DCF4"/></linearGradient><linearGradient id="amC" x1="0" x2="1"><stop offset="0" stop-color="#1B63BC"/><stop offset=".5" stop-color="#3C93F0"/><stop offset="1" stop-color="#1B63BC"/></linearGradient><clipPath id="amB"><path d="M44 29C44 44 22 52 20 76V262C20 276 30 286 44 286H76C90 286 100 276 100 262V76C98 52 76 44 76 29Z"/></clipPath></defs><rect x="41" y="3" width="38" height="20" rx="4" fill="url(#amC)"/><path d="M47 6v14M53 6v14M59 6v14M65 6v14M71 6v14" stroke="#0F4C9A" stroke-opacity=".5" stroke-width="1.500"/><rect x="37" y="24" width="46" height="5" rx="2.500" fill="#BFE3FA"/><path d="M44 29C44 44 22 52 20 76V262C20 276 30 286 44 286H76C90 286 100 276 100 262V76C98 52 76 44 76 29Z" fill="url(#amW)" stroke="#9CCBEA" stroke-width="1.500"/><g clip-path="url(#amB)"><rect x="14" y="116" width="92" height="96" fill="#2B7FD8"/><path d="M14 150L40 122L58 144L74 128L106 160V212H14Z" fill="#fff" fill-opacity=".16"/><path d="M26 124L40 108L54 124Z M64 124L78 110L92 124Z" fill="#FFD84A" transform="translate(0 12)"/><text x="60" y="176" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="800" font-size="22" fill="#fff" letter-spacing="-.5">AMOZ</text><text x="60" y="190" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="600" font-size="6.500" fill="#DDF0FC" letter-spacing="1.500">MINERAL WATER</text><path d="M14 202C28 196 40 208 54 202S80 196 106 202V212H14Z" fill="#fff" fill-opacity=".35"/><path d="M20 244c26 9 54 9 80 0M20 258c26 9 54 9 80 0M20 272c26 9 54 9 80 0" stroke="#7FB8E0" stroke-opacity=".55" stroke-width="1.500" fill="none"/></g><path d="M28 80C27 130 27 200 28 250" stroke="#fff" stroke-opacity=".85" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M90 96C91 130 91 170 90 200" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round" fill="none"/></svg>', 5);
    s += b('mr', 694, 270, 150, 80, F + 'font:800 24px/.95 Montserrat;color:#0B3F9A', 'SUMBER<br>MATA AIR<br>ALAMI', 6);
    s += b('mr pop', 175, 579, 750, 40, 'border-radius:8px 8px 0 0;background:url(assets/amoz-waterfall.webp) center/cover,linear-gradient(180deg,#0A84F8,#1B7A4E 40%,#0E4A2E);box-shadow:0 8px 20px rgba(0,0,0,.2)', '<span style="display:block;text-align:center;font:400 17px/36px Montserrat">Sumber Mata Air Alami Yang di Kemas Secara Higienis</span>', 7);
    return s;
  }


  window.MOCKS = {
    'clarias-1.webp': { w: W, h: H, html: clariasHome },
    'stars-1.webp': { w: W, h: H, html: starsModern },
    'stars-2.webp': { w: W, h: H, html: starsRegistrasi },
    'stars-3.webp': { w: W, h: H, html: starsEMR },
    'kikt-1.webp': { w: W, h: H, html: ktieModern },
    'probis-1.webp': { w: W, h: H, html: probisModern },
    'faria-managebac.webp': { w: W, h: H, html: fariaMB },
    'kimy-1.webp': { w: W, h: H, html: kimyModern },
    'barik-1.webp': { w: W, h: H, html: barikModern },
    'sf-1.webp': { w: W, h: H, html: skillFactory },
    'yb-1.webp': { w: W, h: H, html: yukBelajar },
    'tv-1.webp': { w: W, h: H, html: projectTV },
    'amoz-1.webp': { w: W, h: H, html: amoz }
  };
})();
