export function Footer() {
  const scrollTo = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8 border-t border-primary-foreground/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-medium tracking-tight mb-6">All About Nuts</h3>
            <p className="text-primary-foreground/80 font-light text-sm max-w-xs leading-relaxed">
              Premium dry fruits from Belgavi's heart. Sourced with care, delivered with confidence.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-sm tracking-wider uppercase mb-6 text-accent">Shop</h4>
            <ul className="space-y-3 font-light text-sm text-primary-foreground/80">
              <li><a href="#categories" onClick={(e) => scrollTo('categories', e)} className="hover:text-white transition-colors">Nuts & Seeds</a></li>
              <li><a href="#categories" onClick={(e) => scrollTo('categories', e)} className="hover:text-white transition-colors">Dry Fruits</a></li>
              <li><a href="#categories" onClick={(e) => scrollTo('categories', e)} className="hover:text-white transition-colors">Gifting</a></li>
              <li><a href="#categories" onClick={(e) => scrollTo('categories', e)} className="hover:text-white transition-colors">Combo Packs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-sm tracking-wider uppercase mb-6 text-accent">Company</h4>
            <ul className="space-y-3 font-light text-sm text-primary-foreground/80">
              <li><a href="#about" onClick={(e) => scrollTo('about', e)} className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#about" onClick={(e) => scrollTo('about', e)} className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#contact" onClick={(e) => scrollTo('contact', e)} className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div id="contact">
            <h4 className="font-medium text-sm tracking-wider uppercase mb-6 text-accent">Contact</h4>
            <ul className="space-y-3 font-light text-sm text-primary-foreground/80">
              <li>
                <a href="tel:9547927111" className="hover:text-white transition-colors block text-base font-medium">
                  +91 9547 927 111
                </a>
              </li>
              <li className="leading-relaxed mt-2">
                Mangalwar Peth, Tilakwadi<br />
                Belgavi, Karnataka
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center text-xs text-primary-foreground/60">
          <p>© 2026 All About Nuts. All rights reserved. Created by BusyBee</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}