(() => {
  'use strict';

  const STORAGE_CHECKLIST_KEY = 'kost_samata_checklist_v1';
  const STORAGE_NOTES_KEY = 'kost_samata_catatan_v1';

  const ALL_FACILITIES = [
    'WiFi',
    'AC',
    'KM Dalam',
    'Kipas Angin',
    'Parkir Motor',
    'Dapur Bersama',
    'Listrik Termasuk'
  ];

  const TOTAL_CHECKLIST_ITEMS = CHECKLIST_SURVEI_GRUP.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  // State filter untuk halaman Daftar Kost
  const filterState = {
    hargaMax: 'semua',
    jarakMax: 'semua',
    fasilitas: new Set()
  };

  const appEl = document.getElementById('app');
  const desktopBadge = document.getElementById('desktopChecklistBadge');
  const mobileBadge = document.getElementById('mobileChecklistBadge');

  // Helper format Rupiah
  function formatRupiah(angka) {
    return 'Rp' + angka.toLocaleString('id-ID');
  }

  // Helper escape HTML agar aman
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Helper localStorage Checklist
  function loadCheckedSet() {
    try {
      const raw = localStorage.getItem(STORAGE_CHECKLIST_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveCheckedSet(set) {
    try {
      localStorage.setItem(STORAGE_CHECKLIST_KEY, JSON.stringify([...set]));
    } catch {
      // Abaikan jika penyimpanan dibatasi
    }
  }

  function loadNotes() {
    try {
      return localStorage.getItem(STORAGE_NOTES_KEY) || '';
    } catch {
      return '';
    }
  }

  function saveNotes(text) {
    try {
      localStorage.setItem(STORAGE_NOTES_KEY, text);
    } catch {
      // Abaikan jika penyimpanan dibatasi
    }
  }

  function updateChecklistBadges() {
    const count = loadCheckedSet().size;
    if (desktopBadge) desktopBadge.textContent = `${count}/${TOTAL_CHECKLIST_ITEMS}`;
    if (mobileBadge) mobileBadge.textContent = `(${count}/${TOTAL_CHECKLIST_ITEMS})`;
  }

  // Ikon SVG ringkas
  const ICON = {
    checkBadge: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"></path></svg>`,
    pin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"></path><circle cx="12" cy="11" r="2.2"></circle></svg>`,
    info: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>`,
    back: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>`,
    wa: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20l1.2-5.1A8.5 8.5 0 1 1 21 11.5z"></path><path d="M9.5 9.5c.3 1.7 1.8 3.2 3.5 3.5l1.2-1.1 2 1"></path></svg>`,
    checklist: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"></rect><path d="m8.5 12 2.5 2.5 4.5-5"></path></svg>`
  };

  function sampleBannerHTML() {
    return `
      <div class="sample-banner" role="note">
        ${ICON.info}
        <div>
          <strong>Data contoh:</strong> Seluruh informasi kost, pemilik, foto ilustrasi, dan nomor kontak di bawah ini dibuat sebagai data contoh untuk prototipe.
        </div>
      </div>
    `;
  }

  // Ambil daftar kost yang lolos filter
  function getFilteredKost() {
    return DAFTAR_KOST_TERVERIFIKASI.filter((kost) => {
      if (filterState.hargaMax !== 'semua' && kost.hargaBulanan > Number(filterState.hargaMax)) {
        return false;
      }
      if (filterState.jarakMax !== 'semua' && kost.jarakMeter > Number(filterState.jarakMax)) {
        return false;
      }
      for (const fas of filterState.fasilitas) {
        if (!kost.fasilitasUtama.includes(fas)) {
          return false;
        }
      }
      return true;
    });
  }

  // ---------- Render Halaman 1: Daftar Kost ----------
  function renderDaftar() {
    const jumlahDisembunyikan = DATA_KOST_MENTAH.length - DAFTAR_KOST_TERVERIFIKASI.length;

    appEl.innerHTML = `
      ${sampleBannerHTML()}

      <section class="page-intro">
        <h1>Cari kost di sekitar UIN Alauddin Makassar</h1>
        <p>Informasi harga, biaya tambahan, kondisi kamar, dan aturan kost dirangkum dengan jelas untuk memudahkan mahasiswa Kampus II Samata.</p>
        <div class="verified-summary">
          ${ICON.checkBadge}
          <span>Menampilkan ${DAFTAR_KOST_TERVERIFIKASI.length} kost dengan pemilik terverifikasi (simulasi)${jumlahDisembunyikan > 0 ? ` · ${jumlahDisembunyikan} kost belum terverifikasi disembunyikan` : ''}</span>
        </div>
      </section>

      <section class="filter-card" aria-label="Filter pencarian kost">
        <div class="filter-header">
          <h2>Filter Kost</h2>
          <button type="button" class="btn-link" id="resetFilterBtn">Reset filter</button>
        </div>

        <div class="filter-grid">
          <div class="field">
            <label for="filterHarga">Harga maksimal / bulan</label>
            <select id="filterHarga" class="select-input">
              <option value="semua" ${filterState.hargaMax === 'semua' ? 'selected' : ''}>Semua harga</option>
              <option value="600000" ${filterState.hargaMax === '600000' ? 'selected' : ''}>Maks. Rp600.000</option>
              <option value="800000" ${filterState.hargaMax === '800000' ? 'selected' : ''}>Maks. Rp800.000</option>
              <option value="1000000" ${filterState.hargaMax === '1000000' ? 'selected' : ''}>Maks. Rp1.000.000</option>
              <option value="1500000" ${filterState.hargaMax === '1500000' ? 'selected' : ''}>Maks. Rp1.500.000</option>
            </select>
          </div>

          <div class="field">
            <label for="filterJarak">Jarak ke kampus</label>
            <select id="filterJarak" class="select-input">
              <option value="semua" ${filterState.jarakMax === 'semua' ? 'selected' : ''}>Semua jarak</option>
              <option value="500" ${filterState.jarakMax === '500' ? 'selected' : ''}>≤ 500 m (jalan kaki dekat)</option>
              <option value="1000" ${filterState.jarakMax === '1000' ? 'selected' : ''}>≤ 1 km</option>
              <option value="2000" ${filterState.jarakMax === '2000' ? 'selected' : ''}>≤ 2 km</option>
            </select>
          </div>
        </div>

        <div class="field" style="margin-top: 12px;">
          <label>Fasilitas utama</label>
          <div class="chip-group" id="filterFasilitas">
            ${ALL_FACILITIES.map((fas) => {
              const active = filterState.fasilitas.has(fas) ? 'active' : '';
              return `<button type="button" class="chip-btn ${active}" data-fas="${esc(fas)}" aria-pressed="${active ? 'true' : 'false'}">${esc(fas)}</button>`;
            }).join('')}
          </div>
        </div>
      </section>

      <div class="results-bar">
        <span id="resultsCount"></span>
        <span>Data contoh</span>
      </div>

      <section id="kostListContainer" aria-live="polite"></section>
    `;

    document.getElementById('filterHarga').addEventListener('change', (e) => {
      filterState.hargaMax = e.target.value;
      renderKostCards();
    });

    document.getElementById('filterJarak').addEventListener('change', (e) => {
      filterState.jarakMax = e.target.value;
      renderKostCards();
    });

    document.getElementById('filterFasilitas').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-fas]');
      if (!btn) return;
      const fas = btn.dataset.fas;
      if (filterState.fasilitas.has(fas)) {
        filterState.fasilitas.delete(fas);
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      } else {
        filterState.fasilitas.add(fas);
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      }
      renderKostCards();
    });

    document.getElementById('resetFilterBtn').addEventListener('click', resetFilters);

    renderKostCards();
  }

  function resetFilters() {
    filterState.hargaMax = 'semua';
    filterState.jarakMax = 'semua';
    filterState.fasilitas.clear();
    renderDaftar();
  }

  function renderKostCards() {
    const hasil = getFilteredKost();
    const countEl = document.getElementById('resultsCount');
    const container = document.getElementById('kostListContainer');
    if (!countEl || !container) return;

    countEl.textContent = `Menampilkan ${hasil.length} dari ${DAFTAR_KOST_TERVERIFIKASI.length} kost terverifikasi`;

    if (hasil.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Tidak ada kost yang sesuai filter</h3>
          <p>Coba longgarkan batas harga, jarak ke kampus, atau kurangi pilihan fasilitas.</p>
          <button type="button" class="btn btn-primary" id="emptyResetBtn">Tampilkan semua kost</button>
        </div>
      `;
      document.getElementById('emptyResetBtn').addEventListener('click', resetFilters);
      return;
    }

    container.innerHTML = `
      <div class="kost-grid">
        ${hasil.map((kost) => `
          <article class="kost-card">
            <a href="#kost/${encodeURIComponent(kost.id)}" class="kost-media" aria-label="Lihat detail ${esc(kost.nama)}">
              <img src="${esc(kost.foto[0]?.src || '')}" alt="Foto kamar ${esc(kost.nama)}" loading="lazy" />
              <span class="badge-verified">${ICON.checkBadge} Terverifikasi</span>
              <span class="badge-category">${esc(kost.kategori)}</span>
            </a>

            <div class="kost-body">
              <div class="kost-title-row">
                <h3 class="kost-title">
                  <a href="#kost/${encodeURIComponent(kost.id)}">${esc(kost.nama)}</a>
                </h3>
                <div class="kost-distance">
                  ${ICON.pin}
                  <span>${esc(kost.jarakTeks)}</span>
                </div>
              </div>

              <div class="kost-price">
                ${formatRupiah(kost.hargaBulanan)} <span>/ bulan</span>
              </div>

              <div class="facility-pills" aria-label="Fasilitas utama">
                ${kost.fasilitasUtama.map((fas) => `<span class="pill">${esc(fas)}</span>`).join('')}
              </div>

              <div class="kost-card-footer">
                <span class="sample-tag">Data contoh</span>
                <a href="#kost/${encodeURIComponent(kost.id)}" class="btn btn-primary btn-sm">Lihat detail</a>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  // ---------- Render Halaman 2: Detail Kost ----------
  function renderDetail(id) {
    const kost = DAFTAR_KOST_TERVERIFIKASI.find((k) => k.id === id);

    if (!kost) {
      appEl.innerHTML = `
        <div class="empty-state">
          <h3>Kost tidak ditemukan</h3>
          <p>Kost mungkin belum terverifikasi atau tautan sudah berubah.</p>
          <a href="#daftar" class="btn btn-primary">Kembali ke Daftar Kost</a>
        </div>
      `;
      return;
    }

    const pesanWA = encodeURIComponent(
      `Halo ${kost.pemilik.nama.replace(/\s*\(Nama contoh\)/i, '')}, saya melihat ${kost.nama} di prototipe Kost Samata (data contoh). Apakah masih ada kamar kosong dan boleh menjadwalkan survei?`
    );
    const waUrl = `https://wa.me/${kost.pemilik.whatsapp}?text=${pesanWA}`;

    appEl.innerHTML = `
      <div class="back-row">
        <a href="#daftar" class="back-link">${ICON.back}<span>Kembali ke Daftar Kost</span></a>
        <span class="sample-tag">Data contoh</span>
      </div>

      <div class="detail-layout">
        <div class="detail-main">
          <!-- Header & Foto Kamar -->
          <article class="detail-hero">
            <div class="detail-photo-wrap">
              <img src="${esc(kost.foto[0]?.src || '')}" alt="Foto kamar ${esc(kost.nama)}" />
            </div>
            <div class="photo-meta">
              <span><strong>Foto:</strong> ${esc(kost.foto[0]?.label || 'Kamar')}</span>
              <span><strong>Diperbarui:</strong> ${esc(kost.tanggalPembaruan)}</span>
            </div>
            <div class="detail-header-body">
              <div class="detail-badges">
                <span class="inline-verified">${ICON.checkBadge} Pemilik Terverifikasi · ${esc(kost.tanggalVerifikasi)}</span>
                <span class="inline-category">Kost ${esc(kost.kategori)}</span>
              </div>
              <h1>${esc(kost.nama)}</h1>
              <p class="detail-location">${esc(kost.lokasi)}</p>
              <p class="detail-patokan">Patokan: ${esc(kost.patokan)}</p>
              <div class="detail-distance-pill">
                ${ICON.pin}
                <span>${esc(kost.jarakTeks)} dari Kampus II UIN Alauddin</span>
              </div>
            </div>
          </article>

          <!-- Harga & Biaya Tambahan -->
          <section class="section-card">
            <h2>Harga Sewa &amp; Biaya Tambahan</h2>
            <div class="price-highlight">
              <strong>${formatRupiah(kost.hargaBulanan)} / bulan</strong>
              <span><strong>Sistem pembayaran:</strong> ${esc(kost.sistemPembayaran)}</span>
            </div>
            <table class="cost-table" aria-label="Rincian biaya tambahan">
              <tbody>
                ${kost.biayaTambahan.map((b) => `
                  <tr>
                    <td class="cost-name">${esc(b.item)}</td>
                    <td>
                      <span class="status-pill ${b.status === 'Termasuk' ? 'status-included' : 'status-separate'}">
                        ${esc(b.status)}
                      </span>
                      <span class="cost-note">${esc(b.keterangan)}</span>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </section>

          <!-- Fasilitas, Kondisi Air & Sirkulasi Udara -->
          <section class="section-card">
            <h2>Fasilitas, Kondisi Air &amp; Sirkulasi Udara</h2>
            <div class="two-col-lists">
              <div>
                <h3 class="sub-heading">Fasilitas Kamar</h3>
                <ul class="clean-list">
                  ${kost.fasilitasKamar.map((item) => `<li>${esc(item)}</li>`).join('')}
                </ul>
              </div>
              <div>
                <h3 class="sub-heading">Fasilitas Kamar Mandi</h3>
                <ul class="clean-list">
                  ${kost.fasilitasKamarMandi.map((item) => `<li>${esc(item)}</li>`).join('')}
                </ul>
              </div>
            </div>
            <div class="info-blocks">
              <div class="info-box" style="grid-column: 1 / -1;">
                <strong>Kondisi Kos</strong>
                <p>${esc(kost.kondisiKos)}</p>
              </div>
              <div class="info-box">
                <strong>Kondisi Air</strong>
                <p>${esc(kost.kondisiAir)}</p>
              </div>
              <div class="info-box">
                <strong>Sirkulasi Udara</strong>
                <p>${esc(kost.sirkulasiUdara)}</p>
              </div>
            </div>
          </section>

          <!-- Aturan Kost -->
          <section class="section-card">
            <h2>Aturan Kost</h2>
            <div class="info-blocks">
              <div class="info-box">
                <strong>Jam Malam</strong>
                <p>${esc(kost.aturan.jamMalam)}</p>
              </div>
              <div class="info-box">
                <strong>Batas Bertamu</strong>
                <p>${esc(kost.aturan.batasBertamu)}</p>
              </div>
              <div class="info-box" style="grid-column: 1 / -1;">
                <strong>Kunjungan Pemilik ke Kamar</strong>
                <p>${esc(kost.aturan.kunjunganPemilik)}</p>
              </div>
            </div>
          </section>

          <!-- Keamanan & Riwayat -->
          <section class="section-card">
            <h2>Keamanan Lingkungan &amp; Riwayat</h2>
            <div class="info-blocks">
              <div class="info-box" style="grid-column: 1 / -1;">
                <strong>Keamanan Lingkungan</strong>
                <p>${esc(kost.keamanan)}</p>
              </div>
              <div class="info-box">
                <strong>Riwayat Banjir</strong>
                <p>${esc(kost.riwayatBanjir)}</p>
              </div>
              <div class="info-box">
                <strong>Riwayat Pencurian</strong>
                <p>${esc(kost.riwayatPencurian)}</p>
              </div>
            </div>
          </section>
        </div>

        <!-- Sidebar Kontak Pemilik & Jadwal Survei -->
        <aside class="detail-sidebar">
          <section class="section-card contact-card">
            <h2>Kontak Pemilik &amp; Survei</h2>
            <div class="owner-box">
              <strong>${esc(kost.pemilik.nama)}</strong>
              <span>WhatsApp: ${esc(kost.pemilik.teleponTampil)}</span>
            </div>
            <div class="info-box">
              <strong>Jadwal Survei</strong>
              <p>${esc(kost.pemilik.jadwalSurvei)}</p>
            </div>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-block">
              ${ICON.wa}
              <span>Hubungi via WhatsApp</span>
            </a>
            <a href="#checklist" class="btn btn-outline btn-block">
              ${ICON.checklist}
              <span>Buka Checklist Survei</span>
            </a>
            <p class="save-hint">
              Nomor WhatsApp di atas adalah nomor contoh untuk simulasi prototipe. Pastikan selalu melakukan survei langsung sebelum membayar.
            </p>
          </section>
        </aside>
      </div>
    `;
  }

  // ---------- Render Halaman 3: Checklist Survei ----------
  function renderChecklist() {
    const checkedSet = loadCheckedSet();
    const savedNotes = loadNotes();
    const persen = Math.round((checkedSet.size / TOTAL_CHECKLIST_ITEMS) * 100);

    appEl.innerHTML = `
      <section class="page-intro">
        <h1>Checklist Survei Kost</h1>
        <p>Gunakan daftar ini saat mengunjungi kost secara langsung agar tidak ada hal penting yang terlewat.</p>
      </section>

      <section class="progress-card" aria-label="Progres checklist survei">
        <div class="progress-top">
          <strong>Progres pengecekan</strong>
          <span id="checklistProgressText">${checkedSet.size}/${TOTAL_CHECKLIST_ITEMS} selesai (${persen}%)</span>
        </div>
        <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${TOTAL_CHECKLIST_ITEMS}" aria-valuenow="${checkedSet.size}" id="checklistProgressBar">
          <div class="progress-fill" id="checklistProgressFill" style="width: ${persen}%"></div>
        </div>
        <div class="progress-actions">
          <span>Tersimpan otomatis di perangkat ini.</span>
          <button type="button" class="btn-link" id="resetChecklistBtn">Reset checklist</button>
        </div>
      </section>

      ${CHECKLIST_SURVEI_GRUP.map((grup) => `
        <section class="checklist-group">
          <h2>${esc(grup.kategori)}</h2>
          ${grup.items.map((item) => {
            const isChecked = checkedSet.has(item.id);
            return `
              <label class="checklist-item ${isChecked ? 'done' : ''}">
                <input type="checkbox" data-check-id="${esc(item.id)}" ${isChecked ? 'checked' : ''} />
                <span>${esc(item.teks)}</span>
              </label>
            `;
          }).join('')}
        </section>
      `).join('')}

      <section class="section-card">
        <h2>Catatan Tambahan Survei</h2>
        <textarea
          id="surveyNotes"
          class="notes-textarea"
          placeholder="Tulis nama kost yang disukai, perbandingan harga, atau pertanyaan untuk pemilik..."
        >${esc(savedNotes)}</textarea>
        <p class="save-hint" id="notesSaveHint">Catatan tersimpan otomatis di browser Anda.</p>
      </section>
    `;

    // Event checkbox
    appEl.querySelectorAll('input[data-check-id]').forEach((checkbox) => {
      checkbox.addEventListener('change', (e) => {
        const current = loadCheckedSet();
        const id = e.target.dataset.checkId;
        const label = e.target.closest('.checklist-item');

        if (e.target.checked) {
          current.add(id);
          label.classList.add('done');
        } else {
          current.delete(id);
          label.classList.remove('done');
        }

        saveCheckedSet(current);
        updateChecklistProgressUI(current.size);
        updateChecklistBadges();
      });
    });

    // Reset checklist
    document.getElementById('resetChecklistBtn').addEventListener('click', () => {
      saveCheckedSet(new Set());
      updateChecklistBadges();
      renderChecklist();
    });

    // Catatan otomatis tersimpan
    const notesEl = document.getElementById('surveyNotes');
    const hintEl = document.getElementById('notesSaveHint');
    notesEl.addEventListener('input', () => {
      saveNotes(notesEl.value);
      hintEl.textContent = 'Catatan tersimpan di perangkat ini.';
    });
  }

  function updateChecklistProgressUI(count) {
    const persen = Math.round((count / TOTAL_CHECKLIST_ITEMS) * 100);
    const textEl = document.getElementById('checklistProgressText');
    const fillEl = document.getElementById('checklistProgressFill');
    const barEl = document.getElementById('checklistProgressBar');

    if (textEl) textEl.textContent = `${count}/${TOTAL_CHECKLIST_ITEMS} selesai (${persen}%)`;
    if (fillEl) fillEl.style.width = `${persen}%`;
    if (barEl) barEl.setAttribute('aria-valuenow', String(count));
  }

  // ---------- Routing Sederhana (Hash) ----------
  function setActiveNav(routeName) {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.classList.toggle('active', el.dataset.nav === routeName);
    });
  }

  function handleRoute() {
    const hash = (window.location.hash || '#daftar').replace(/^#/, '');

    if (hash.startsWith('kost/')) {
      const id = decodeURIComponent(hash.slice('kost/'.length));
      setActiveNav('daftar');
      renderDetail(id);
    } else if (hash === 'checklist') {
      setActiveNav('checklist');
      renderChecklist();
    } else {
      setActiveNav('daftar');
      renderDaftar();
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  window.addEventListener('hashchange', handleRoute);

  // Inisialisasi awal
  updateChecklistBadges();
  handleRoute();
})();
