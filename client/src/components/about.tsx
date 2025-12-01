import { motion } from "framer-motion";
import pompomWhite from "@assets/generated_images/white_fur_pompom_with_black_tips.png";
import pompomBeige from "@assets/generated_images/beige_fur_pompom.png";

export default function About() {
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
            <motion.div 
              initial={{ opacity: 0, rotateY: 10, z: -100 }}
              whileInView={{ opacity: 1, rotateY: 0, z: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="absolute top-0 right-0 w-3/4 glass-panel p-4 rounded-2xl z-10 transform hover:scale-105 transition-transform duration-500"
            >
              <div className="aspect-square rounded-xl overflow-hidden bg-black/20">
                <img src={pompomWhite} alt="Weißer Bommel" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="mt-4">
                <h3 className="text-xl font-bold text-foreground">Arctic White</h3>
                <p className="text-sm text-muted-foreground">Mit schwarzen Spitzen</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, rotateY: -10, z: -100 }}
              whileInView={{ opacity: 1, rotateY: 0, z: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute bottom-0 left-0 w-3/4 glass-panel p-4 rounded-2xl z-20 transform hover:scale-105 transition-transform duration-500"
            >
              <div className="aspect-square rounded-xl overflow-hidden bg-black/20">
                <img src={pompomBeige} alt="Beige Bommel" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="mt-4">
                <h3 className="text-xl font-bold text-foreground">Golden Nature</h3>
                <p className="text-sm text-muted-foreground">Natürliche Melierung</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
