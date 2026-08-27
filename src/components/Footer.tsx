import React from 'react';

export const Footer: React.FC = () => {
  const footerLinks = [
    { label: 'Features', href: '#' },
    { label: 'Pricing', href: '#' },
    { label: 'Social Network', href: '#' },
    { label: 'Terms of Use', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Cookies', href: '#' }
  ];

  return (
    <footer 
      id="main-footer"
      className="bg-[#ffffff] border-t border-[#dfe2e9] w-full mt-auto"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-[#5a5e6b] text-xs font-medium">
          <span>© 2024 TradingView, Inc.</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs text-[#606471] hover:text-[#0049db] transition-colors cursor-pointer font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
