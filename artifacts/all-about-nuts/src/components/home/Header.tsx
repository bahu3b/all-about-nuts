import { Search, Phone } from "lucide-react";
import { Link } from "wouter";

export function Header() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-border shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <div className="flex items-center">
          <Link href="/" className="font-serif text-2xl font-semibold text-primary tracking-tight">
            All About Nuts
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <button onClick={() => scrollTo('categories')} className="text-sm font-medium text-foreground hover:text-primary transition-colors">Nuts & Seeds</button>
          <button onClick={() => scrollTo('products')} className="text-sm font-medium text-foreground hover:text-primary transition-colors">Dry Fruits</button>
          <button onClick={() => scrollTo('about')} className="text-sm font-medium text-foreground hover:text-primary transition-colors">About</button>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="p-2 text-foreground hover:text-primary transition-colors" aria-label="Search">
            <Search className="w-5 h-5" />
          </button>
          <a href="tel:9547927111" className="flex items-center space-x-2 text-primary hover:text-ring transition-colors p-2" aria-label="Call Us">
            <Phone className="w-5 h-5" />
            <span className="hidden sm:inline font-medium text-sm">9547 927 111</span>
          </a>
        </div>
      </div>
    </header>
  );
}