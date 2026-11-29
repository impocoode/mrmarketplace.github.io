import { ArrowRight, ArrowUpRight, BadgeCheck, BookOpen, Check, ChevronRight, Code2, FileImage, Layers3, LayoutTemplate, Palette, Search, ShieldCheck, ShoppingBag, Sparkles, Star, Store, Users, Zap } from 'lucide-react';

const categories = [
  { icon: LayoutTemplate, title: 'Template Website', count: '240+ aset' },
  { icon: Palette, title: 'UI & Desain', count: '186+ aset' },
  { icon: Code2, title: 'Software & Tools', count: '92+ aset' },
  { icon: BookOpen, title: 'E-book & Dokumen', count: '310+ aset' },
  { icon: FileImage, title: 'Aset Kreatif', count: '425+ aset' },
  { icon: Layers3, title: 'Layanan Digital', count: '78+ layanan' },
];
const products = [
  { name: 'Nusa — SaaS Dashboard UI Kit', seller: 'Studio Akar', initials: 'SA', category: 'UI KIT', price: 'Rp189.000', old: 'Rp249.000', rating: '4.9', reviews: '128', color: '', mark: 'N' },
  { name: 'Karsa Creative Portfolio Template', seller: 'Ruang Karya', initials: 'RK', category: 'WEB TEMPLATE', price: 'Rp149.000', old: '', rating: '4.8', reviews: '86', color: 'purple', mark: 'K' },
  { name: 'Minimal Brand Identity Collection', seller: 'Biru Studio', initials: 'BS', category: 'DESIGN ASSET', price: 'Rp99.000', old: 'Rp129.000', rating: '5.0', reviews: '54', color: 'green', mark: 'B' },
  { name: 'Notion OS — Productivity Workspace', seller: 'Tumbuh Digital', initials: 'TD', category: 'TEMPLATE', price: 'Rp79.000', old: '', rating: '4.9', reviews: '203', color: 'amber', mark: 'T' },
];
const sellers = [
  { initials: 'SA', name: 'Studio Akar', type: 'UI & Product Design', sales: '1.2k+', tone: 'blue' },
  { initials: 'RK', name: 'Ruang Karya', type: 'Web & Creative Studio', sales: '890+', tone: 'purple' },
  { initials: 'TD', name: 'Tumbuh Digital', type: 'Tools & Productivity', sales: '2.4k+', tone: 'green' },
];

function ProductCard({ product }: { product: typeof products[number] }) {
  return <article className="product-card">
    <a href="/jelajah" className={`product-thumb ${product.color}`} aria-label={`Lihat ${product.name}`}>
      <span className="product-badge">{product.category}</span>
      <div className="thumb-window"><div className="thumb-sidebar"/><div className="thumb-content"><div className="thumb-block short"/><div className="thumb-block"/><div className="thumb-tiles"><i/><i/><i/><i/></div></div></div>
      <span style={{ position: 'absolute', right: 19, bottom: 13, color: '#9ca3af', fontSize: 9 }}>Preview aset</span>
    </a>
    <div className="product-info">
      <div className="product-seller"><span className="avatar">{product.initials}</span>{product.seller}<BadgeCheck size={12} color="#2563eb"/></div>
      <h3>{product.name}</h3>
      <div className="product-meta"><span>{product.category === 'UI KIT' ? 'Figma · 42 screens' : product.category === 'WEB TEMPLATE' ? 'Next.js · Responsive' : 'Digital download'}</span><span className="stars"><Star size={11} fill="currentColor"/>{product.rating} <span style={{color:'#9ca3af'}}>({product.reviews})</span></span></div>
      <div className="product-price">{product.price}{product.old && <small>{product.old}</small>}</div>
    </div>
  </article>;
}

