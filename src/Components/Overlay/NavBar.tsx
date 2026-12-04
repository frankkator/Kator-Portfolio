import MyLogo from "../SVG/MyLogo.svg";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, ChevronUp, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Profile", href: "#about", id: "about" },
  { label: "Projects", href: "#work", id: "work" },
  { label: "Prompts", href: "#prompts", id: "prompts" },
];

const DROPDOWN_LINKS = [
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact Info", href: "#contact", id: "contact" },
];

export default function NavBar() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [isVisible, setIsVisible] = useState(true);

  const lastScrollYRef = useRef(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  const closeAllMenus = () => {
    setShowDropdown(false);
    setIsMenuOpen(false);
  };

  // Smooth scroll handler that works reliably even with fixed navbar offset
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    closeAllMenus();

    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", href);
      setActiveSection(targetId);
    }
  };

  // Scroll direction hide/show + active section spy
  useEffect(() => {
    const sectionIds = ["welcome", "about", "work", "prompts", "experience", "contact"];

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 60) {
        setIsVisible(true);
      } else if (!isMenuOpen && !showDropdown) {
        if (currentScrollY > lastScrollYRef.current + 6) {
          setIsVisible(false);
        } else if (currentScrollY < lastScrollYRef.current - 6) {
          setIsVisible(true);
        }
      }

      lastScrollYRef.current = currentScrollY;

      // Highlight active section
      const scrollMarker = currentScrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollMarker) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMenuOpen, showDropdown]);

  // Close menus on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
      if (
        isMenuOpen &&
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAllMenus();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const linkPillClass = (id: string) =>
    `font-frank text-xl xl:text-2xl font-bold tracking-wide rounded-xl border px-3.5 py-1.5 transition-all whitespace-nowrap shadow-md ${
      activeSection === id
        ? "border-amber-100 bg-amber-950 text-amber-100"
        : "border-amber-200/80 bg-amber-800/45 text-white hover:bg-amber-900/70"
    }`;

  return (
    <nav
      ref={navRef}
      aria-label="Primary Navigation"
      className={`fixed top-0 left-0 z-50 w-full border-b border-amber-700/35 bg-[#dda520]/90 px-4 py-3.5 sm:px-8 backdrop-blur-md shadow-md transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-3 items-center">
        {/* LEFT COLUMN: Mobile Menu Button / Desktop Primary Links */}
        <div className="flex items-center justify-start">
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center rounded-xl border border-amber-200/70 bg-amber-800/45 p-2 text-white hover:bg-amber-900/70 transition cursor-pointer"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="hidden lg:flex items-center gap-4">
            {NAV_LINKS.slice(0, 2).map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={linkPillClass(link.id)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* CENTER COLUMN: Brand Logo */}
        <div className="flex items-center justify-center">
          <a
            href="#welcome"
            onClick={(e) => handleNavClick(e, "#welcome")}
            aria-label="Back to top"
            className="block shrink-0 rounded-xl p-1 transition-transform hover:scale-105"
          >
            <img
              src={MyLogo}
              alt="Frank Kator Logo"
              className="block h-11 w-auto object-contain"
            />
          </a>
        </div>

        {/* RIGHT COLUMN: Prompts Link & More / Contact Dropdown */}
        <div className="flex items-center justify-end gap-4">
          <div className="hidden lg:flex items-center">
            <a
              href="#prompts"
              onClick={(e) => handleNavClick(e, "#prompts")}
              className={linkPillClass("prompts")}
            >
              Prompts
            </a>
          </div>

          <div ref={dropdownRef} className="relative inline-block text-left">
            <button
              type="button"
              onClick={() => setShowDropdown((prev) => !prev)}
              aria-expanded={showDropdown}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 font-frank text-lg sm:text-xl xl:text-2xl font-bold tracking-wide transition-all whitespace-nowrap shadow-md cursor-pointer ${
                activeSection === "experience" || activeSection === "contact"
                  ? "border-amber-100 bg-amber-950 text-amber-100"
                  : "border-amber-200/80 bg-amber-800/45 text-white hover:bg-amber-900/70"
              }`}
            >
              <span className="hidden sm:inline">More</span>
              <span className="sm:hidden">Info</span>
              {showDropdown ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>

            {showDropdown && (
              <div
                role="menu"
                className="absolute right-0 mt-2.5 w-48 overflow-hidden rounded-2xl border border-amber-300/70 bg-[#dda520] py-1.5 shadow-xl z-50"
              >
                {DROPDOWN_LINKS.map((item) => (
                  <a
                    key={item.id}
                    role="menuitem"
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`block px-4 py-2.5 font-frank text-lg font-bold transition-colors ${
                      activeSection === item.id
                        ? "bg-amber-950 text-amber-100"
                        : "text-white hover:bg-amber-800/60"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full border-t border-amber-700/40 bg-[#dda520] p-5 shadow-2xl flex flex-col gap-3 z-40">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`rounded-xl border p-3 text-center font-frank text-lg font-bold tracking-wide transition-colors ${
                activeSection === link.id
                  ? "border-amber-100 bg-amber-950 text-amber-100"
                  : "border-amber-200/80 bg-amber-800/45 text-white hover:bg-amber-900/70"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
