import React from "react";

const currentYear = new Date().getFullYear();

const footerLinks = [
  { label: "About", link: "/about" },
  { label: "Services", link: "/services" },
  { label: "Resources", link: "/resources" },
  { label: "Contact", link: "/contact" },
  { label: "Privacy Policy", link: "/privacy" },
  { label: "Terms of Use", link: "/terms" },
];

const Footer = () => {
  return (
    <footer
      className="mt-16 border-t border-white/10 bg-black/40 backdrop-blur-sm"
      aria-label="Site footer"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Top row: logo + quick info */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-base font-semibold text-white">
              InSuccess
            </p>
            <p className="mt-1 text-sm text-gray-400 max-w-md">
              Helping Canadians get out of debt and move toward financial
              freedom, one step at a time.
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-4">
              {footerLinks.map(({ label, link }) => (
                <li key={label}>
                  <a
                    href={link}
                    className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <hr className="my-6 border-white/10" />

        {/* Bottom row: socials + legal */}
        <div className="flex flex-col gap-4 items-center justify-between md:flex-row">
          {/* Social links */}
          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/company/in-success/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-gray-400 hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://www.facebook.com/groups/501903380213485"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-gray-400 hover:text-white transition-colors"
            >
              Facebook
            </a>
          </div>

          {/* Copyright + small print */}
          <div className="text-center md:text-right">
            <p className="text-sm text-gray-400">
              © {currentYear} InSuccess. All rights reserved.
            </p>
            <p className="mt-1 text-[11px] text-gray-500 max-w-md md:ml-auto">
              Information on this site is for educational purposes only and
              does not constitute financial or legal advice. Speak with a
              licensed professional before making financial decisions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
