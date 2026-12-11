import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  House,
  Wallet,
  Users,
  ShieldCheck,
  Wrench,
  Bell,
  Building2,
  KeyRound,
  Check,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const managementFeatures = [
  {
    icon: Wallet,
    title: "Rent & Payments",
    description:
      "Keep rent bills, payment records and outstanding balances organized and accessible.",
  },
  {
    icon: Users,
    title: "Tenant Management",
    description:
      "Maintain tenant information and make it easier to manage the people living in the residence.",
  },
  {
    icon: KeyRound,
    title: "Room Allocation",
    description:
      "Keep track of available rooms, tenant assignments and apartment occupancy.",
  },
  {
    icon: Bell,
    title: "Announcements",
    description:
      "Share important notices and apartment updates so residents stay informed.",
  },
  {
    icon: Wrench,
    title: "Maintenance",
    description:
      "Allow tenants to report maintenance concerns and communicate them to management.",
  },
  {
    icon: ShieldCheck,
    title: "Administration",
    description:
      "Bring essential apartment management activities together in one organized platform.",
  },
];

const values = [
  {
    number: "01",
    title: "Simplicity",
    description:
      "We believe apartment management should be straightforward. Important information should be easy to find and everyday tasks should be simple to complete.",
  },
  {
    number: "02",
    title: "Organization",
    description:
      "From rent records to room allocation, keeping information organized helps administrators manage the residence more effectively.",
  },
  {
    number: "03",
    title: "Communication",
    description:
      "Tenants and administrators should have a clear way to share important information, announcements and requests.",
  },
  {
    number: "04",
    title: "Accessibility",
    description:
      "Residents should be able to access the apartment information and services they need without unnecessary complications.",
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

function About() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("ruby-theme") || "light";
  });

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

      {/* ABOUT HERO */}
      <section className="mx-auto max-w-[1500px] px-6 pb-20 pt-12 lg:px-16 lg:pb-28 lg:pt-20">
        <div className="animate-hero-enter">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
            <span className="h-px w-10 bg-[#A46A3C]" />
            Get To Know Us
          </p>

          <div className="grid items-end gap-10 lg:grid-cols-2">
            <h1 className="max-w-2xl text-5xl font-medium leading-[1.08] tracking-tight md:text-7xl">
              More Than
              <br />
              Just Apartment
              <br />
              <span className="text-[#A46A3C]">Management.</span>
            </h1>

            <div className="max-w-xl pb-2 lg:justify-self-end">
              <p className="text-base leading-8 text-[#77716B] md:text-lg">
                RubyResidence is designed to make managing an apartment
                simpler, more organized and more connected. We bring tenants
                and administrators together through one convenient platform.
              </p>

              <a
                href="#our-story"
                className="mt-8 inline-flex items-center gap-3 border-b border-[#A46A3C] pb-2 text-sm font-medium transition hover:text-[#A46A3C]"
              >
                Discover Our Story
                <ArrowDownIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="relative mt-16 animate-hero-enter">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90"
            alt="Beautiful modern apartment interior"
            className="h-[350px] w-full object-cover md:h-[600px]"
          />

          <div className="absolute bottom-0 left-0 max-w-sm bg-[#F5F4F1] p-6 md:p-9">
            <p className="text-xs uppercase tracking-[0.2em] text-[#A46A3C]">
              RubyResidence
            </p>
            <h2 className="mt-3 text-2xl font-medium leading-snug">
              One residence.
              <br />
              One connected community.
            </h2>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section
        id="our-story"
        className="mx-auto grid max-w-[1300px] items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-16 lg:py-32"
      >
        <div>
          <SectionHeading
            eyebrow="Our Story"
            title="Bringing every part of apartment management together."
            description="Managing a residential apartment involves many responsibilities. Administrators need to keep track of tenants, rent payments, room assignments and maintenance, while residents need a reliable way to access information and communicate."
          />

          <p className="mt-6 text-sm leading-8 text-[#77716B]">
            When these activities are handled separately, important information
            can become difficult to organize and communication can become
            complicated. RubyResidence was created to bring these everyday
            activities into one central platform.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#77716B]">
            Our goal is to make apartment operations easier for administrators
            while giving tenants a convenient way to stay informed and manage
            their residential needs.
          </p>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85"
            alt="Elegant apartment interior"
            className="h-[420px] w-full object-cover md:h-[550px]"
          />

          <div className="absolute -bottom-8 right-0 max-w-[260px] bg-[#523B32] p-7 text-white md:-right-6">
            <Building2 size={28} className="text-[#D4B69A]" />
            <p className="mt-5 text-xl font-medium">
              Designed around one residence and its community.
            </p>
          </div>
        </div>
      </section>

      {/* OUR PURPOSE */}
      <section className="bg-[#110E0B] px-6 py-24 text-white lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#C2BFAF]">
                Our Purpose
              </p>

              <h2 className="max-w-xl text-4xl font-medium leading-tight md:text-6xl">
                Making everyday apartment living easier.
              </h2>
            </div>

            <div className="flex items-center">
              <p className="text-sm leading-8 text-[#AAA19A] md:text-base">
                RubyResidence exists to simplify the relationship between
                apartment administrators and tenants. By organizing essential
                apartment activities in one place, we help reduce unnecessary
                confusion, improve access to information and support smoother
                day-to-day management.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-10 border-t border-[#3A322D] pt-10 md:grid-cols-3">
            <div>
              <House size={27} className="text-[#C2BFAF]" />
              <h3 className="mt-6 text-xl font-medium">A Managed Residence</h3>
              <p className="mt-3 text-sm leading-7 text-[#AAA19A]">
                One central platform for managing the apartment and its
                residential operations.
              </p>
            </div>

            <div>
              <Users size={27} className="text-[#C2BFAF]" />
              <h3 className="mt-6 text-xl font-medium">Connected Residents</h3>
              <p className="mt-3 text-sm leading-7 text-[#AAA19A]">
                A convenient way for tenants and administrators to stay
                connected.
              </p>
            </div>

            <div>
              <Wallet size={27} className="text-[#C2BFAF]" />
              <h3 className="mt-6 text-xl font-medium">Organized Records</h3>
              <p className="mt-3 text-sm leading-7 text-[#AAA19A]">
                Better access to rent information, payment records and
                apartment details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE MANAGE */}
      <section
        id="what-we-do"
        className="px-6 py-24 lg:px-16 lg:py-32"
      >
        <div className="mx-auto max-w-[1300px]">
          <SectionHeading
            eyebrow="What We Do"
            title="The essential parts of apartment management, brought together."
            description="RubyResidence supports the everyday responsibilities involved in running one residential apartment building."
          />

          <div className="mt-14 grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
            {managementFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="border-t border-[#DCD8D1] py-9 transition hover:border-[#A46A3C]"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={27} className="text-[#A46A3C]" />
                    <span className="text-xs text-[#A49D94]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-medium">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#77716B]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TENANTS AND ADMINISTRATORS */}
      <section className="bg-[#EAE7E0] px-6 py-24 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <SectionHeading
            eyebrow="Who We Serve"
            title="One platform. Two important roles."
            description="RubyResidence is built to support both the people managing the apartment and the people who call it home."
          />

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <div className="bg-[#F5F4F1] p-8 md:p-12">
              <div className="flex h-14 w-14 items-center justify-center bg-[#EAE7E0]">
                <Users size={27} className="text-[#A46A3C]" />
              </div>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#A46A3C]">
                For Residents
              </p>

              <h3 className="mt-3 text-3xl font-medium">
                A better tenant experience.
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#77716B]">
                Tenants can access important apartment information and stay
                connected with management without having to rely on scattered
                communication.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  "View rent bills and payment records.",
                  "Receive apartment announcements.",
                  "Submit maintenance requests.",
                  "Access room and tenancy information.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      size={18}
                      className="mt-1 shrink-0 text-[#A46A3C]"
                    />
                    <span className="text-sm text-[#625C55]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#110E0B] p-8 text-white md:p-12">
              <div className="flex h-14 w-14 items-center justify-center bg-[#29231E]">
                <ShieldCheck size={27} className="text-[#C2BFAF]" />
              </div>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#C2BFAF]">
                For Administrators
              </p>

              <h3 className="mt-3 text-3xl font-medium">
                More organized management.
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#AAA19A]">
                Administrators have a central platform to oversee important
                apartment activities, manage resident information and keep
                records organized.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  "Manage tenant information.",
                  "Track rent bills and payments.",
                  "Organize room allocations.",
                  "Publish announcements and updates.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      size={18}
                      className="mt-1 shrink-0 text-[#C2BFAF]"
                    />
                    <span className="text-sm text-[#AAA19A]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="mx-auto max-w-[1300px] px-6 py-24 lg:px-16 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="What Guides Us"
              title="Built around the things that matter."
              description="Good apartment management starts with clear information, organized processes and a better experience for everyone involved."
            />

            <img
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1100&q=85"
              alt="Warm and welcoming residential interior"
              className="mt-10 h-[300px] w-full object-cover md:h-[390px]"
            />
          </div>

          <div>
            {values.map((value) => (
              <div
                key={value.number}
                className="border-t border-[#DCD8D1] py-7"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-medium">{value.title}</h3>
                  <span className="text-xs text-[#A46A3C]">
                    {value.number}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-7 text-[#77716B]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="bg-[#523B32] px-6 py-24 text-center text-white lg:py-32">
        <div className="mx-auto max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4B69A]">
            The RubyResidence Experience
          </p>

          <h2 className="text-4xl font-medium leading-tight tracking-tight md:text-6xl">
            A more connected way to manage your residence.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#E0D5CC] md:text-base">
            Whether you are a tenant or an administrator, RubyResidence brings
            the essential parts of apartment living together.
          </p>

          <a
            href="/register"
            className="mt-9 inline-flex items-center gap-3 bg-[#F5F4F1] px-8 py-4 text-sm font-medium text-[#110E0B] transition hover:bg-white"
          >
            Get Started
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function ArrowDownIcon() {
  return <ArrowUpRight size={17} />;
}

export default About;