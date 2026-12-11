import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  House,
  Wallet,
  Bell,
  ClipboardList,
  Users,
  ShieldCheck,
  KeyRound,
  Check,
  ChevronDown,
  Wrench,
  Receipt,
  CalendarDays,
  Building2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const services = [
  {
    number: "01",
    icon: Wallet,
    title: "Rent Management",
    description:
      "Access rent bills, view payment deadlines and keep track of your rental payments in one convenient place.",
  },
  {
    number: "02",
    icon: KeyRound,
    title: "Room Allocation",
    description:
      "Keep room assignments organized and make it easier to manage apartment occupancy.",
  },
  {
    number: "03",
    icon: Bell,
    title: "Apartment Announcements",
    description:
      "Stay informed with important notices, updates and announcements from apartment management.",
  },
  {
    number: "04",
    icon: Users,
    title: "Tenant Management",
    description:
      "Maintain organized tenant information and simplify communication between residents and administrators.",
  },
  {
    number: "05",
    icon: Wrench,
    title: "Maintenance Requests",
    description:
      "Submit maintenance concerns and follow their progress without unnecessary back-and-forth.",
  },
  {
    number: "06",
    icon: Receipt,
    title: "Payment Records",
    description:
      "View payment history and keep a clear record of rent transactions and outstanding balances.",
  },
  {
    number: "07",
    icon: CalendarDays,
    title: "Apartment Updates",
    description:
      "Receive updates about apartment activities, scheduled maintenance and other important matters.",
  },
  {
    number: "08",
    icon: ShieldCheck,
    title: "Apartment Administration",
    description:
      "Give administrators a central place to oversee tenants, rooms, payments and apartment operations.",
  },
];

