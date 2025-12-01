import { motion } from "framer-motion";
import { Gem, Maximize2, Scissors, Sparkles } from "lucide-react";
import imgFurTexture from "@assets/generated_images/close_up_fur_texture_filling_frame.png";
import imgPompomMeasure from "@assets/generated_images/large_pompom_with_measuring_tape.png";
import imgDiy from "@assets/generated_images/hat_and_bag_with_pompom_accessories.png";
import imgSoftness from "@assets/generated_images/woman_enjoying_softness_of_pompom.png";

const features = [
  {
    icon: Gem,
    title: "Unikate durch Natur",
    description: "Jedes Stück erzählt seine eigene Geschichte durch einzigartige Fellzeichnung.",
    image: imgFurTexture,
    badge: "Echtfell"
  },
  {
    icon: Maximize2,
    title: "XXL-Volumen",
    description: "Ca. 14cm Durchmesser für den ultimativen, flauschigen Look.",
    image: imgPompomMeasure,
    badge: "> 14cm"
  },
  {
    icon: Scissors,
    title: "Ideal für DIY",
    description: "Perfekt für Mützen, Taschen oder Schlüsselanhänger selbstgemachter Kollektionen.",
    image: imgDiy,
    badge: "Vielseitig"
  },
  {
    icon: Sparkles,
    title: "Fühlbare Qualität",
    description: "Hochwertigste Verarbeitung ohne sichtbare Nähte aus deutscher Manufaktur.",
    image: imgSoftness,
    badge: "Premium"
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
                className="group relative h-[320px] overflow-hidden rounded-2xl cursor-pointer"
              >
                {/* Background Image */}
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors duration-500 z-10" />
                  <img 
                    src={feature.image} 
                    alt={feature.title} 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content Content */}
                <div className="relative z-20 h-full flex flex-col justify-end p-8">
                  <div className="absolute top-6 right-6">
                    <span className="px-3 py-1 bg-primary/90 text-background text-xs font-bold uppercase tracking-wider rounded-full backdrop-blur-sm">
                      {feature.badge}
                    </span>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary">
                        <feature.icon size={20} />
                      </div>
                      <h3 className="text-xl font-bold text-foreground">{feature.title}</h3>
                    </div>
                    <p className="text-white/80 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-0 group-hover:h-auto overflow-hidden">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
