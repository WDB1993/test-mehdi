import { motion } from 'framer-motion';

interface Props {
  onYesClick: () => void;
  onNoClick: () => void;
  noCount: number;
}

// Les positions de fuite revues pour rester dans la zone basse
const POSITIONS = [
  { x: 40, y: 10 }, { x: -40, y: 30 }, 
  { x: 60, y: 60 }, { x: -60, y: 90 }, 
  { x: 0, y: 120 }
];

export default function ActionButtons({ onYesClick, onNoClick, noCount }: Props) {
  const noScale = Math.max(0.3, 1 - noCount * 0.15);
  const position = POSITIONS[noCount % POSITIONS.length];

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center',
      gap: '20px', 
      marginTop: '40px',
      marginBottom: '20px',
      width: '100%'
    }}>
      {/* Bouton OUI dynamique */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onYesClick}
        style={{ 
          padding: '18px 45px', fontSize: '1.4rem', borderRadius: '50px',
          background: '#ff1e56', color: 'white', border: 'none', cursor: 'pointer',
          boxShadow: '0 10px 20px rgba(255, 30, 86, 0.3)', fontWeight: 'bold'
        }}
      >
        Oui ! 💖
      </motion.button>

      {/* Bouton NON fuyant et vibrant */}
      <motion.button
        onClick={onNoClick}
        animate={{ 
          scale: noScale,
          x: noCount > 0 ? position.x : 0,
          y: noCount > 0 ? position.y : 0,
          rotate: [0, -5, 5, -5, 0] 
        }}
        transition={{ 
          type: "spring", stiffness: 400, damping: 25,
          rotate: { repeat: noCount > 0 ? Infinity : 0, duration: 0.5 }
        }}
        style={{ 
          padding: '18px 45px', fontSize: '1.4rem', borderRadius: '50px',
          background: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(10px)',
          border: '2px solid rgba(0,0,0,0.1)', cursor: 'pointer', color: '#555',
          fontWeight: 'bold'
        }}
      >
        Non
      </motion.button>
    </div>
  );
}