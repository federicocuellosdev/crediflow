import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface Coin {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  scale: number;
  rotation: number;
}

export function FloatingCoins() {
  const [coins, setCoins] = useState<Coin[]>([]);

  useEffect(() => {
    // Generar monedas aleatorias
    const generateCoins = () => {
      const newCoins: Coin[] = [];
      for (let i = 0; i < 8; i++) {
        newCoins.push({
          id: i,
          x: Math.random() * 100, // Posición X en porcentaje
          y: Math.random() * 100, // Posición Y en porcentaje
          delay: Math.random() * 4, // Delay inicial aleatorio
          duration: 3 + Math.random() * 2, // Duración entre 3-5 segundos
          scale: 0.8 + Math.random() * 0.4, // Escala entre 0.8-1.2
          rotation: Math.random() * 360 // Rotación inicial aleatoria
        });
      }
      setCoins(newCoins);
    };

    generateCoins();
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {coins.map((coin) => (
        <motion.div
          key={coin.id}
          className="absolute"
          style={{
            left: `${coin.x}%`,
            top: `${coin.y}%`,
          }}
          initial={{ 
            opacity: 0,
            scale: 0,
            rotateY: coin.rotation 
          }}
          animate={{ 
            opacity: [0, 0.3, 0.6, 0.3, 0],
            scale: [0, coin.scale, coin.scale, coin.scale, 0],
            rotateY: [coin.rotation, coin.rotation + 360, coin.rotation + 720],
            y: [0, -20, -40, -20, 0],
            x: [0, 10, -5, 8, 0]
          }}
          transition={{
            duration: coin.duration,
            delay: coin.delay,
            repeat: Infinity,
            repeatDelay: 2 + Math.random() * 3,
            ease: "easeInOut"
          }}
        >
          <div className="relative">
            {/* Sombra de la moneda */}
            <motion.div
              className="absolute inset-0 bg-black/20 rounded-full blur-sm"
              animate={{
                scale: [0.8, 1.1, 0.8],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{
                duration: coin.duration,
                delay: coin.delay,
                repeat: Infinity,
                repeatDelay: 2 + Math.random() * 3,
                ease: "easeInOut"
              }}
            />
            
            {/* Moneda Euro */}
            <motion.div
              className="w-12 h-12 bg-gradient-to-br from-yellow-400 via-yellow-300 to-yellow-600 rounded-full flex items-center justify-center text-yellow-900 border-2 border-yellow-500 shadow-lg"
              style={{
                background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)',
                boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), 0 4px 8px rgba(0,0,0,0.2)'
              }}
              animate={{
                rotateX: [0, 15, 0, -15, 0],
                rotateZ: [0, 5, 0, -5, 0]
              }}
              transition={{
                duration: coin.duration * 0.7,
                delay: coin.delay,
                repeat: Infinity,
                repeatDelay: 2 + Math.random() * 3,
                ease: "easeInOut"
              }}
            >
              <span className="text-lg font-bold drop-shadow-sm">€</span>
            </motion.div>
          </div>
        </motion.div>
      ))}
      
      {/* Partículas de brillo adicionales */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-1 h-1 bg-yellow-300 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            y: [0, -30],
            x: [0, Math.random() * 20 - 10]
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            delay: Math.random() * 6,
            repeat: Infinity,
            repeatDelay: 3 + Math.random() * 4,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  );
}