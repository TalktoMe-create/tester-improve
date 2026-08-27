import React, { useState } from 'react';
import { Search, Globe, User, Menu, X, ChevronDown, Bell, Moon, Sun, Sparkles, Check } from 'lucide-react';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenGetStarted: () => void;
  activeNavTab: string;
  setActiveNavTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSearch,
  onOpenGetStarted,
  activeNavTab,
  setActiveNavTab
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN');

  const languages = [
    { code: 'EN', name: 'English (US)' },
    { code: 'DE', name: 'Deutsch' },
    { code: 'ES', name: 'Español' },
    { code: 'FR', name: 'Français' },
    { code: 'JA', name: '日本語' },
    { code: 'ZH', name: '简体中文' }
  ];

  const navLinks = [
    { name: 'Products', href: '#products' },
    { name: 'Community', href: '#community' },
    { name: 'Markets', href: '#markets' },
    { name: 'Brokers', href: '#brokers' },
    { name: 'More', href: '#more' }
  ];

  return (
    <nav className="bg-[#ffffff] border-b border-[#dfe2e9] sticky top-0 w-full z-40">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 w-full max-w-[1280px] mx-auto">
        {/* Brand & Search */}
        <div className="flex items-center space-x-4 lg:space-x-6">
          {/* Brand Logo */}
          <div 
            id="brand-logo"
            onClick={() => setActiveNavTab('Markets')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 flex items-center justify-center text-[#181c21] group-hover:text-[#2962ff] transition-colors">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 4H3C2.45 4 2 4.45 2 5V7H22V5C22 4.45 21.55 4 21 4Z" />
                <path d="M9 19H13V9H9V19Z" />
                <path d="M15 14H19V9H15V14Z" />
                <path d="M3 14H7V9H3V14Z" />
              </svg>
            </div>
            <span className="hidden sm:inline-block font-bold text-lg tracking-tight text-[#181c21]">
              TradingView
            </span>
          </div>

          {/* Search Bar */}
          <div
            id="global-search-trigger"
            onClick={onOpenSearch}
            className="hidden md:flex items-center bg-[#f1f4fb] hover:bg-[#ebeef5] rounded-lg px-3 py-1.5 border border-transparent hover:border-[#dfe2e9] cursor-pointer transition-all duration-150 w-52 lg:w-64"
          >
            <Search className="text-[#737687] mr-2 w-4 h-4" />
            <span className="text-[#434656] text-sm flex-1 select-none">Search (Ctrl+K)</span>
            <kbd className="hidden lg:inline-block text-[10px] bg-[#ffffff] text-[#737687] px-1.5 py-0.5 rounded border border-[#dfe2e9] font-tabular">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center space-x-1 h-full">
          {navLinks.map((link) => {
            const isActive = activeNavTab === link.name;
            return (
              <button
                key={link.name}
                id={`nav-link-${link.name.toLowerCase()}`}
                onClick={() => setActiveNavTab(link.name)}
                className={`h-full flex items-center px-3 text-sm font-medium transition-colors cursor-pointer relative ${
                  isActive
                    ? 'text-[#0049db] font-semibold'
                    : 'text-[#434656] hover:text-[#181c21] hover:bg-[#f1f4fb]'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#0049db]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Trailing Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Mobile search icon */}
          <button
            id="mobile-search-btn"
            onClick={onOpenSearch}
            className="md:hidden p-2 text-[#434656] hover:text-[#181c21] hover:bg-[#f1f4fb] rounded-lg"
            title="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              id="lang-selector-btn"
              onClick={() => {
                setLangMenuOpen(!langMenuOpen);
                setProfileMenuOpen(false);
              }}
              className="hidden sm:flex items-center text-sm font-medium text-[#434656] hover:text-[#181c21] hover:bg-[#f1f4fb] px-2.5 py-1.5 rounded-lg transition-colors"
            >
              <Globe className="w-4 h-4 mr-1.5 text-[#737687]" />
              <span>{selectedLang}</span>
              <ChevronDown className="w-3.5 h-3.5 ml-1 text-[#737687]" />
            </button>

            {langMenuOpen && (
              <div 
                id="lang-dropdown-menu"
                className="absolute right-0 mt-2 w-44 bg-[#ffffff] rounded-xl shadow-lg border border-[#dfe2e9] py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100"
              >
                <div className="px-3 py-1.5 text-xs font-semibold text-[#737687] uppercase tracking-wider border-b border-[#f1f4fb]">
                  Select Language
                </div>
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setSelectedLang(l.code);
                      setLangMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 text-sm text-[#181c21] hover:bg-[#f1f4fb] transition-colors"
                  >
                    <span>{l.name}</span>
                    {selectedLang === l.code && <Check className="w-4 h-4 text-[#2962ff]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* User Profile Button */}
          <div className="relative">
            <button
              id="user-profile-btn"
              onClick={() => {
                setProfileMenuOpen(!profileMenuOpen);
                setLangMenuOpen(false);
              }}
              className="p-2 text-[#434656] hover:text-[#181c21] hover:bg-[#f1f4fb] rounded-lg transition-colors"
              title="Account"
            >
              <User className="w-5 h-5" />
            </button>

            {profileMenuOpen && (
              <div 
                id="profile-dropdown-menu"
                className="absolute right-0 mt-2 w-60 bg-[#ffffff] rounded-xl shadow-lg border border-[#dfe2e9] py-2 z-50"
              >
                <div className="px-4 py-2 border-b border-[#f1f4fb]">
                  <div className="font-semibold text-sm text-[#181c21]">Guest Trader</div>
                  <div className="text-xs text-[#737687]">SteveClarice@gmail.com</div>
                </div>
                <div className="py-1">
                  <button
                    onClick={() => {
                      setProfileMenuOpen(false);
                      onOpenGetStarted();
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-[#2962ff] hover:bg-[#f1f4fb] font-medium flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" /> Upgrade to Pro
                  </button>
                  <button
                    onClick={() => {
                      setProfileMenuOpen(false);
                      setActiveNavTab('Markets');
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-[#181c21] hover:bg-[#f1f4fb]"
                  >
                    Market Watchlist
                  </button>
                  <button
                    onClick={() => {
                      setProfileMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-[#181c21] hover:bg-[#f1f4fb]"
                  >
                    Settings & Alerts
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Get Started Button */}
          <button
            id="get-started-btn"
            onClick={onOpenGetStarted}
            className="bg-[#2962ff] hover:bg-[#0049db] text-white rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition-all duration-150 active:scale-[0.98] cursor-pointer"
          >
            Get started
          </button>

          {/* Mobile Menu Trigger */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#434656] hover:text-[#181c21] hover:bg-[#f1f4fb] rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div 
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#dfe2e9] bg-[#ffffff] px-4 py-3 space-y-1 shadow-md"
        >
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => {
                setActiveNavTab(link.name);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
                activeNavTab === link.name
                  ? 'bg-[#f1f4fb] text-[#0049db] font-semibold'
                  : 'text-[#434656] hover:bg-[#f1f4fb]'
              }`}
            >
              {link.name}
            </button>
          ))}
          <div className="pt-2 border-t border-[#f1f4fb] flex items-center justify-between">
            <span className="text-xs text-[#737687]">Language</span>
            <div className="flex gap-2">
              {['EN', 'DE', 'ES'].map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedLang(c)}
                  className={`text-xs px-2 py-1 rounded ${
                    selectedLang === c ? 'bg-[#2962ff] text-white' : 'bg-[#f1f4fb] text-[#434656]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
