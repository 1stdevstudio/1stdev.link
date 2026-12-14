import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  Globe2,
  Layers3,
  Link2,
  LoaderCircle,
  Plus,
  QrCode,
  Share2,
  ShoppingBag,
  Sparkles,
  Store,
  User,
} from 'lucide-react';
import { useI18n } from '../i18n/context';
import { BrandMark } from './brand/BrandMark';
import { SiteHeader } from './navigation/SiteHeader';
import './LandingPage.css';

type PagePurpose = 'creator' | 'business' | 'affiliate';

interface LandingPageProps {
  onStart: (goal: 'profile' | 'links', purpose?: PagePurpose) => void;
  onOpenLogin: () => void;
  onOpenLegal: (tab: 'terms' | 'privacy') => void;
  loading?: boolean;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStart,
  onOpenLogin,
  onOpenLegal,
  loading = false,
}) => {
  const { tx } = useI18n();
  const [startingChoice, setStartingChoice] = useState<PagePurpose | 'links' | null>(null);

  const start = (goal: 'profile' | 'links', purpose?: PagePurpose) => {
    if (loading) return;
    setStartingChoice(goal === 'links' ? 'links' : purpose || 'creator');
    onStart(goal, purpose);
  };

  const openLegal = (event: React.MouseEvent<HTMLAnchorElement>, tab: 'terms' | 'privacy') => {
    // Keep direct routes available to crawlers, new tabs, and browsers without JavaScript.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onOpenLegal(tab);
  };

  const audiences: {
    id: PagePurpose;
    title: string;
    description: string;
    action: string;
    icon: React.ElementType;
  }[] = [
    {
      id: 'creator',
      title: tx('Kreator', 'Creator'),
      description: tx('Karya, portofolio, kanal sosial, dan kontak kerja sama.', 'Your work, portfolio, social channels, and collaboration details.'),
      action: tx('Buat halaman kreator', 'Create a creator page'),
      icon: Sparkles,
    },
    {
      id: 'business',
      title: tx('Usaha / UMKM', 'Small business'),
      description: tx('Katalog, jam buka, lokasi, dan kontak usaha dalam satu tempat.', 'Your catalog, opening hours, location, and business contact in one place.'),
      action: tx('Buat halaman usaha', 'Create a business page'),
      icon: Store,
    },
    {
      id: 'affiliate',
      title: tx('Afiliasi', 'Affiliate'),
      description: tx('Produk pilihan, rekomendasi, dan tautan belanja yang tertata.', 'Curated products, recommendations, and organized shopping links.'),
      action: tx('Buat halaman afiliasi', 'Create an affiliate page'),
      icon: ShoppingBag,
    },
  ];

  const steps = [
    {
      icon: User,
      title: tx('Buat terasa milikmu', 'Make it your own'),
      description: tx('Mulai dari nama, cerita singkat, dan tampilan pilihan.', 'Start with your name, a short introduction, and a style you like.'),
    },
    {
      icon: Plus,
      title: tx('Tambahkan hal penting', 'Add what matters'),
      description: tx('Susun tautan, katalog, dan kontak. Lihat hasilnya saat mengedit.', 'Arrange your links, catalog, and contact details. Preview as you edit.'),
    },
    {
      icon: Share2,
      title: tx('Bagikan ke mana saja', 'Share it anywhere'),
      description: tx('Salin alamat halaman ke bio media sosial atau gunakan QR di materi cetak.', 'Add your page to your social bio or use a QR code on printed materials.'),
    },
  ];

  const features = [
    {
      icon: Layers3,
      title: tx('Link bio gratis untuk Instagram dan TikTok', 'Free link in bio for Instagram and TikTok'),
      description: tx('Kumpulkan portofolio, video, media sosial, dan kontak WhatsApp di satu halaman publik yang bisa kamu atur.', 'Bring your portfolio, videos, social profiles, and WhatsApp contact together on a public page you can customize.'),
    },
    {
      icon: BarChart3,
      title: tx('Link pendek gratis dengan statistik klik', 'Free short links with click statistics'),
      description: tx('Ringkas URL panjang dan lihat agregat klik per hari serta negara. Kamu bisa membuat shortlink tanpa mengatur halaman bio.', 'Shorten long URLs and see aggregate clicks by day and country. Create short links without setting up a bio page.'),
    },
    {
      icon: Store,
      title: tx('Katalog online sederhana untuk UMKM', 'A simple online catalog for small businesses'),
      description: tx('Tampilkan produk atau layanan, jam operasional, dan lokasi. Pengunjung bisa melanjutkan percakapan lewat WhatsApp.', 'Show your products or services, opening hours, and location. Visitors can continue the conversation on WhatsApp.'),
    },
    {
      icon: QrCode,
      title: tx('QR Code untuk halaman dan link', 'QR codes for your page and links'),
      description: tx('Sesuaikan tampilan QR, lalu unduh untuk kemasan, poster, kartu nama, atau meja usaha.', 'Customize a QR code and download it for packaging, posters, business cards, or your counter.'),
    },
  ];

  const faqs = [
    {
      question: tx('Perlu membuat akun terlebih dahulu?', 'Do I need to sign up first?'),
      answer: tx('Kamu bisa mulai sebagai tamu. Simpan akun dengan email agar halaman dan linkmu bisa dikelola kembali dari perangkat lain.', 'You can start as a guest. Save your account with an email address so you can manage your page and links from another device.'),
    },
    {
      question: tx('Apakah 1stdev.link gratis?', 'Is 1stdev.link free?'),
      answer: tx('Ya. Kamu bisa membuat halaman bio, link pendek, dan QR tanpa kartu kredit. Halaman publik tidak menampilkan iklan.', 'Yes. Create a bio page, short links, and QR codes without a credit card. Public pages do not display ads.'),
    },
    {
      question: tx('Bisa hanya membuat link pendek?', 'Can I just shorten a link?'),
      answer: tx('Bisa. Pilih Pendekkan link untuk langsung mengelola tautan, tanpa perlu mengatur halaman bio terlebih dahulu.', 'Yes. Choose Shorten a link to manage URLs directly, without setting up a bio page first.'),
    },
    {
      question: tx('Bagaimana perubahan disimpan?', 'How are changes saved?'),
      answer: tx('Editor menyimpan perubahan secara otomatis. Periksa status penyimpanan sebelum menutup halaman. Jika penyimpanan gagal, gunakan tombol coba lagi di editor.', 'The editor saves changes automatically. Check the save status before closing the page. If saving fails, use the retry button in the editor.'),
    },
    {
      question: tx('Apa yang dihitung dalam statistik?', 'What do the statistics measure?'),
      answer: tx('Statistik merangkum klik shortlink menurut hari dan negara, dengan tanggal UTC. Klik bukan jumlah orang unik, chat terkirim, atau penjualan.', 'Statistics summarize short-link clicks by day and country, using UTC dates. Clicks are not unique people, messages sent, or sales.'),
    },
  ];

  const startingProfile = loading && startingChoice === 'creator';
  const startingLinks = loading && startingChoice === 'links';

  return (
    <div id="welcome" className="link-landing">
      <a className="ll-skip" href="#landing-main">{tx('Lewati ke konten', 'Skip to content')}</a>
      <div className="ll-wrap ll-page-header">
        <SiteHeader onOpenLogin={onOpenLogin} />
      </div>

      <main id="landing-main" tabIndex={-1}>
        <section className="ll-wrap ll-hero" aria-labelledby="start-title">
          <div className="ll-hero-copy">
            <p className="ll-kicker">{tx('Ruang kecil. Kemungkinan besar.', 'A little space. A lot of possibility.')}</p>
            <h1 id="start-title" className="ll-hero-title">
              {tx('Karya, toko,', 'Your work, shop,')}{' '}<br />
              {tx('dan ceritamu.', 'and your story.')}{' '}
              <span>{tx('Dalam satu link.', 'All in one link.')}</span>
            </h1>
            <p className="ll-hero-description">
              {tx('Satukan tautan, katalog, dan kontak dalam halaman yang terasa milikmu. Siap dibagikan ke mana saja.', 'Bring your links, catalog, and contact details together on a page that feels like you. Ready to share anywhere.')}
            </p>
            <div className="ll-hero-actions">
              <button
                type="button"
                className="ll-button ll-button-primary"
                disabled={loading}
                aria-busy={startingProfile}
                onClick={() => start('profile', 'creator')}
              >
                {startingProfile ? <LoaderCircle size={18} className="ll-spinner" aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
                {startingProfile ? tx('Menyiapkan halaman…', 'Setting up your page…') : tx('Buat halaman gratis', 'Create your free page')}
              </button>
              <button
                type="button"
                className="ll-button ll-button-secondary"
                disabled={loading}
                aria-busy={startingLinks}
                onClick={() => start('links')}
              >
                {startingLinks ? <LoaderCircle size={18} className="ll-spinner" aria-hidden="true" /> : <Link2 size={18} aria-hidden="true" />}
                {startingLinks ? tx('Menyiapkan…', 'Setting up…') : tx('Pendekkan link', 'Shorten a link')}
              </button>
            </div>
            <ul className="ll-assurance" aria-label={tx('Keunggulan layanan', 'Service benefits')}>
              <li><Check size={15} aria-hidden="true" />{tx('Mulai tanpa daftar', 'Start without signing up')}</li>
              <li><Check size={15} aria-hidden="true" />{tx('Tanpa iklan', 'Ad-free')}</li>
            </ul>
          </div>

          <figure id="landing-example" className="ll-visual">
            <figcaption className="ll-demo-caption">{tx('Contoh halaman kreator', 'Example creator page')}</figcaption>
            <div className="ll-preview">
              <div className="ll-preview-cover" aria-hidden="true">
                <span>Ruang<br />Rupa.</span>
                <small>{tx('Karya, ide, dan cerita.', 'Work, ideas, and stories.')}</small>
              </div>
              <div className="ll-preview-avatar" aria-hidden="true">RR</div>
              <div className="ll-preview-body">
                <strong className="ll-preview-name">Ruang Rupa</strong>
                <span className="ll-preview-handle">@ruangrupa</span>
                <p>{tx('Studio kecil. Ide yang terus tumbuh. Karya, cerita, dan hal-hal yang kami sukai.', 'A small studio. Ideas that keep growing. Work, stories, and the things we love.')}</p>
                <div className="ll-preview-links" aria-label={tx('Contoh isi halaman', 'Example page content')}>
                  <span className="ll-preview-link"><Layers3 size={16} aria-hidden="true" /><span>{tx('Lihat karya terbaru', 'See our latest work')}</span><ArrowUpRight size={16} aria-hidden="true" /></span>
                  <span className="ll-preview-link"><ShoppingBag size={16} aria-hidden="true" /><span>{tx('Katalog pilihan', 'Selected products')}</span><ArrowUpRight size={16} aria-hidden="true" /></span>
                  <span className="ll-preview-link"><Link2 size={16} aria-hidden="true" /><span>{tx('Mari berkolaborasi', 'Work with us')}</span><ArrowUpRight size={16} aria-hidden="true" /></span>
                </div>
                <div className="ll-demo-address"><Globe2 size={13} aria-hidden="true" /><span>1stdev.link/@ruangrupa</span></div>
              </div>
            </div>
            <p className="ll-demo-disclaimer">{tx('Ilustrasi halaman, bukan akun pengguna.', 'Page illustration, not a real user account.')}</p>
          </figure>
        </section>

        <section className="ll-audience-band" id="start-goals" aria-labelledby="ll-audience-title">
          <div className="ll-wrap ll-audience">
            <div className="ll-section-intro">
              <p className="ll-kicker">{tx('Dibuat untuk caramu berkarya', 'Built for the way you create')}</p>
              <h2 id="ll-audience-title">{tx('Mulai dari yang kamu butuhkan.', 'Start with what you need.')}</h2>
              <p>{tx('Pilih tujuan halamanmu. Isi dan tampilannya bisa kamu sesuaikan di editor.', 'Choose a purpose for your page. Customize its content and style in the editor.')}</p>
            </div>
            <div className="ll-audience-options" role="group" aria-label={tx('Buat halaman sesuai kebutuhan', 'Create a page for your needs')}>
              {audiences.map(({ id, title, description, action, icon: Icon }) => {
                const busy = loading && startingChoice === id;
                return (
                  <button
                    key={id}
                    type="button"
                    className="ll-audience-choice"
                    disabled={loading}
                    aria-label={action}
                    aria-busy={busy}
                    onClick={() => start('profile', id)}
                  >
                    <Icon size={25} strokeWidth={1.7} aria-hidden="true" />
                    <span className="ll-audience-copy"><strong>{title}</strong><span>{description}</span></span>
                    <span className="ll-audience-action">
                      {busy ? tx('Menyiapkan…', 'Setting up…') : tx('Mulai halaman', 'Start your page')}
                      {busy ? <LoaderCircle size={17} className="ll-spinner" aria-hidden="true" /> : <ArrowUpRight size={17} aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="ll-wrap ll-how" aria-labelledby="ll-how-title">
          <div className="ll-section-intro">
            <p className="ll-kicker">{tx('Dari ide ke halaman', 'From an idea to your page')}</p>
            <h2 id="ll-how-title">{tx('Tidak perlu mulai dari kanvas kosong.', 'You do not have to start from scratch.')}</h2>
            <p>{tx('Isi yang penting, lihat hasilnya, lalu bagikan. Pengaturan detail bisa menyusul.', 'Add the essentials, see how they look, and share. The finer details can come later.')}</p>
          </div>
          <ol className="ll-steps">
            {steps.map(({ icon: Icon, title, description }) => (
              <li key={title}>
                <span className="ll-step-icon"><Icon size={21} strokeWidth={1.7} aria-hidden="true" /></span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="ll-features-band" id="start-highlights" aria-labelledby="ll-features-title">
          <div className="ll-wrap ll-features" id="panduan">
            <div className="ll-section-intro">
              <p className="ll-kicker">{tx('Satu tempat untuk hal penting', 'One place for what matters')}</p>
              <h2 id="ll-features-title">{tx('Satu halaman untuk berkarya dan menjalankan usaha.', 'One page for your work and business.')}</h2>
            </div>
            <div className="ll-features-grid start-seo-grid">
              {features.map(({ icon: Icon, title, description }) => (
                <article key={title}>
                  <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ll-wrap ll-faq" aria-labelledby="ll-faq-title">
          <div className="ll-section-intro">
            <p className="ll-kicker">{tx('Sebelum mulai', 'Before you start')}</p>
            <h2 id="ll-faq-title">{tx('Yang mungkin ingin kamu tahu.', 'A few things you might want to know.')}</h2>
            <p>{tx('Sudah punya halaman? Masuk untuk melanjutkan dari tempat terakhir.', 'Already have a page? Log in and pick up where you left off.')}</p>
            <button type="button" className="ll-text-action" onClick={onOpenLogin}>
              {tx('Masuk ke akun', 'Log in to your account')}<ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
          <div className="ll-faq-list">
            {faqs.map(({ question, answer }) => (
              <details key={question}>
                <summary><span>{question}</span><ChevronDown size={19} className="ll-faq-chevron" aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="ll-footer">
        <div className="ll-wrap ll-footer-inner">
          <a href="/" className="ll-footer-brand" aria-label="1stdev.link">
            <BrandMark size={32} />
            <span><strong>1stdev<span>.link</span></strong><small>by 1stdev.space</small></span>
          </a>
          <nav className="ll-footer-links" aria-label={tx('Informasi layanan', 'Service information')}>
            <a href="/docs">{tx('Dokumentasi API', 'API documentation')}</a>
            <a href="/privacy" onClick={(event) => openLegal(event, 'privacy')}>{tx('Privasi', 'Privacy')}</a>
            <a href="/terms" onClick={(event) => openLegal(event, 'terms')}>{tx('Ketentuan', 'Terms')}</a>
          </nav>
          <p>© {new Date().getFullYear()} 1stdev.link</p>
        </div>
      </footer>
    </div>
  );
};