const faqs = [
  {
    question: "What is RubyResidence?",
    answer:
      "RubyResidence is an apartment management platform designed to help residents and administrators manage the daily activities of one apartment building.",
  },
  {
    question: "How can I access my rent bills?",
    answer:
      "After logging in to your tenant account, you can access your rent information, view outstanding balances and check your payment records.",
  },
  {
    question: "Can I report a maintenance problem?",
    answer:
      "Yes. Tenants can submit maintenance requests through their account so that apartment management can review and respond to them.",
  },
  {
    question: "How will I receive apartment announcements?",
    answer:
      "Important apartment notices and announcements can be published by administrators and viewed by tenants through the platform.",
  },
  {
    question: "Who can use RubyResidence?",
    answer:
      "RubyResidence is designed for registered tenants and authorized apartment administrators. Each user accesses the features available to their account.",
  },
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl font-medium leading-tight tracking-tight text-[#110E0B] md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-sm leading-7 text-[#77716B] md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function Home() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("ruby-theme") || "light";
  });

  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("ruby-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  return (
    <main
      data-theme={theme}
      className="overflow-hidden bg-[#F5F4F1] text-[#110E0B] transition-colors duration-300"
    >
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      {/* HERO SECTION */}
      <section className="mx-auto grid max-w-[1500px] items-center gap-12 px-6 pb-20 pt-12 lg:grid-cols-2 lg:px-16 lg:pb-28 lg:pt-16">
        <div className="animate-hero-enter">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
            <span className="h-px w-10 bg-[#A46A3C]" />
            Apartment Living, Simplified
          </p>

          <h1 className="max-w-2xl text-5xl font-medium leading-[1.08] tracking-tight md:text-7xl">
            Welcome To
            <br />
            Ruby
            <span className="text-[#A46A3C]">Residence.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-[#77716B] md:text-lg">
            A simpler way to manage apartment living. Access rent bills,
            receive important announcements, submit maintenance requests and
            stay connected with your apartment community.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="/login"
              className="flex items-center gap-3 bg-[#110E0B] px-7 py-4 text-sm text-white transition hover:bg-[#523B32]"
            >
              Login
              <ArrowRight size={17} />
            </a>

            <a
              href="/register"
              className="flex items-center gap-2 text-sm font-medium transition hover:text-[#A46A3C]"
            >
              Register
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-8 border-t border-[#DCD8D1] pt-7">
            <div>
              <p className="text-2xl font-medium">01</p>
              <p className="mt-1 text-xs text-[#77716B]">
                Connected Residence
              </p>
            </div>

            <div>
              <p className="text-2xl font-medium">24/7</p>
              <p className="mt-1 text-xs text-[#77716B]">
                Account Access
              </p>
            </div>

            <div>
              <p className="text-2xl font-medium">Easy</p>
              <p className="mt-1 text-xs text-[#77716B]">
                Apartment Management
              </p>
            </div>
          </div>
        </div>

        <div className="animate-hero-enter">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
              alt="Elegant modern apartment interior"
              className="h-[430px] w-full object-cover md:h-[570px]"
            />

            <div className="absolute bottom-6 left-6 max-w-xs bg-[#F5F4F1] p-6 md:bottom-10 md:left-10">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A46A3C]">
                A Better Way To Live
              </p>
              <h3 className="mt-3 text-xl font-medium">
                One residence.
                <br />
                One connected community.
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* RESIDENT SERVICES INTRO */}
      <section className="bg-[#110E0B] px-6 py-16 text-white lg:px-16">
        <div className="mx-auto grid max-w-[1300px] gap-10 md:grid-cols-3">
          <div>
            <House className="mb-5 text-[#C2BFAF]" size={27} />
            <h3 className="text-lg font-medium">Your Residence</h3>
            <p className="mt-3 text-sm leading-7 text-[#AAA19A]">
              A central platform for the everyday needs of your apartment.
            </p>
          </div>

          <div>
            <Wallet className="mb-5 text-[#C2BFAF]" size={27} />
            <h3 className="text-lg font-medium">Your Payments</h3>
            <p className="mt-3 text-sm leading-7 text-[#AAA19A]">
              Keep track of rent bills, payment records and outstanding
              balances.
            </p>
          </div>

          <div>
            <Bell className="mb-5 text-[#C2BFAF]" size={27} />
            <h3 className="text-lg font-medium">Your Updates</h3>
            <p className="mt-3 text-sm leading-7 text-[#AAA19A]">
              Stay up to date with announcements and important apartment
              information.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="mx-auto grid max-w-[1300px] items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-16 lg:py-32"
      >
        <div>
          <SectionHeading
            eyebrow="About RubyResidence"
            title="A more organized way to manage apartment living."
            description="Managing an apartment involves more than collecting rent. It means keeping tenant information organized, managing rooms, communicating important updates and responding to residents' needs."
          />

          <p className="mt-5 text-sm leading-7 text-[#77716B]">
            RubyResidence brings these everyday responsibilities together in
            one convenient platform, helping tenants and administrators stay
            connected and informed.
          </p>

          <a
            href="#services"
            className="mt-8 inline-flex items-center gap-3 border-b border-[#A46A3C] pb-2 text-sm font-medium transition hover:text-[#A46A3C]"
          >
            Explore Our Services
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"
            alt="Modern apartment living space"
            className="mt-12 h-[280px] w-full object-cover md:h-[370px]"
          />

          <img
            src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85"
            alt="Contemporary apartment interior"
            className="h-[280px] w-full object-cover md:h-[370px]"
          />
        </div>
      </section>

      {/* RESIDENCE SECTION */}
      <section id="residence" className="bg-[#EAE7E0] px-6 py-24 lg:px-16">
        <div className="mx-auto max-w-[1300px]">
          <SectionHeading
            eyebrow="Life At RubyResidence"
            title="A place to feel at home."
            description="A comfortable residence is built on more than its spaces. It is also about good communication, organized services and a community that stays connected."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <div>
              <img
                src="https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=900&q=85"
                alt="Beautiful apartment lounge"
                className="h-[280px] w-full object-cover"
              />
              <h3 className="mt-5 text-lg font-medium">Comfortable Spaces</h3>
              <p className="mt-2 text-sm leading-7 text-[#77716B]">
                Enjoy a residence designed around comfort and everyday living.
              </p>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85"
                alt="Bright modern apartment"
                className="h-[280px] w-full object-cover"
              />
              <h3 className="mt-5 text-lg font-medium">Organized Living</h3>
              <p className="mt-2 text-sm leading-7 text-[#77716B]">
                Keep apartment information and resident services organized.
              </p>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=85"
                alt="Elegant apartment interior"
                className="h-[280px] w-full object-cover"
              />
              <h3 className="mt-5 text-lg font-medium">Connected Community</h3>
              <p className="mt-2 text-sm leading-7 text-[#77716B]">
                Stay informed through clear communication and shared updates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="px-6 py-24 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <SectionHeading
            eyebrow="What We Offer"
            title="Everything your apartment needs, in one place."
            description="RubyResidence simplifies everyday apartment operations through practical services for tenants and administrators."
          />

          <div className="mt-14 grid gap-x-10 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.number}
                  className="border-t border-[#DCD8D1] py-8 transition hover:border-[#A46A3C]"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={25} className="text-[#A46A3C]" />
                    <span className="text-xs text-[#A49D94]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-medium">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#77716B]">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="bg-[#EAE7E0] px-6 py-24 lg:px-16 lg:py-32"
      >
        <div className="mx-auto max-w-[1300px]">
          <SectionHeading
            eyebrow="Getting Started"
            title="A simple way to get connected."
            description="Accessing your apartment services through RubyResidence is straightforward."
            centered
          />

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#110E0B] text-white">
                <Users size={25} />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#A46A3C]">
                Step 01
              </p>
              <h3 className="mt-3 text-xl font-medium">Create Your Account</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#77716B]">
                Register to access the services available to your account.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#110E0B] text-white">
                <KeyRound size={25} />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#A46A3C]">
                Step 02
              </p>
              <h3 className="mt-3 text-xl font-medium">Log In Securely</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#77716B]">
                Sign in to your account and access your apartment dashboard.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#110E0B] text-white">
                <Building2 size={25} />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#A46A3C]">
                Step 03
              </p>
              <h3 className="mt-3 text-xl font-medium">Manage Your Residence</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#77716B]">
                View bills, receive updates and manage your apartment
                activities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TENANT EXPERIENCE */}
      <section className="mx-auto grid max-w-[1500px] items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:px-16 lg:py-32">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"
            alt="Modern apartment interior"
            className="h-[400px] w-full object-cover md:h-[520px]"
          />

          <div className="absolute bottom-6 left-6 bg-[#F5F4F1] p-6 md:bottom-10 md:left-10">
            <Check size={25} className="text-[#A46A3C]" />
            <p className="mt-3 text-lg font-medium">Everything in one place.</p>
            <p className="mt-1 text-sm text-[#77716B]">
              Simpler apartment management.
            </p>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="A Better Resident Experience"
            title="Less confusion. More convenience."
            description="From rent information to maintenance requests, RubyResidence helps make apartment communication and everyday management more straightforward."
          />

          <div className="mt-9 space-y-6">
            {[
              "Access your rent bills and payment records.",
              "Stay informed about apartment announcements.",
              "Submit maintenance requests when needed.",
              "Keep track of important apartment updates.",
            ].map((item) => (
              <div key={item} className="flex items-start gap-4">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAE7E0]">
                  <Check size={14} className="text-[#A46A3C]" />
                </span>
                <p className="text-sm leading-7 text-[#625C55]">{item}</p>
              </div>
            ))}
          </div>

          <a
            href="/register"
            className="mt-10 inline-flex items-center gap-3 bg-[#110E0B] px-7 py-4 text-sm text-white transition hover:bg-[#523B32]"
          >
            Get Started
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="bg-[#EAE7E0] px-6 py-24 lg:px-16">
        <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Good to know."
              description="Find answers to some common questions about using RubyResidence."
            />
          </div>

          <div>
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="border-b border-[#CFC8BE] py-6"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  className="flex w-full items-center justify-between gap-5 text-left"
                >
                  <span className="text-base font-medium">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={19}
                    className={`shrink-0 transition-transform duration-300 ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <p className="mt-4 max-w-xl text-sm leading-7 text-[#77716B]">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="bg-[#523B32] px-6 py-24 text-center text-white lg:py-32">
        <div className="mx-auto max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4B69A]">
            Welcome To RubyResidence
          </p>

          <h2 className="text-4xl font-medium leading-tight tracking-tight md:text-6xl">
            Make apartment living simpler.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#E0D5CC] md:text-base">
            Stay connected, keep your apartment information organized and
            access the services you need from one convenient platform.
          </p>

          <a
            href="/register"
            className="mt-9 inline-flex items-center gap-3 bg-[#F5F4F1] px-8 py-4 text-sm font-medium text-[#110E0B] transition hover:bg-white"
          >
            Register
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Home;