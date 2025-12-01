import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Impressum() {
  return (
    <div className="min-h-screen bg-background text-foreground py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors">
          <ArrowLeft size={20} /> Zurück zur Startseite
        </Link>
        
        <h1 className="text-4xl font-heading mb-8">Impressum</h1>
        
        <div className="space-y-8 font-light leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Angaben gemäß § 5 TMG</h2>
            <p>Ella Niedens<br />Waldstr. 2<br />67826 Hallgarten</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Vertreten durch</h2>
            <p>Geschäftsführerin: Ella Niedens</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Kontakt</h2>
            <p>E-Mail: info@elliesky.de</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Registereintrag</h2>
            <p>Eintragung im Handelsregister</p>
            <p>Registergericht: Amtsgericht Bad Kreuznach</p>
            <p>Wirtschafts-Identifikationsnummer: DE442595841</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Zuständige Aufsichtsbehörde</h2>
            <p>Datenschutz Rheinland-Pfalz<br />Hintere Bleiche 34,<br />55116 Mainz<br />Telefon: +49 (0) 6131 8920-0<br />E-Mail: poststelle@datenschutz.rlp.de</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
            <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Haftung für Inhalte</h2>
            <p>Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Haftung für Links</h2>
            <p>Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Urheberrecht</h2>
            <p>Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
