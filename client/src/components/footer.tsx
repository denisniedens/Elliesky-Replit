import { Mail } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 pt-24 pb-12">
      <div className="container mx-auto px-4 text-center">
        
        {/* CTA Section */}
        <div className="max-w-3xl mx-auto mb-24 space-y-8">
          <h2 className="text-3xl md:text-5xl font-heading text-foreground">
            Bereit für deinen Look?
          </h2>
          <p className="text-xl text-muted-foreground font-light">
            Starte mit deinem Lieblingslook und baue dir deine persönliche Bommel-Kollektion auf.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-8 py-4 bg-primary text-background font-bold tracking-wide rounded hover:bg-primary/90 transition-colors w-full sm:w-auto"
            >
              Bommel ansehen
            </button>
            
            <a 
              href="mailto:info@elliesky.de"
              className="px-8 py-4 border border-white/20 text-foreground font-medium rounded hover:bg-white/5 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Mail size={18} />
              Direkt Kontakt aufnehmen
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-muted-foreground">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-display text-lg text-foreground tracking-widest">ELLIESKY</span>
            <span>Echtfell-Bommel & Fellaccessoires aus Manufakturarbeit</span>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex gap-4">
              <Link href="/datenschutz" className="hover:text-primary transition-colors">Datenschutz</Link>
              <Link href="/impressum" className="hover:text-primary transition-colors">Impressum</Link>
            </div>
            <div className="flex gap-4">
              <a href="mailto:info@elliesky.de" className="hover:text-primary transition-colors">info@elliesky.de</a>
              <span>&copy; {new Date().getFullYear()} ELLIESKY. All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
