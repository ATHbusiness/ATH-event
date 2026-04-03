import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <img
              src="/images/elite-events-logo.jpg"
              alt="Elite Events Logo"
              className="h-12 w-auto mb-2 object-contain"
            />
            <span className="text-2xl font-bold tracking-tight text-white ml-2 align-middle">
              Elite Events
            </span>
            <p className="mt-4 text-sm leading-relaxed text-neutral-500">
              Crafting unforgettable luxury experiences for the most discerning clients since 2010.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-300 mb-4">
              Navigation
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-500 hover:text-amber-500 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-300 mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "Luxury Weddings",
                "Corporate Events",
                "Social Gatherings",
                "Private Dining",
              ].map((service) => (
                <li key={service}>
                  <span className="text-sm text-neutral-500">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-300 mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-neutral-500">
              <li>hello@athevents.com</li>
              <li>+1 (555) 234-5678</li>
              <li>Beverly Hills, CA 90210</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-600">
            &copy; {new Date().getFullYear()} Elite Events. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Instagram", "Facebook", "Pinterest"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs text-neutral-600 hover:text-amber-500 transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
