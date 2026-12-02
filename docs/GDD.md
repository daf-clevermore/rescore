# Game Design Document (GDD): Rescore

## 1. Game Overview

| Atribut | Detail |
| :--- | :--- |
| **Judul** | *Rescore* (*Rewrite the score, reshape the script*) |
| **Genre** | Sports Strategy / Logic Puzzle |
| **Platform** | Web (Mobile-First Portrait & Desktop Browser via PWA), Deploy di Vercel |
| **Bahasa & Tema** | Bilingual (**EN** & **ID**) · **Dark Mode & Light Mode** |
| **Target Audience** | Fans sepak bola (penikmat klasemen, hitung-hitungan lolos grup, pemain FM/SofaScore) & penikmat *logic puzzle* |
| **Visual Style** | **Modern-Minimalist (Dark & Light Mode)** — Layout bersih, *sleek*, dan padat informasi ala aplikasi analitik skor modern dengan *micro-interaction* halus |

**Elevator Pitch:**
Pernah nggak lo mikir, *"Gimana caranya Timnas ranking 130-an bisa lolos dari grup neraka Piala Dunia?"* Di *Rescore*, lo jadi "sutradara skrip" sepak bola. Lo bebas ngatur skor pertandingan di sebuah turnamen demi memenuhi syarat tertentu, tapi setiap hasil yang melenceng dari realitas bakal ngebakar **Reality Cost** berdasarkan selisih ranking FIFA dan besarnya perubahan skor. Misi lo: cari kombinasi skor paling "realistis" biar skenario mustahil tetap tembus tanpa bikin *budget* jebol.

---

## 2. Core Gameplay Loop

1. **Briefing Skenario:** Pemain memilih dari **6 tingkat kesulitan** (*Beginner*, *Rookie*, *Skilled*, *Pro*, *Expert*, atau *Reality-Changer*) lalu membaca kondisi awal dan **Target Objective / Constraint** (beserta badge tier `B` / `I` / `A`).
2. **Manipulasi Skor:** Pemain menaik-turunkan skor (`+` / `-`) pada pertandingan yang tersedia. Semua pertandingan fase grup dimulai dari **skor asli *real life*** dengan biaya `0` Cost selama tidak diubah.
3. **Kalkulasi Real-Time:** Setiap klik langsung memperbarui tiga hal secara instan:
   * **Live Standings / Bracket:** Kolom `P, W, D, L, GD, Pts`, urutan klasemen, hingga bagan *knockout* (`R16 → QF → SF → Final`) bergeser otomatis.
   * **Reality Cost Meter:** *Budget* bertambah saat pertandingan diubah dari skor aslinya berdasarkan selisih ranking FIFA dan besarnya deviasi skor.
   * **Objective Tracker:** Indikator syarat menang menyala hijau/merah secara *live*.
4. **Optimasi (Puzzle Solving):** Jika target sudah tercapai tapi *Reality Cost* melebihi batas (*over-budget*), pemain harus memutar otak—mengubah laga yang aslinya tipis jauh lebih hemat daripada membalikkan kekalahan telak, atau memakai tombol reset per-laga (`↺`) untuk kembali ke `0` Cost.
5. **Lock In & Result:** Jika semua syarat terpenuhi dan *Reality Cost* masih di bawah batas maksimal, tombol **"Rewrite"** aktif. Pemain mendapat rating bintang (1–3 bintang), hadiah **Rescore Coins** untuk setiap peningkatan bintang, tombol **Share Result** anti-spoiler, serta popup rangkuman **Klasemen Akhir**, **Hasil Matchday**, dan **Hasil Knockout**. Jika mentok, pemain dapat memilih **Surrender** untuk langsung membuka kunci jawaban secara gratis (tanpa koin & tanpa bintang progres).

---

## 3. Core Mechanics & Rumus Matematika

### A. Sistem Reality Cost
Skor asli *real life* yang tidak diubah bernilai **$0$ Cost**. Ketika skor diubah, biaya satu pertandingan (`matchCost`) terdiri dari tiga komponen: **Upset Cost** (hasil dibanding ranking FIFA), **Margin Cost** (skor ekstrem), dan **History Shift Cost** (deviasi dari skor asli).

