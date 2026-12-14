/**
 * Developer API Documentation HTML Renderer
 * Hosted live on https://1stdev.link/docs
 */

export function renderDocsHtml(): string {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>1stdev.link Developer API — by 1stdev.space</title>
  <meta name="description" content="Dokumentasi resmi API 1stdev.link v1 untuk integrasi bot, shortlink, dan bio generator.">
  <meta name="theme-color" content="#f5f7f3">
  <link rel="canonical" href="https://1stdev.link/docs">
  <link rel="icon" type="image/png" href="/icon-192.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    :root {
      color-scheme: light;
      --bg: #f5f7f3;
      --card: #fff;
      --soft: #e8f0e9;
      --tx: #17362d;
      --tx2: #53675e;
      --tx3: #5c6e63;
      --ac: #18765d;
      --ink: #113e2e;
      --lime: #d4e99c;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: var(--bg);
      color: var(--tx);
      font-family: 'Inter', 'DM Sans', system-ui, -apple-system, sans-serif;
      font-size: 16px;
      line-height: 1.7;
      -webkit-font-smoothing: antialiased;
    }
    html { scroll-behavior: smooth; scroll-padding-top: 100px; }
    :focus-visible { outline: 3px solid #6c930d; outline-offset: 4px; }
    .mono { font-family: 'JetBrains Mono', monospace; }
    .container { width: min(100% - 40px, 960px); margin: 0 auto; min-width: 0; }
    .skip-link { position: absolute; top: -80px; left: 16px; z-index: 100; padding: 12px 16px; background: var(--ink); color: #fff; border-radius: 10px; }
    .skip-link:focus { top: 12px; }
    .site-head { position: sticky; top: 0; z-index: 10; background: rgba(255,255,255,.96); box-shadow: 0 1px 12px #193e2c06; }
    .head-inner { display: flex; align-items: center; justify-content: space-between; min-height: 76px; gap: 16px; }
    .brand { display: inline-flex; align-items: center; gap: 9px; color: var(--tx); font-size: 21px; font-weight: 700; letter-spacing: -.055em; white-space: nowrap; }
    .brand img { width: 32px; height: 32px; }
    .head-links, .footer-links { display: flex; align-items: center; gap: 16px; }
    .head-links a, .footer-links a { display: inline-flex; align-items: center; min-height: 44px; color: var(--tx2); font-size: 13px; font-weight: 600; }
    .docs-hero {
      padding: 52px 0 28px;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: var(--lime);
      color: var(--ink);
      font-size: 12px;
      font-weight: 600;
      padding: 5px 10px;
      border-radius: 6px;
      margin-bottom: 18px;
    }
    h1 { font-size: clamp(32px, 5vw, 52px); font-weight: 700; color: var(--tx); line-height: 1.08; letter-spacing: -.055em; margin-bottom: 18px; }
    .subtitle { color: var(--tx2); font-size: 16px; max-width: 68ch; }
    h2 { font-size: 24px; font-weight: 600; color: var(--tx); letter-spacing: -.035em; margin: 44px 0 18px; }
    h3 { font-size: 17px; font-weight: 600; color: var(--ac); margin: 24px 0 10px; }
    p, ul { color: var(--tx2); margin-bottom: 16px; }
    ul { padding-left: 20px; }
    li { margin-bottom: 6px; }
    a { color: var(--ac); text-decoration: none; }
    a:hover { text-decoration: underline; }
    .toc { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 32px; }
    .toc a { display: inline-flex; align-items: center; min-height: 44px; padding: 9px 14px; border-radius: 10px; background: var(--soft); color: var(--ink); font-size: 13px; font-weight: 600; }
    
    .ep {
      background: var(--card);
      border-radius: 16px;
      padding: clamp(18px, 3vw, 28px);
      margin-bottom: 20px;
      box-shadow: 0 8px 32px #193e2c09;
    }
    .ep-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
      flex-wrap: wrap;
    }
    .method {
      display: inline-block;
      font-size: 12px;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 4px;
      font-family: 'JetBrains Mono', monospace;
    }
    .method.get { background: #e7eff4; color: #165879; }
    .method.post { background: #e6f1e6; color: #235e39; }
    .method.put { background: #f4efd8; color: #675013; }
    .method.patch { background: #efeaf5; color: #634484; }
    .method.delete { background: #faece7; color: #aa3c32; }
    .path { font-family: 'JetBrains Mono', monospace; font-size: 14px; font-weight: 600; color: var(--tx); overflow-wrap: anywhere; }
    .auth-badge {
      font-size: 12px;
      color: var(--tx3);
      background: var(--soft);
      padding: 2px 8px;
      border-radius: 4px;
      margin-left: auto;
    }

    pre {
      background: var(--ink);
      padding: 20px;
      border-radius: 12px;
      overflow-x: auto;
      font-family: 'JetBrains Mono', monospace;
      font-size: 13px;
      color: #edf4e9;
      margin: 12px 0;
    }
    .table-wrap { overflow-x: auto; background: var(--card); border-radius: 16px; padding: 8px; }
    table {
      width: 100%;
      min-width: 520px;
      border-collapse: collapse;
      margin: 16px 0;
      font-size: 14px;
    }
    th, td {
      padding: 10px 12px;
      text-align: left;
      box-shadow: 0 1px 0 #17362d12;
    }
    th { color: var(--tx3); font-weight: 600; }
    td { color: var(--tx2); }
    code { font-family: 'JetBrains Mono', monospace; color: var(--ac); font-size: 13px; background: var(--soft); padding: 2px 6px; border-radius: 4px; }
    .site-footer { margin-top: 64px; padding: 24px 0; background: #fff; color: var(--tx2); font-size: 13px; }
    .footer-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
    @media (max-width: 540px) {
      .container { width: calc(100% - 32px); }
      .head-inner { min-height: 68px; gap: 10px; flex-wrap: wrap; padding-block: 10px; }
      .brand { font-size: 19px; }
      .head-links { gap: 12px; }
      .head-links a { font-size: 12px; }
      .docs-hero { padding-top: 32px; }
      .auth-badge { margin-left: 0; }
      .ep-header { gap: 9px; }
      pre { padding: 16px; }
      .footer-inner { align-items: flex-start; flex-direction: column; }
    }
    @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
  </style>
</head>
<body>
  <a class="skip-link" href="#content">Langsung ke isi</a>
  <header class="site-head"><div class="container head-inner">
    <a class="brand" href="/" aria-label="1stdev.link — Beranda"><img src="/icon-192.png" alt="" width="32" height="32">1stdev.link</a>
    <nav class="head-links" aria-label="Navigasi situs"><a href="/">Beranda</a><a href="/privacy?lang=id">Privasi</a><a href="/terms?lang=id">Ketentuan</a></nav>
  </div></header>
  <main class="container" id="content">
    <header class="docs-hero">
      <div class="badge">Dokumentasi API</div>
      <h1>1stdev.link Developer API</h1>
      <div class="subtitle">Dokumentasi integrasi resmi untuk shortlink, bio profil, dan sistem otomasi di <strong>1stdev.link</strong></div>
    </header>
    <nav class="toc" aria-label="Daftar isi dokumentasi"><a href="#authentication">Autentikasi</a><a href="#endpoints">Endpoint</a><a href="#blocks">Tipe blok</a><a href="#example">Contoh cURL</a></nav>

    <h2 id="authentication">1. Autentikasi</h2>
    <p>Sertakan API Key atau Token Anda pada setiap permintaan API yang membutuhkan hak akses:</p>
    <pre>Authorization: Bearer &lt;api_key_atau_token&gt;
# Atau
X-API-Key: &lt;api_key&gt;</pre>
    <p>API Key dapat ditemukan di Dashboard menu <strong>Akun &gt; Pengembang &gt; Kunci API</strong>.</p>

    <h2 id="endpoints">2. Endpoint Utama</h2>

    <div class="ep">
      <div class="ep-header">
        <span class="method post">POST</span>
        <span class="path">/api/links</span>
        <span class="auth-badge">Wajib API Key</span>
      </div>
      <p>Buat tautan pendek baru atau tambahkan blok ke halaman profil bio.</p>
      <h3>Permintaan:</h3>
      <pre>POST /api/links
Content-Type: application/json

{
  "title": "Katalog Menu Kopi",
  "destination_url": "https://1stdev.space/fitur",
  "slug": "katalog-kopi",
  "is_bio_entry": true,
  "block_type": "featured"
}</pre>
      <h3>Respon (201 Created):</h3>
      <pre>{
  "status": "success",
  "data": {
    "id": "lnk_9a8b7c6d5e",
    "slug": "katalog-kopi",
    "short_url": "https://1stdev.link/katalog-kopi",
    "destination_url": "https://1stdev.space/fitur",
    "title": "Katalog Menu Kopi",
    "is_bio_entry": 1,
    "block_type": "featured",
    "clicks": 0
  }
}</pre>
    </div>

    <div class="ep">
      <div class="ep-header">
        <span class="method get">GET</span>
        <span class="path">/api/links</span>
        <span class="auth-badge">Wajib API Key</span>
      </div>
      <p>Ambil seluruh daftar link dan blok bio milik pengguna aktif.</p>
      <h3>Respon (200 OK):</h3>
      <pre>{
  "status": "success",
  "data": [
    {
      "id": "lnk_9a8b7c6d5e",
      "slug": "katalog-kopi",
      "short_url": "https://1stdev.link/katalog-kopi",
      "destination_url": "https://1stdev.space/fitur",
      "title": "Katalog Menu Kopi",
      "is_bio_entry": 1,
      "block_type": "featured",
      "clicks": 42
    }
  ]
}</pre>
    </div>

    <div class="ep">
      <div class="ep-header">
        <span class="method patch">PATCH</span>
        <span class="path">/api/links/{id}</span>
        <span class="auth-badge">Wajib API Key</span>
      </div>
      <p>Perbarui judul, URL tujuan, status aktif, atau tipe blok.</p>
    </div>

    <div class="ep">
      <div class="ep-header">
        <span class="method delete">DELETE</span>
        <span class="path">/api/links/{id}</span>
        <span class="auth-badge">Wajib API Key</span>
      </div>
      <p>Hapus tautan dan bersihkan cache KV secara instan.</p>
    </div>

    <div class="ep">
      <div class="ep-header">
        <span class="method get">GET</span>
        <span class="path">/api/links/{id}/analytics</span>
        <span class="auth-badge">Wajib API Key</span>
      </div>
      <p>Ambil metrik total klik, grafik kunjungan 30 hari, dan distribusi negara pengunjung.</p>
    </div>

    <div class="ep">
      <div class="ep-header">
        <span class="method put">PUT</span>
        <span class="path">/api/bio-profile</span>
        <span class="auth-badge">Wajib API Key</span>
      </div>
      <p>Simpan konfigurasi profil bio (display name, handle, bio, avatar, tema, dan efek kartu).</p>
    </div>

    <h2 id="blocks">3. Tipe Blok Bio (block_type)</h2>
    <div class="table-wrap" tabindex="0" role="region" aria-label="Tipe blok bio">
    <table>
      <thead>
        <tr>
          <th>Tipe</th>
          <th>Keterangan</th>
          <th>Destination URL</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>link</code></td>
          <td>Tombol link biasa</td>
          <td>URL https://...</td>
        </tr>
        <tr>
          <td><code>featured</code></td>
          <td>Tombol sorotan warna emas 1stdev</td>
          <td>URL https://...</td>
        </tr>
        <tr>
          <td><code>header</code></td>
          <td>Judul seksi / kategori</td>
          <td><code>#</code></td>
        </tr>
        <tr>
          <td><code>text</code></td>
          <td>Paragraf catatan / info</td>
          <td><code>#</code></td>
        </tr>
        <tr>
          <td><code>divider</code></td>
          <td>Garis pemisah visual</td>
          <td><code>#</code></td>
        </tr>
        <tr>
          <td><code>whatsapp</code></td>
          <td>Tombol WhatsApp instan</td>
          <td><code>https://wa.me/...</code></td>
        </tr>
      </tbody>
    </table>
    </div>

    <h2 id="example">4. Contoh cURL</h2>
    <pre>curl -X POST https://1stdev.link/api/links \\
  -H "Authorization: Bearer &lt;API_KEY&gt;" \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "Daftar Outlet",
    "destination_url": "https://1stdev.space/jelajah",
    "is_bio_entry": true
  }'</pre>

  </main>
  <footer class="site-footer"><div class="container footer-inner">
    <span>© 2026 1stdev.link · by 1stdev.space</span>
    <nav class="footer-links" aria-label="Tautan dokumentasi"><a href="/">Beranda</a><a href="/privacy?lang=id">Privasi</a><a href="/terms?lang=id">Ketentuan</a></nav>
  </div></footer>
</body>
</html>`;
}
