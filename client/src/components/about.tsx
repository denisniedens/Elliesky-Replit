import { motion } from "framer-motion";
import pompomWhite from "@assets/generated_images/white_fur_pompom_with_black_tips.png";
import pompomBeige from "@assets/generated_images/beige_fur_pompom.png";
import pompomCross from "@assets/generated_images/white_fur_pompom_with_black_cross_pattern_on_dark_background.png";

export default function About() {
  const cards = [
    {
      id: 1,
      image: pompomWhite,
      title: "Arctic White",
      desc: "Mit schwarzen Spitzen",
      className: "absolute top-0 right-0 w-2/3 z-10"
    },
    {
      id: 2,
      image: pompomBeige,
      title: "Golden Nature",
      desc: "Natürliche Melierung",
      className: "absolute bottom-0 left-0 w-2/3 z-20"
    },
    {
      id: 3,
      image: pompomCross,
      title: "Cross Pattern",
      desc: "Markante Kreuz-Zeichnung",
      className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 z-30"
    }
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decor Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-heading text-foreground mb-8">
              Über <span className="text-primary">ELLIESKY</span> Bommel
            </h2>
            
            <div className="space-y-4 text-lg text-muted-foreground font-light leading-relaxed">
              <p>
                Unsere handverlesenen Echtfell-Bommel sind echte Statements. Mit einem Durchmesser von ca. 14 cm (XXL) sorgen sie für voluminöse Eleganz.
              </p>
              <p>
                Jeder Bommel ist ein absolutes Unikat mit individueller Zeichnung, Spitzen und Farbverläufen. Gefertigt in unserer deutschen Manufaktur, garantieren wir durch eine spezielle Nähtechnik die perfekte Rundung und außergewöhnliche Haltbarkeit.
              </p>
              <p>
                Spüre den Unterschied: unvergleichlich weiche Haptik, volles Volumen und keine sichtbaren Nähte. Perfektion, die man fühlen kann.
              </p>
            </div>
          </motion.div>

          {/* Product Cards */}
          <div className="relative h-[600px] w-full perspective-container">
            {cards.map((card, index) => (
              <motion.div 
                key={card.id}
                initial={{ opacity: 0, rotateY: index % 2 === 0 ? 10 : -10, z: -100 }}
                whileInView={{ opacity: 1, rotateY: 0, z: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.2 }}
                className={`${card.className} glass-panel p-4 rounded-2xl transform hover:scale-105 hover:z-50 transition-all duration-500 cursor-pointer shadow-2xl`}
              >
                <div className="aspect-square rounded-xl overflow-hidden bg-black/20">
                  <img src={card.image} alt={card.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="mt-4">
                  <h3 className="text-xl font-bold text-foreground">{card.title}</h3>
                  <p className="text-sm text-muted-foreground">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
