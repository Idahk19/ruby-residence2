import { Camera, Share2, Mail } from "lucide-react";

function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#110E0B] px-6 pb-8 pt-16 text-white"
    >
      <div className="mx-auto grid max-w-[1300px] gap-12 pb-14 md:grid-cols-2 lg:grid-cols-4">

        <div>
          <h3 className="text-2xl font-bold">
            Ruby<span className="text-[#A46A3C]">Residence.</span>
          </h3>
          <p className="mt-5 max-w-xs text-sm leading-7 text-[#AAA19A]">
            Making apartment living simpler, more organized
            and more connected. One residence, one community.
          </p>
        </div>

        <div>
          <h4 className="mb-6 text-sm font-semibold">Explore</h4>
          <div className="space-y-4 text-sm text-[#AAA19A]">
            <a href="#about" className="block hover:text-white">About Us</a>
            <a href="#residence" className="block hover:text-white">Life at RubyResidence</a>
            <a href="#services" className="block hover:text-white">Our Services</a>
            <a href="#how-it-works" className="block hover:text-white">How It Works</a>
          </div>
        </div>

        <div>
          <h4 className="mb-6 text-sm font-semibold">Your Account</h4>
          <div className="space-y-4 text-sm text-[#AAA19A]">
            <a href="/login" className="block hover:text-white">Login</a>
            <a href="/register" className="block hover:text-white">Register</a>
          </div>
        </div>

        <div>
          <h4 className="mb-6 text-sm font-semibold">Connect With Us</h4>
          <div className="flex gap-4 text-[#AAA19A]">
            <a href="#contact" aria-label="Instagram">
              <Camera size={20} />
            </a>
            <a href="#contact" aria-label="Facebook">
              <Share2 size={20} />
            </a>
            <a href="mailto:hello@rubyresidence.com" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1300px] flex-wrap justify-between gap-4 border-t border-[#3A322D] pt-7 text-xs text-[#91877F]">
        <p>© 2026 RubyResidence. All rights reserved.</p>
        <p>One residence. One connected community.</p>
      </div>
    </footer>
  );
}

export default Footer;