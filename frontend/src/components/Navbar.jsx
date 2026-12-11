
import { useState } from "react";
import {
  ArrowUpRight,
  Menu,
  Sun,
  Moon,
  X,
} from "lucide-react";

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="relative z-50 mx-auto max-w-[1500px] px-6 py-7 lg:px-16">

      <div className="flex items-center justify-between">

        {/* Logo */}
        <a
          href="/"
          onClick={closeMenu}
          className="text-2xl font-bold tracking-tight"
        >
          Ruby<span className="text-[#A46A3C]">Residence.</span>
        </a>

        {/* Full Navigation - Laptops and Desktops */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-9 text-sm text-[#625C55]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="whitespace-nowrap transition hover:text-[#A46A3C]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Laptop and Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4">

          <button
            onClick={onToggleTheme}
            aria-label="Toggle colour theme"
            className="rounded-full border border-[#DCD8D1] p-3 transition hover:bg-[#EAE7E0]"
          >
            {theme === "light" ? (
              <Moon size={18} />
            ) : (
              <Sun size={18} />
            )}
          </button>

          <a
            href="/login"
            className="text-sm font-medium transition hover:text-[#A46A3C]"
          >
            Login
          </a>

          <a
            href="/register"
            className="flex items-center gap-2 whitespace-nowrap bg-[#110E0B] px-6 py-3 text-sm text-white transition hover:bg-[#523B32]"
          >
            Register
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Mobile, iPad and Tablet Actions */}
        <div className="flex lg:hidden items-center gap-3">

          <button
            onClick={onToggleTheme}
            aria-label="Toggle colour theme"
            className="rounded-full border border-[#DCD8D1] p-2"
          >
            {theme === "light" ? (
              <Moon size={18} />
            ) : (
              <Sun size={18} />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            className="rounded-full border border-[#DCD8D1] p-2"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile and Tablet Dropdown Menu */}
      {menuOpen && (
        <nav className="absolute left-4 right-4 top-full border border-[#DCD8D1] bg-[#F5F4F1] p-6 shadow-xl lg:hidden">

          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="text-sm font-medium text-[#110E0B] transition hover:text-[#A46A3C]"
              >
                {link.name}
              </a>
            ))}

            <div className="border-t border-[#DCD8D1] pt-5">

              <a
                href="/login"
                onClick={closeMenu}
                className="block py-2 text-sm font-medium text-[#110E0B]"
              >
                Login
              </a>

              <a
                href="/register"
                onClick={closeMenu}
                className="mt-3 flex items-center justify-center gap-2 bg-[#110E0B] px-6 py-3 text-sm text-white"
              >
                Register
                <ArrowUpRight size={16} />
              </a>

            </div>
          </div>
        </nav>
      )}

    </header>
  );
}

export default Navbar;