1. **Gap Ranking:**
   $$\Delta R = \text{Rank}_{\text{Tim B}} - \text{Rank}_{\text{Tim A}}$$
   *(Angka ranking lebih kecil berarti tim lebih kuat. Rank 1 = terkuat).*

2. **Upset Cost (Biaya Hasil Akhir):**
   * **Hasil Sesuai Prediksi** (Tim lebih kuat menang): $0$ poin.
   * **Hasil Imbang (Draw):** $\text{DrawCost} = \lfloor |\Delta R| \times 0.25 \rfloor$.
   * **Upset** (Tim lebih lemah menang): $\text{UpsetCost} = \lfloor |\Delta R| \times 0.6 \rfloor + 10$.
   * **Adu Penalti (Khusus Knockout Seri):** Jika pertandingan *knockout* berakhir imbang di waktu normal, pemain memilih pemenang adu penalti; biaya adu penalti lebih murah daripada menang di waktu normal bagi tim *underdog* ($\text{DrawCost} + \lfloor |\Delta R| \times 0.15 \rfloor + 5$).

3. **Margin & Anomaly Cost (Biaya Skor Ekstrem):**
   * Gol di atas 3 gol untuk satu tim kena pajak eksponensial (gol ke-4: $+5$, gol ke-5: $+12$, gol ke-6: $+21$, dst. dengan rumus tambahan per gol $k > 3$: $k(k + 4)$).
   * Selisih gol besar ($\text{GD} > 3$) oleh tim *underdog* mengalikan *Upset Cost* sebesar $1.5\times$ per gol tambahan di atas 3.

4. **History Shift Cost (Deviasi dari Skor Asli):**
   $$\text{HistoryShiftCost} = (|H_{\text{baru}} - H_{\text{asli}}| + |A_{\text{baru}} - A_{\text{asli}}|) \times 3$$

### B. Aturan Tie-Breaker Klasemen (Standar FIFA)
Urutan penentuan peringkat jika poin sama:
1. **Points (Pts)** — Menang = 3, Seri = 1, Kalah = 0.
2. **Goal Difference (GD)** — Selisih gol ($\text{GF} - \text{GA}$).
3. **Goals For (GF)** — Total gol dicetak.
4. **Head-to-Head (H2H)** — Hasil pertemuan langsung antar tim yang poinnya sama (mendukung 2 tim maupun *mini-league* 3+ tim).
5. **FIFA Ranking** — Sebagai *fallback* terakhir agar tidak pernah ada posisi ambigu.

---

## 4. Sistem 5 Tingkatan Constraint & 6 Mode Kesulitan

### A. Tingkatan Constraint
1. **Basic (`B`):** Posisi klasemen, jumlah poin, jumlah gol/kebobolan (termasuk dua tim sama-sama kebobolan), jumlah menang/tak terkalahkan, dan lolos/juara *knockout*.
2. **Intermediate (`I`):** Menang/seri/kalah melawan tim spesifik, selisih gol pada laga tertentu, selisih poin antar tim spesifik, tanpa skor `0-0`, *matchup* KO, selisih gol KO, dan adu penalti wajib.
3. **Advanced (`A`):** Ranking FIFA (juara grup rank terendah, urutan persis FIFA Rank, rank ganjil di posisi genap), konfederasi (batas maksimal babak, duel antar konfederasi di babak tertentu, final non-konfederasi), dan pengaruh grup terhadap jalur KO.
4. **Insane (`IN`) — *Future Update*:** Trivia umum non-sepak bola (jumlah penduduk, luas negara, warna bendera).
5. **Extreme (`EX`) — *Future Update*:** Trivia mendalam non-sepak bola (PDB, kekuatan mata uang, jumlah provinsi/subdivisi).

### B. 6 Mode Kesulitan (Konsisten per Grup)
Dalam skenario multi-grup, tingkatan *constraint* (`B / I / A`) berlaku **konsisten** di setiap grup aktif. Detail katalog lengkap skenario & semua `ObjectiveType` ada di [SCENARIOS_AND_CONSTRAINTS.md](./SCENARIOS_AND_CONSTRAINTS.md).

