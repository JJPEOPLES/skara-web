import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Github } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    if (sectionId.startsWith('/')) {
      window.location.href = sectionId;
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navLinks = [
    { href: "#docs", label: "Documentation" },
    { href: "#api", label: "API" },
    { href: "#examples", label: "Examples" },
    { href: "/playground", label: "Playground" },
    { href: "/about", label: "About" },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md border-b border-stone-200' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-stone-600 to-stone-700 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <span className="font-display font-semibold text-xl text-stone-900">skara-js</span>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href.startsWith('/') ? link.href : link.href.substring(1))}
                  className="text-stone-600 hover:text-stone-900 transition-colors"
                  data-testid={`nav-${link.href.replace('/', '').replace('#', '')}`}
                >
                  {link.label}
                </button>
              ))}
              <Button 
                asChild 
                className="bg-stone-900 text-white hover:bg-stone-800"
                data-testid="button-github-desktop"
              >
                <a href="https://github.com/skara-js/skara" target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  GitHub
                </a>
              </Button>
            </div>

            {/* Mobile Navigation */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navLinks.map((link) => (
                    <button
                      key={link.href}
                      onClick={() => scrollToSection(link.href.startsWith('/') ? link.href : link.href.substring(1))}
                      className="text-left text-stone-600 hover:text-stone-900 transition-colors py-2"
                      data-testid={`nav-mobile-${link.href.replace('/', '').replace('#', '')}`}
                    >
                      {link.label}
                    </button>
                  ))}
                  <Button 
                    asChild 
                    className="bg-stone-900 text-white hover:bg-stone-800 w-full mt-4"
                    data-testid="button-github-mobile"
                  >
                    <a href="https://github.com/skara-js/skara" target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      GitHub
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 h-1 bg-gradient-to-r from-ancient-amber to-ancient-teal z-50 transition-all duration-300"
           style={{
             width: `${typeof window !== 'undefined' ? 
               (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100 : 0}%`
           }}
      />
    </>
  );
}
