import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import useLang from "../i18n/useLang";
import LangSwitch from "./LangSwitch";

const Navbar = () => {
  const { t } = useLang();
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // true begitu halaman di-scroll sedikit: navbar berubah dari bar kotak menjadi pil mengambang
  const [scrolled, setScrolled] = useState(false);

  // Fungsi untuk scroll halus ke bagian tertentu
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false); // Tutup menu setelah klik
    }
  };

  // Detect section yang sedang terlihat
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = ['hero', 'pendidikan', 'pengalaman', 'projek', 'keahlian', 'tulisan', 'footer'];
      
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Tutup menu saat resize ke desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen]);

  const menuItems = [
    { label: t.nav.home, id: 'hero' },
    { label: t.nav.education, id: 'pendidikan' },
    { label: t.nav.experience, id: 'pengalaman' },
    { label: t.nav.projects, id: 'projek' },
    { label: t.nav.skills, id: 'keahlian' },
    { label: t.nav.writings, id: 'tulisan' },
    { label: t.nav.contact, id: 'footer' }
  ];

  return (
    <>
    {/* Lapisan luar memberi jarak dari tepi layar saat berbentuk pil; lapisan dalam adalah bar/pil-nya.
        Semua perubahan bentuk (lebar, tinggi, sudut, jarak, bayangan) dianimasikan bersamaan. */}
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        scrolled ? 'px-3 pt-3 sm:px-4 sm:pt-4' : 'px-0 pt-0'
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          scrolled
            ? 'h-14 sm:h-16 max-w-5xl rounded-[2rem] border border-white/70 bg-white/80 px-4 sm:px-5 shadow-lg shadow-[#AC1754]/15 backdrop-blur-xl'
            : 'h-16 sm:h-20 max-w-full rounded-none border-x-0 border-t-0 border-b border-gray-200/50 bg-white/70 px-[max(1rem,calc((100%-80rem)/2+1.5rem))] shadow-sm backdrop-blur-md'
        }`}
      >

        {/* LOGO / NAMA */}
        <button
          type="button"
          className="text-[#AC1754] font-black text-xl sm:text-2xl tracking-tighter hover:text-[#E53888] transition-colors"
          onClick={() => scrollToSection('hero')}
          aria-label="Home"
        >
          NR<span className="text-[#E53888]">.</span>
        </button>

        {/* HAMBURGER BUTTON (Mobile) */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden -mr-1 rounded-full p-1.5 text-[#AC1754] hover:bg-[#F7A8C4]/40 hover:text-[#E53888] transition-colors"
          aria-label={t.nav.menu}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* MENU LINKS (Desktop): item aktif disorot dengan pil kecil */}
        <div className="hidden md:flex items-center gap-0.5 lg:gap-1 xl:gap-1.5">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-full px-2 lg:px-3 py-1.5 text-xs lg:text-sm font-semibold uppercase tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#F7A8C4]/70 text-[#AC1754]'
                    : 'text-[#AC1754] hover:bg-[#F7A8C4]/35 hover:text-[#E53888]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <LangSwitch tone="light" className="ml-1 lg:ml-2" />
        </div>

      </div>
    </nav>

    {/* MOBILE MENU (Full Screen Overlay).
        Ditaruh di luar <nav>: navbar memakai backdrop-blur, dan elemen dengan filter itu akan
        mengurung elemen "fixed" di dalamnya sehingga overlay hanya setinggi navbar. */}
    <div
      aria-hidden={!isMenuOpen}
      inert={!isMenuOpen}
      className={`fixed inset-0 z-40 bg-gradient-to-br from-[#F7A8C4] via-[#F37199] to-[#E53888] transform transition-transform duration-300 ease-in-out md:hidden ${
        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="flex flex-col items-center justify-center h-full gap-8 pt-16">
        {menuItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-white font-bold text-2xl uppercase tracking-wide hover:text-[#AC1754] transition-all relative ${
                isActive ? 'scale-110' : ''
              }`}
            >
              {item.label}
              {isActive && (
                <span className="absolute -bottom-2 left-0 right-0 h-1 bg-white rounded-full"></span>
              )}
            </button>
          );
        })}
        <LangSwitch tone="pink" className="mt-2" />
      </div>
    </div>
    </>
  );
};

export default Navbar;