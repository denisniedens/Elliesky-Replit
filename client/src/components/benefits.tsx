import { motion } from "framer-motion";
import { Gem, Maximize2, Scissors, Sparkles } from "lucide-react";

const features = [
  {
    icon: Gem,
    title: "Unikate durch Natur",
    description: "Jedes Stück erzählt seine eigene Geschichte durch einzigartige Fellzeichnung."
  },
  {
    icon: Maximize2,
    title: "XXL-Volumen",
    description: "Ca. 14cm Durchmesser für den ultimativen, flauschigen Look."
  },
  {
    icon: Scissors,
    title: "Ideal für DIY",
    description: "Perfekt für Mützen, Taschen oder Schlüsselanhänger selbstgemachter Kollektionen."
  },
  {
    icon: Sparkles,
    title: "Fühlbare Qualität",
    description: "Hochwertigste Verarbeitung ohne sichtbare Nähte aus deutscher Manufaktur."
  }
];

export default function Benefits() {
  return (
    <section id="products" className="py-24 bg-muted/10 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sidebar Text */}
          <div className="lg:w-1/3">
            <div className="sticky top-24">
              <h2 className="text-4xl font-heading text-foreground mb-6">Warum <br/><span className="text-primary">ELLIESKY?</span></h2>
              <p className="text-muted-foreground text-lg mb-8">
                Wir fokussieren uns auf kleine Labels und DIY-Enthusiasten, die das Besondere suchen. Kein Massenprodukt, sondern handverlesene Qualität, die deine Kreationen auf das nächste Level hebt.
              </p>
              <div className="h-1 w-24 bg-gradient-to-r from-primary to-transparent" />
            </div>
          </div>

          {/* Grid */}
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-panel p-8 rounded-xl hover:bg-white/10 transition-colors duration-300 group"
              >
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
