import { useState } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import crediflogLogo from '../assets/2d4686d628bf220e1307026ec0a8198377056ca9.png';
import ReactGA from "react-ga4";
import { trackMetaEvent } from "../lib/meta";

interface BlogHeaderProps {
  onCategoryChange?: (category: string) => void;
  onFAQClick?: () => void;
  onHomeClick?: () => void;
  activeCategory?: string;
}

export function BlogHeader({ 
  onCategoryChange, 
  onFAQClick, 
  onHomeClick,
  activeCategory 
}: BlogHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (category: string) => {
    if (onCategoryChange) {
      onCategoryChange(category);
    }
    setMobileMenuOpen(false);
  };

  const handleFAQClick = () => {
    if (onFAQClick) {
      onFAQClick();
    }
    setMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    if (onHomeClick) {
      onHomeClick();
    }
    setMobileMenuOpen(false);
  };

  const handleLoanApplicationClick = () => {
    ReactGA.event("blog_solicitud_prestamo", {
      category: "Blog",
      action: "Click",
      label: "Solicitar Préstamo"
    });
    trackMetaEvent("blog_solicitud_prestamo");
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center cursor-pointer" 
            onClick={handleLogoClick}
          >
            <img 
              src={crediflogLogo} 
              alt="Crediflow" 
              className="h-5 sm:h-6 w-auto"
            />
            <span className="ml-2 sm:ml-3 text-xl sm:text-2xl font-bold text-[#8417F1]">Blog</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6 xl:space-x-8">
            <button 
              onClick={() => handleNavClick('primer-paso')} 
              className={`text-sm transition-colors whitespace-nowrap ${
                activeCategory === 'primer-paso' 
                  ? 'text-[#6E2CB2]' 
                  : 'text-gray-700 hover:text-[#6E2CB2]'
              }`}
            >
              Tu primer paso
            </button>
            <button 
              onClick={() => handleNavClick('escala')} 
              className={`text-sm transition-colors whitespace-nowrap ${
                activeCategory === 'escala' 
                  ? 'text-[#6E2CB2]' 
                  : 'text-gray-700 hover:text-[#6E2CB2]'
              }`}
            >
              Escalá paso a paso
            </button>
            <button 
              onClick={() => handleNavClick('consejos')} 
              className={`text-sm transition-colors whitespace-nowrap ${
                activeCategory === 'consejos' 
                  ? 'text-[#6E2CB2]' 
                  : 'text-gray-700 hover:text-[#6E2CB2]'
              }`}
            >
              Consejos flowy
            </button>
            <button 
              onClick={() => handleNavClick('historias')} 
              className={`text-sm transition-colors whitespace-nowrap ${
                activeCategory === 'historias' 
                  ? 'text-[#6E2CB2]' 
                  : 'text-gray-700 hover:text-[#6E2CB2]'
              }`}
            >
              Historias que inspiran
            </button>
            <button 
              onClick={handleFAQClick} 
              className="text-sm text-gray-700 hover:text-[#6E2CB2] transition-colors whitespace-nowrap"
            >
              Preguntas frecuentes
            </button>
          </nav>

          {/* Desktop CTA Button */}
          <Button 
            onClick={handleLoanApplicationClick}
            className="hidden md:flex bg-[#FFCFAC] hover:bg-[#FFB57A] text-[#374151] text-xs lg:text-sm px-3 lg:px-4"
          >
            <span className="hidden lg:inline">SOLICITA TU PRÉSTAMO</span>
            <span className="lg:hidden">SOLICITAR</span>
          </Button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-[#6E2CB2] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4 space-y-3">
            <button 
              onClick={() => handleNavClick('primer-paso')} 
              className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                activeCategory === 'primer-paso' 
                  ? 'text-[#6E2CB2] bg-purple-50' 
                  : 'text-gray-700 hover:text-[#6E2CB2] hover:bg-gray-50'
              }`}
            >
              Tu primer paso
            </button>
            <button 
              onClick={() => handleNavClick('escala')} 
              className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                activeCategory === 'escala' 
                  ? 'text-[#6E2CB2] bg-purple-50' 
                  : 'text-gray-700 hover:text-[#6E2CB2] hover:bg-gray-50'
              }`}
            >
              Escalá paso a paso
            </button>
            <button 
              onClick={() => handleNavClick('consejos')} 
              className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                activeCategory === 'consejos' 
                  ? 'text-[#6E2CB2] bg-purple-50' 
                  : 'text-gray-700 hover:text-[#6E2CB2] hover:bg-gray-50'
              }`}
            >
              Consejos flowy
            </button>
            <button 
              onClick={() => handleNavClick('historias')} 
              className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                activeCategory === 'historias' 
                  ? 'text-[#6E2CB2] bg-purple-50' 
                  : 'text-gray-700 hover:text-[#6E2CB2] hover:bg-gray-50'
              }`}
            >
              Historias que inspiran
            </button>
            <button 
              onClick={handleFAQClick} 
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:text-[#6E2CB2] hover:bg-gray-50 transition-colors"
            >
              Preguntas frecuentes
            </button>
            <div className="px-4 pt-2">
              <Button 
                onClick={handleLoanApplicationClick}
                className="w-full bg-[#FFCFAC] hover:bg-[#FFB57A] text-[#374151]"
              >
                SOLICITA TU PRÉSTAMO
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}