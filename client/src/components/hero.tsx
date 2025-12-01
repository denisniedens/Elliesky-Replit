import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/abstract_dark_luxury_background_with_glass_shards.png";
import { ArrowDown, ShoppingBag } from "lucide-react";

export default function Hero() {
  const shardVariants = {
    hidden: { opacity: 0, x: Math.random() * 1000 - 500, y: Math.random() * 1000 - 500, rotate: Math.random() * 360 },
    visible: { 
      opacity: 1, 
      x: 0, 
      y: 0, 
      rotate: 0,
      transition: { duration: 1.5, ease: "easeOut" as const }
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background with Parallax-like feel */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/60 z-10" />
        <img 
          src={heroBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-80 scale-105 animate-pulse"
          style={{ animationDuration: '10s' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        
        {/* Animated Logo Construction */}
        <div className="mb-8 relative h-32 md:h-48 flex items-center justify-center perspective-container">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-6xl md:text-9xl font-display font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-primary to-primary/50 drop-shadow-2xl"
          >
            ELLIESKY
          </motion.h1>
          
          {/* Decorative Shards Animation Overlay */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              variants={shardVariants}
              initial="hidden"
              animate="visible"
              className="absolute w-12 h-12 border border-primary/30 bg-white/5 backdrop-blur-sm rotate-45"
              style={{ 
                top: `${Math.random() * 100}%`, 
                left: `${Math.random() * 100}%` 
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="space-y-8"
        >
          <p className="text-xl md:text-2xl text-foreground/80 font-light max-w-2xl mx-auto leading-relaxed">
            Handverlesene Echtfell-Bommel aus deutscher Manufaktur – jedes Stück ein Unikat, gefertigt für Mützen, Taschen und deine DIY-Projekte.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-4">
            <button 
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-none border border-primary text-primary font-heading tracking-wider uppercase transition-all hover:bg-primary hover:text-background focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-2">
                Jetzt Bommel entdecken <ShoppingBag className="w-4 h-4" />
              </span>
              <div className="absolute inset-0 bg-primary/10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce text-primary/50"
      >
        <ArrowDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}
