
import {
  House,
  Users,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Menu,
} from "lucide-react";

const reveal = "animate-hero-enter";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#e9e9e9] p-3 sm:p-6 lg:p-9">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-2xl bg-ruby-cream shadow-xl">

        {/* NAVIGATION */}
        <nav className="flex items-center justify-between px-6 py-6 lg:px-10">
          <a href="/" className="flex items-center gap-2 text-xl font-extrabold text-ruby-navy">
            <House className="fill-ruby text-ruby" size={25} />
            Ruby<span className="text-ruby">Residence</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-gray-600 md:flex">
            <a href="#" className="text-ruby font-semibold">Home</a>
            <a href="#about" className="hover:text-ruby">About Us</a>
            <a href="#apartments" className="hover:text-ruby">Apartments</a>
            <a href="#services" className="hover:text-ruby">Services</a>
            <a href="#contact" className="hover:text-ruby">Contact</a>
          </div>

          <button className="hidden rounded-full bg-ruby px-6 py-3 text-sm font-semibold text-white transition hover:bg-ruby-dark md:block">
            Get Started
          </button>

          <button className="text-ruby-navy md:hidden" aria-label="Open menu">
            <Menu size={27} />
          </button>
        </nav>

        {/* HERO */}
        <section className="grid items-center gap-10 px-6 pb-12 pt-8 lg:grid-cols-2 lg:px-10 lg:pb-16">

          {/* TEXT */}
          <div className={reveal}>
            <p className="mb-6 flex items-center gap-2 text-xs font-bold tracking-[3px] text-ruby">
              <Sparkles size={16} />
              WELCOME TO RUBYRESIDENCE
            </p>

            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-ruby-navy sm:text-5xl lg:text-6xl">
              A Better Way
              <br />
              To Experience
              <br />
              <span className="text-ruby">Modern Living.</span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-8 text-gray-500 sm:text-base">
              Discover comfortable living and effortless
              apartment management. Access your rent bills,
              stay informed and enjoy a better residential
              experience with RubyResidence.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#apartments"
                className="flex items-center gap-2 rounded-full bg-ruby px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-green-900/10 transition hover:-translate-y-1 hover:bg-ruby-dark"
              >
                Explore Apartments
                <ArrowRight size={17} />
              </a>

              <a
                href="#about"
                className="rounded-full bg-ruby-navy px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1"
              >
                Learn More
              </a>
            </div>

            {/* STATISTICS */}
            <div className="mt-14 grid grid-cols-3 gap-4 border-t border-gray-200 pt-8">
              <div>
                <House className="mb-3 text-ruby" size={25} />
                <h3 className="text-2xl font-bold text-ruby-navy">500+</h3>
                <p className="mt-1 text-xs text-gray-500">Happy Tenants</p>
              </div>

              <div>
                <Users className="mb-3 text-ruby" size={25} />
                <h3 className="text-2xl font-bold text-ruby-navy">100+</h3>
                <p className="mt-1 text-xs text-gray-500">Living Spaces</p>
              </div>

              <div>
                <ShieldCheck className="mb-3 text-ruby" size={25} />
                <h3 className="text-2xl font-bold text-ruby-navy">24/7</h3>
                <p className="mt-1 text-xs text-gray-500">Easy Access</p>
              </div>
            </div>
          </div>

          {/* IMAGE GALLERY */}
          <div className={`relative ${reveal}`}>
            <div className="relative h-[390px] overflow-hidden rounded-2xl sm:h-[500px]">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200"
                alt="Modern residential property"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

              <div className="absolute bottom-7 left-7 text-white">
                <p className="text-xs font-semibold tracking-widest">
                  YOUR HOME, YOUR COMFORT
                </p>
                <h2 className="mt-2 text-2xl font-bold">
                  Live Beautifully.
                </h2>
              </div>
            </div>

            {/* FLOATING IMAGE */}
            <div className="absolute -bottom-8 -left-5 hidden w-44 overflow-hidden rounded-xl border-4 border-ruby-cream shadow-xl sm:block lg:-left-10 lg:w-52">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"
                alt="Beautiful apartment living room"
                className="h-36 w-full object-cover"
              />
            </div>

            {/* FLOATING CARD */}
            <div className="absolute -right-2 top-8 flex items-center gap-3 rounded-xl bg-white p-4 shadow-xl sm:right-5">
              <div className="rounded-full bg-green-100 p-3 text-ruby">
                <House size={22} />
              </div>
              <div>
                <p className="text-sm font-bold text-ruby-navy">
                  Better Living
                </p>
                <p className="text-xs text-gray-500">
                  Starts right here.
                </p>
              </div>
            </div>
          </div>

        </section>
      </div>
    </div>
  );
}
