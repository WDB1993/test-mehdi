import { motion } from 'framer-motion';

export default function DatePlanner() {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      padding: '20px', 
      width: '100%' 
    }}>
      <h2 style={{ color: '#ff1e56' }}>Notre voyage</h2>

      {/* Cœur en pointillés façon "trajectoire" */}
      <svg viewBox="0 0 200 200" style={{ width: '100%', maxWidth: '400px' }}>
        {/* Le tracé du cœur */}
        <path 
          d="M100 180 C 20 120, 20 60, 60 40 C 80 40, 100 60, 100 60 C 100 60, 120 40, 140 40 C 180 60, 180 120, 100 180 Z" 
          fill="none" 
          stroke="#ff1e56" 
          strokeWidth="3" 
          strokeDasharray="6,6" 
        />
        
        {/* Icône de départ (le marqueur de position) */}
        <text x="20" y="150" fontSize="30">📍</text>
        
        {/* Icône de fin (l'avion ou une destination) */}
        <motion.text 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          x="160" y="50" 
          fontSize="30"
        >
          ✈️
        </motion.text>
      </svg>
      
      <p>Suivez le tracé pour planifier les étapes !</p>
    </div>
  );
}