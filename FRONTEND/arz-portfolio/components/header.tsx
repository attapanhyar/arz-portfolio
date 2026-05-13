const navItems = ['Practice Areas', 'Case Results', 'Legal Insights', 'About', 'Contact'];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-divider/70 bg-warmWhite/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-softSlate">Arz Muhammad</p>
          <p className="font-serif text-lg text-charcoal">Advocate High Court</p>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-slate md:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="transition hover:text-emerald">
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="tel:+923123111771" className="hidden text-sm text-slate md:inline-flex">
            +92 312 3111771
          </a>
          <a href="#contact" className="rounded-full bg-emerald px-5 py-3 text-sm font-medium text-white shadow-editorial transition hover:translate-y-[-1px]">
            Book Consultation
          </a>
        </div>
      </div>
    </header>
  );
}
