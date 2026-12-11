import { ArrowUpRight, Menu, Sun, Moon } from "lucide-react";

function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-7 lg:px-16">
      <a href="#" className="text-2xl font-bold tracking-tight">
        Ruby<span className="text-[#A46A3C]">Residence.</span>
      </a>

      <nav className="hidden items-center gap-9 text-sm text-[#625C55] lg:flex">
        <a href="#" className="text-[#110E0B]">Home</a>
        <a href="#about" className="transition hover:text-[#A46A3C]">About</a>
        <a href="#services" className="transition hover:text-[#A46A3C]">Services</a>
        <a href="#how-it-works" className="transition hover:text-[#A46A3C]">How It Works</a>
        <a href="#contact" className="transition hover:text-[#A46A3C]">Contact</a>
      </nav>

      <div className="hidden items-center gap-4 sm:flex">
        <button
          onClick={onToggleTheme}
          aria-label="Toggle colour theme"
          title="Toggle dark/light theme"
          className="rounded-full border border-[#DCD8D1] p-3 transition hover:bg-[#EAE7E0]"
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <a href="/login" className="text-sm font-medium hover:text-[#A46A3C]">
          Login
        </a>

        <a
          href="/register"
          className="flex items-center gap-2 bg-[#110E0B] px-6 py-3 text-sm text-white transition hover:bg-[#523B32]"
        >
          Register <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="flex items-center gap-3 sm:hidden">
        <button
          onClick={onToggleTheme}
          aria-label="Toggle colour theme"
          className="rounded-full border border-[#DCD8D1] p-2"
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <button aria-label="Open navigation">
          <Menu size={25} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;