export default function HomePage() {
  return <>
    <div className="topbar"><div className="shell topbar-inner"><span>Temukan aset digital terbaik dari kreator Indonesia</span><div className="topbar-links"><a href="/faq">Pusat bantuan</a><a href="/tentang">Tentang kami</a><a href="/seller">Jadi penjual <ArrowUpRight size={12}/></a></div></div></div>
    <header className="header"><div className="shell header-inner">
      <a className="brand" href="/" aria-label="MrMarket beranda"><span className="brand-mark"><ShoppingBag size={17}/></span><span>mr<em>market</em></span></a>
      <label className="search"><Search size={16}/><input placeholder="Cari template, UI kit, aset digital..." aria-label="Cari produk"/><span style={{fontSize:10,border:'1px solid #e5e7eb',borderRadius:5,padding:'3px 5px',whiteSpace:'nowrap'}}>⌘ K</span></label>
      <nav className="nav-links"><a href="/jelajah">Jelajah</a><a href="/kategori">Kategori</a><a href="/seller">Untuk Kreator</a></nav>
      <div className="header-actions"><button className="icon-button" aria-label="Keranjang"><ShoppingBag size={17}/></button><a className="button button-secondary" href="/login">Masuk</a><a className="button button-primary" href="/daftar">Daftar gratis</a></div>
    </div></header>
    <main>
      <section className="hero"><div className="shell hero-grid"><div><div className="eyebrow">Marketplace kreatif Indonesia</div><h1>Ide hebat,<br/>mulai dari <span>sini.</span></h1><p className="hero-copy">Temukan template, tools, dan aset digital pilihan yang membantu pekerjaanmu jadi lebih mudah dan hasil karyamu lebih menonjol.</p>
        <label className="search hero-search"><Search size={18}/><input placeholder="Apa yang sedang kamu cari?" aria-label="Cari produk digital"/><a href="/jelajah" className="button button-secondary">Jelajahi</a></label>
        <div className="hero-points"><span><Check size={13}/>Kreator terverifikasi</span><span><Check size={13}/>Pembayaran aman</span><span><Check size={13}/>Download instan</span></div>
      </div><div className="hero-art" aria-label="Ilustrasi dashboard desain digital"><div className="art-orbit"/><div className="art-orbit two"/><div className="art-card second"><div className="art-line blue"/><div className="art-line"/><div className="art-chart"><i/><i/><i/><i/><i/></div></div><div className="art-card"><div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><div><div className="art-line blue" style={{width:105}}/><div className="art-line" style={{width:77}}/></div><span className="float-icon"><Layers3 size={15}/></span></div><div className="art-chart"><i/><i/><i/><i/><i/></div></div><div className="art-float float-top"><span className="float-icon"><Sparkles size={15}/></span><span>Kurasi berkualitas<small>Dibuat kreator pilihan</small></span></div><div className="art-float float-bottom"><span className="float-icon"><Zap size={15}/></span><span>Siap digunakan<small>Download instan</small></span></div></div></div></section>
      <section className="section"><div className="shell"><div className="section-head"><div><h2 className="section-title">Jelajahi kategori</h2><p className="section-subtitle">Semua yang kamu butuhkan untuk berkarya</p></div><a className="text-link" href="/kategori">Semua kategori <ArrowRight size={14}/></a></div><div className="category-grid">{categories.map(({icon:Icon,title,count})=><a href="/kategori" className="category-card" key={title}><span className="category-icon"><Icon size={19}/></span><h3>{title}</h3><p>{count}</p></a>)}</div></div></section>
      <section className="section" style={{background:'#fafbfc'}}><div className="shell"><div className="section-head"><div><h2 className="section-title">Pilihan untukmu</h2><p className="section-subtitle">Aset favorit yang banyak dipakai kreator</p></div><a className="text-link" href="/jelajah">Lihat semua <ArrowRight size={14}/></a></div><div className="product-grid">{products.map((product)=><ProductCard key={product.name} product={product}/>)}</div></div></section>
      <section className="section"><div className="shell"><div className="section-head"><div><h2 className="section-title">Kreator pilihan</h2><p className="section-subtitle">Kenali para kreator di balik karya terbaik</p></div><a className="text-link" href="/seller">Jelajahi kreator <ArrowRight size={14}/></a></div><div className="seller-strip">{sellers.map((seller)=><a className="seller-card" href="/seller" key={seller.name}><span className="seller-avatar">{seller.initials}</span><span><h3>{seller.name} <BadgeCheck size={11} color="#2563eb"/></h3><p>{seller.type}</p></span><span className="seller-stat">{seller.sales}<br/><span style={{fontWeight:400,color:'#9ca3af'}}>terjual</span></span></a>)}</div></div></section>
      <div className="shell"><section className="banner"><div><div className="eyebrow" style={{marginBottom:12}}>Punya karya digital?</div><h2>Jangkau lebih banyak orang.</h2><p>Buka toko gratis dan mulai jual karya digitalmu bersama komunitas kreator.</p></div><a href="/seller" className="button button-primary">Mulai berjualan <ArrowRight size={15}/></a></section>
      <section className="newsletter"><div><h2>Inspirasi langsung ke inbox.</h2><p>Dapatkan pilihan aset dan kabar kreator setiap minggu.</p></div><form className="newsletter-form" action="/api/newsletter" method="post"><input type="email" required placeholder="Alamat email kamu" aria-label="Alamat email untuk newsletter"/><button className="button button-primary" type="submit">Berlangganan</button></form></section></div>
    </main>
    <footer className="footer"><div className="shell"><div className="footer-grid"><div className="footer-intro"><a className="brand" href="/"><span className="brand-mark"><ShoppingBag size={17}/></span><span>mr<em>market</em></span></a><p>Everything Digital, One Marketplace. Ruang bertemunya karya digital dan orang-orang yang membutuhkannya.</p></div><div><h3>Jelajahi</h3><div className="footer-col"><a href="/jelajah">Semua produk</a><a href="/kategori">Kategori</a><a href="/seller">Kreator</a><a href="/jelajah">Produk terbaru</a></div></div><div><h3>Bantuan</h3><div className="footer-col"><a href="/faq">FAQ</a><a href="/kontak">Hubungi kami</a><a href="/refund">Kebijakan refund</a><a href="/seller">Panduan penjual</a></div></div><div><h3>MrMarket</h3><div className="footer-col"><a href="/tentang">Tentang kami</a><a href="/ketentuan">Ketentuan layanan</a><a href="/privasi">Kebijakan privasi</a><a href="/kontak">Kerja sama</a></div></div></div><div className="footer-bottom"><span>© 2026 MrMarket. Dibuat untuk kreator Indonesia.</span><span>Harga dalam Rupiah (IDR) · WIB</span></div></div></footer>
    <nav className="mobile-nav" aria-label="Navigasi utama"><a className="active" href="/"><Store size={18}/>Beranda</a><a href="/jelajah"><Search size={18}/>Jelajah</a><a href="/kategori"><Layers3 size={18}/>Kategori</a><a href="/login"><Users size={18}/>Akun</a></nav>
  </>;
}