| Kesulitan | Struktur Turnamen | Pool Grup (`G`) | Pool Knockout (`KO`) |
| :--- | :--- | :--- | :--- |
| **Beginner** | 1 Grup (termasuk 6 tim / 30 laga *home-away*) | `1G+2B`, `1G+3B` | — |
| **Rookie** | 1–2 Grup | `1G+2B+1I`, `1G+3B+1I`, `2G+1B+1I`, `2G+2B+1I` | — |
| **Skilled** | 2–4 Grup | `2G+2B+2I`, `2G+3B+2I`, `3G+2B+1I`, `3G+2B+2I`, `4G+2B+1I` | — |
| **Pro** | Full 8 Grup (**3–5 Grup Aktif**, sisanya *locked*) + KO | `3G+2B+2I+1A`, `3G+3B+2I`, `4G+2B+2I`, `4G+3B+2I`, `4G+2B+1I+1A`, `5G+2B+2I`, `5G+2B+1I+1A` | `3B+1I`, `2B+2I`, `2B+1I+1A` |
| **Expert** | Full 8 Grup (Semua Aktif) + KO | `8G` × (`2B+1I+1A`, `1B+2I+1A`, `2B+2I+1A`, `3B+2I+1A`, `1B+3I+1A`) | `3B+1I`, `2B+1I+1A`, `2B+2I+1A` |
| **Reality-Changer** | Full 8 Grup (Semua Aktif) + KO | `8G` × (`1B+3I+2A`) | `1B+3I+2A` |

---

## 5. UI/UX, Game Juice & Fitur Bantuan

* **Layout Mobile-First (Portrait) & Desktop 2 Kolom:**
  * **Top Bar (Sticky):** Navigasi, Judul + **Tooltip** deskripsi lengkap, tombol **Auto-Resolve**, Undo/Redo (`Ctrl+Z`/`Ctrl+Y`), Reset ke skor asli, toggle suara, **Reality Cost Bar** (beserta tooltip ambang 1–3 bintang & animasi getar saat *over-budget*), serta **Objective Tracker** ber-badge `B`/`I`/`A` (dengan *collapsible panel* `"Semua Syarat"` untuk turnamen besar).
  * **Live Standings:** Menampilkan kolom `# | Tim | P | W | D | L | GD | Pts` dengan kode 3 huruf FIFA, bendera vektor `flag-icons`, indikator zona warna (Lolos / Playoff / Gugur), badge `Locked` untuk grup terkunci, dan animasi `layout` Framer Motion saat posisi bergeser.
  * **Match Center Padat:** Kartu pertandingan **1 baris horizontal** dalam grid 2 kolom dengan kode FIFA, tombol `-`/`+` *flat*, tombol reset per laga (`↺`), dan **Filter Tim Cepat** (otomatis tampil di grup > 6 laga dalam 1 grid 2 kolom padat + badge `MD`).
  * **Knockout View:** Mendukung babak `16 Besar → Perempat Final → Semi Final → Final` dengan filter babak dan pemilih pemenang adu penalti saat skor seri.
  * **Sticky CTA:** Tombol **"Ubah Takdir!"** yang membuka popup rangkuman 1–3 bintang + **Klasemen Akhir**, **Hasil Matchday**, dan **Knockout**.
* **Audio (Howler.js):** Suara *tick* halus saat ubah skor, *chime* saat *upset*, dan peluit wasit saat berhasil mengubah takdir.
* **Auto-Resolver & Ekonomi (`Koin Takdir`):** Fitur bantuan *auto-resolve* untuk menyelesaikan skenario secara optimal (gratis selama masa *development* via `economyConfig.isDevFreeMode`, disiapkan untuk sistem *in-game currency* / *store* di masa depan).

---

## 6. Tech Stack
* **Core:** Vite + React + TypeScript (`camelCase`)
* **Styling & Ikon:** Tailwind CSS v4 + `lucide-react` + `flag-icons`
* **Animasi:** Framer Motion (`layout` animations)
* **State & Persistence:** Zustand + Immer + `localStorage`
* **Audio:** Howler.js (WAV sintetis *offline-ready*)
* **Testing:** Vitest
