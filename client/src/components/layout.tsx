import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Instagram, Mail, X } from "lucide-react";
import logoImage from "@assets/generated_images/circular_logo_for_construction_company_prarambha_infrastructures.png";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Design Your Dream", href: "/design" },
    { label: "Vastu", href: "/vastu" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
  ];

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <Link href={href}>
      <a
        className={`text-sm font-medium transition-colors hover:text-primary ${
          location === href ? "text-primary font-bold" : "text-muted-foreground"
        }`}
        onClick={() => setIsOpen(false)}
      >
        {label}
      </a>
    </Link>
  );

  return (
    <div className="flex min-h-screen flex-col font-sans">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2">
              <img src={logoImage} alt="Prarambha" className="h-12 w-12 rounded-full object-cover" />
              <div className="hidden md:flex flex-col">
                <span className="font-heading font-bold text-lg leading-none text-primary">PRARAMBHA</span>
                <span className="text-[10px] text-muted-foreground tracking-widest uppercase">Infrastructures</span>
              </div>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <NavLink key={item.href} {...item} />
            ))}
            <Link href="/contact">
              <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-white shadow-lg shadow-secondary/20 transition-all hover:-translate-y-0.5">
                Request Quote
              </Button>
            </Link>
          </nav>

          {/* Mobile Nav */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 py-4">
                <Link href="/">
                  <a className="flex items-center gap-2 mb-4" onClick={() => setIsOpen(false)}>
                    <img src={logoImage} alt="Prarambha" className="h-10 w-10 rounded-full" />
                    <span className="font-heading font-bold text-lg">Prarambha</span>
                  </a>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <NavLink key={item.href} {...item} />
                  ))}
                  <Link href="/contact">
                    <Button className="w-full bg-secondary hover:bg-secondary/90 text-white mt-4" onClick={() => setIsOpen(false)}>
                      Request Quote
                    </Button>
                  </Link>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-200 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                 <div className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center text-white font-bold text-xl">P</div>
                 <span className="font-heading font-bold text-xl text-white">Prarambha</span>
              </div>
              <p className="text-sm text-slate-400">
                Layout Designing, Building Construction, Construction Consultants. Building dreams into reality.
              </p>
            </div>
            
            <div>
              <h3 className="font-bold text-white mb-4">Services</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/projects"><a className="hover:text-secondary transition-colors">Construction</a></Link></li>
                <li><Link href="/design"><a className="hover:text-secondary transition-colors">Design Your Dream</a></Link></li>
                <li><Link href="/vastu"><a className="hover:text-secondary transition-colors">Vastu Consultation</a></Link></li>
                <li><Link href="/projects"><a className="hover:text-secondary transition-colors">Layout Planning</a></Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/about"><a className="hover:text-secondary transition-colors">About Us</a></Link></li>
                <li><Link href="/testimonials"><a className="hover:text-secondary transition-colors">Testimonials</a></Link></li>
                <li><Link href="/contact"><a className="hover:text-secondary transition-colors">Contact</a></Link></li>
                <li><Link href="/admin"><a className="hover:text-secondary transition-colors">Admin Login</a></Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Contact</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2">
                  <Phone className="h-4 w-4 mt-0.5 text-secondary" />
                  <span>+91 96060 90660</span>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="h-4 w-4 mt-0.5 text-secondary" />
                  <span>praarambh.infra1@gmail.com</span>
                </li>
                <li className="flex items-start gap-2 pt-2">
                  <a href="https://instagram.com/praarambh_infrastructures" target="_blank" rel="noopener noreferrer" className="bg-pink-600 p-2 rounded-lg text-white hover:bg-pink-700 transition-colors">
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a href="https://wa.me/919606090660" target="_blank" rel="noopener noreferrer" className="bg-green-600 p-2 rounded-lg text-white hover:bg-green-700 transition-colors">
                    <Phone className="h-4 w-4" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
            © {new Date().getFullYear()} Prarambha Infrastructures. All rights reserved.
          </div>
        </div>
      </footer>
      
      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919606090660" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-3 rounded-full shadow-lg shadow-green-500/30 hover:scale-110 transition-transform z-50 animate-in fade-in zoom-in duration-300"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/></svg>
      </a>
    </div>
  );
}
