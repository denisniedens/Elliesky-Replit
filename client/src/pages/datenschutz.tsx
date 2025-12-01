import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Datenschutz() {
  return (
    <div className="min-h-screen bg-background text-foreground py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors">
          <ArrowLeft size={20} /> Zurück zur Startseite
        </Link>
        
        <h1 className="text-4xl font-heading mb-8">Datenschutzerklärung</h1>
        
        <div className="space-y-8 font-light leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Einleitung und allgemeine Angaben</h2>
            <p>Vielen Dank für Ihr Interesse an unserer Website. Der Schutz Ihrer personenbezogenen Daten ist uns ein sehr wichtiges Anliegen. Im Folgenden finden Sie Informationen zum Umgang mit Ihren Daten, die durch Ihre Nutzung unserer Website erfasst werden. Die Verarbeitung Ihrer Daten erfolgt entsprechend den gesetzlichen Regelungen zum Datenschutz.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Verantwortlicher im Sinne der DSGVO</h2>
            <p>Frau Ella Niedens<br />Waldstr. 2<br />67826 Hallgarten<br />info@elliesky.de</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Kontaktdaten des Datenschutzbeauftragten</h2>
            <p>Proliance GmbH / www.datenschutzexperte.de<br />Datenschutzbeauftragter<br />Leopoldstr. 21<br />80802 München<br />datenschutzbeauftragter@datenschutzexperte.de</p>
            <p className="mt-2">Bitten nennen Sie bei der Kontaktaufnahme mit dem Datenschutzbeauftragten das Unternehmen, auf welches sich Ihre Anfrage bezieht. Bitte sehen Sie davon ab, Ihrer Anfrage sensible Informationen, wie z. B. eine Ausweiskopie, beizufügen.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Begriffsbestimmungen</h2>
            <p>Unsere Datenschutzerklärung soll für jedermann einfach und verständlich sein. In dieser Datenschutzerklärung werden in der Regel die offiziellen Begriffe der Datenschutzgrundverordnung (DSGVO) verwendet. Die offiziellen Begriffsbestimmungen werden in Art. 4 DSGVO erläutert.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Zugriff auf und Speicherung von Informationen in Endeinrichtungen</h2>
            <p>Durch die Nutzung unserer Website kann ein Zugriff auf Informationen (z.B. IP-Adresse) oder eine Speicherung von Informationen (z.B. Cookies) in Ihren Endeinrichtungen erfolgen. Mit diesem Zugriff bzw. dieser Speicherung kann eine weitere Verarbeitung personenbezogener Daten im Sinne der DSGVO verbunden sein.</p>
            <p className="mt-2">In den Fällen, in denen ein solcher Zugriff auf Informationen bzw. ein solches Speichern von Informationen zur technisch fehlerfreien Bereitstellung unserer Dienste unbedingt erforderlich ist, erfolgt dies auf Grundlage von § 25 Abs. 1 S. 1, Abs. 2 Nr. 2 TTDSG.</p>
            <p className="mt-2">In den Fällen, in denen ein solcher Vorgang anderen Zwecken (z.B. der bedarfsgerechten Gestaltung unserer Website) dient, erfolgt dieser auf Grundlage von § 25 Abs. 1 TTDSG nur mit Ihrer Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO. Die Einwilligung ist jederzeit für die Zukunft widerrufbar. Für die Verarbeitung Ihrer personenbezogenen Daten gelten die Vorgaben der DSGVO und des Bundesdatenschutzgesetzes (BDSG).</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Webhosting</h2>
            <p>Diese Website wird bei einem externen Dienstleister gehostet (Hoster). Das Hosting dieser Website erfolgt in der Europäischen Union. Personenbezogene Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert. Hierbei kann es sich v. a. um IP-Adressen, Kontaktanfragen, Meta- und Kommunikationsdaten, Websiteszugriffe und sonstige Daten, die über eine Website generiert werden, handeln.</p>
            <p className="mt-2">Die aufgelisteten Daten erheben wir, um einen reibungslosen Verbindungsaufbau der Website und eine technisch fehlerfreie Bereitstellung unserer Dienste gewährleisten zu können. Die Verarbeitung dieser Daten ist unbedingt erforderlich, um Ihnen die Website zur Verfügung zu stellen. Rechtsgrundlage für die Verarbeitung der Daten ist unser berechtigtes Interesse an einer korrekten Darstellung und Funktionsfähigkeit unserer Website gemäß Art. 6 Abs. 1 lit. f DSGVO.</p>
            <p className="mt-2">Wir haben mit dem Provider einen Auftragsverarbeitungsvertrag gemäß den Vorgaben nach Art. 28 DSGVO geschlossen, in welchem wir ihn verpflichten, die Daten unserer Kunden zu schützen und sie nicht an Dritte weiterzugeben.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Server-Logfiles</h2>
            <p>Wenn Sie unsere Website aufrufen, ist es technisch notwendig, dass über Ihren Internetbrowser Daten an unseren Webserver übermittelt werden. Folgende Daten werden während einer laufenden Verbindung zur Kommunikation zwischen Ihrem Internetbrowser und unserem Webserver aufgezeichnet:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Datum und Uhrzeit (und Zeitzone) der Anfrage</li>
              <li>Inhalt der Anforderung (Art der besuchten Website)</li>
              <li>Name der angeforderten Datei</li>
              <li>Seite, von der aus die Datei angefordert wurde</li>
              <li>Zugriffsstatus/HTTP-Statuscode</li>
              <li>Verwendeter Webbrowser (und Version und Sprache) und verwendetes Betriebssystem</li>
              <li>(Vollständige) IP-Adresse des anfordernden Rechners</li>
              <li>Übertragene Datenmenge</li>
              <li>Geräteinformationen (Bildschirmauflösung)</li>
              <li>Referrer URL</li>
              <li>JavaScript-Support</li>
              <li>Besuchte Seiten</li>
            </ul>
            <p className="mt-2">Die aufgelisteten Daten erheben wir, um einen reibungslosen Verbindungsaufbau der Website und eine technisch fehlerfreie Bereitstellung unserer Dienste gewährleisten zu können. Die Verarbeitung dieser Daten ist unbedingt erforderlich, um Ihnen die Website zur Verfügung zu stellen. Die Logdateien dienen der Auswertung der Systemsicherheit und -stabilität sowie administrativen Zwecken. Rechtsgrundlage für die Verarbeitung der Daten ist unser berechtigtes Interesse am Schutz unseres Webservers.</p>
            <p className="mt-2">Aus Gründen der technischen Sicherheit, insbesondere zur Abwehr von Angriffsversuchen auf unseren Webserver, werden diese Daten von uns kurzzeitig gespeichert. Nach spätestens sieben Tagen werden die Daten durch Verkürzung der IP-Adresse auf Domainebene anonymisiert, sodass es nicht mehr möglich ist, einen Bezug zum einzelnen Nutzer herzustellen.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Kontaktformular und Kontaktaufnahme per E-Mail</h2>
            <p>Wenn Sie uns per Kontaktformular oder E-Mail Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular bzw. Ihrer E-Mail inklusive der von Ihnen dort angegebenen personenbezogenen Daten zur Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Die Angabe einer E-Mail-Adresse ist zur Kontaktaufnahme erforderlich, die Angabe Ihres Vor- und Nachnamens und Ihrer Telefonnummer ist freiwillig. Diese Daten geben wir in keinem Fall ohne Ihre Einwilligung weiter.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Ihre Rechte</h2>
            <p>Im Folgenden finden Sie Informationen dazu, welche Betroffenenrechte das geltende Datenschutzrecht Ihnen gegenüber dem Verantwortlichen hinsichtlich der Verarbeitung Ihrer personenbezogenen Daten gewährt:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Das Recht, gemäß Art. 15 DSGVO Auskunft über Ihre von uns verarbeiteten personenbezogenen Daten zu verlangen.</li>
              <li>Das Recht, gemäß Art. 16 DSGVO unverzüglich die Berichtigung unrichtiger oder Vervollständigung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen.</li>
              <li>Das Recht, gemäß Art. 17 DSGVO die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen.</li>
              <li>Das Recht, gemäß Art. 18 DSGVO die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.</li>
              <li>Das Recht, gemäß Art. 20 DSGVO Ihre personenbezogenen Daten, die Sie uns bereitgestellt haben, in einem strukturierten, gängigen und maschinenlesbaren Format zu erhalten oder die Übermittlung an einen anderen Verantwortlichen zu verlangen.</li>
              <li>Das Recht, sich gemäß Art. 77 DSGVO bei einer Aufsichtsbehörde zu beschweren.</li>
              <li>Das Recht auf Widerruf erteilter Einwilligungen gemäß Art. 7 Abs. 3 DSGVO.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
