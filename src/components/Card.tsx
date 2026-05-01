import { motion, AnimatePresence } from 'motion/react';
import { CardType } from '../constants';

interface CardProps {
  key?: string | number;
  card: CardType & { uniqueId: string };
  isFlipped: boolean;
  isMatched: boolean;
  onClick: () => void;
  disabled: boolean;
}

export default function Card({ card, isFlipped, isMatched, onClick, disabled }: CardProps) {
  const Icon = card.icon;

  return (
    <div 
      className="relative aspect-square cursor-pointer perspective-1000"
      onClick={() => !disabled && !isFlipped && !isMatched && onClick()}
      id={`card-${card.uniqueId}`}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        initial={false}
        animate={{ rotateY: isFlipped || isMatched ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
      >
        {/* Front (Back of the card in game terms) */}
        <div className="absolute inset-0 backface-hidden flex items-center justify-center p-4 bg-surface-card rounded-lg border-2 border-slate-700 tech-glow-primary overflow-hidden group">
          <div className="text-slate-600 group-hover:text-cyan-500/40 transition-colors">
            <Icon size={40} strokeWidth={1.5} />
          </div>
          <div className="absolute inset-0 flex items-center justify-center text-4xl text-slate-700 font-bold opacity-30">?</div>
        </div>

        {/* Back (Front of the card in game terms) */}
        <div 
          className="absolute inset-0 backface-hidden flex flex-col items-center justify-center p-4 rounded-lg border-2 rotateY-180 transition-all duration-300"
          style={{ 
            backgroundColor: isMatched ? 'rgba(52, 211, 153, 0.1)' : (isFlipped ? 'var(--color-brand-primary)' : 'var(--color-surface-card)'),
            borderColor: isMatched ? 'var(--color-brand-success)' : (isFlipped ? '#fff' : 'var(--color-surface-accent)')
          }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isFlipped || isMatched ? { scale: 1, opacity: 1 } : {}}
            className={isMatched ? 'text-brand-success' : (isFlipped ? 'text-white' : 'text-slate-200')}
          >
            <Icon size={isMatched ? 28 : 36} />
          </motion.div>
          
          <AnimatePresence>
            {isMatched && (
              <motion.span 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 font-mono text-[9px] font-bold uppercase tracking-widest text-brand-success"
              >
                {card.name}
              </motion.span>
            )}
          </AnimatePresence>
          
          {isMatched && (
            <motion.div 
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-1 right-1 text-brand-success"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-brand-success" />
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
