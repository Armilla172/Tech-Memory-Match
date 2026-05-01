import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, RotateCcw, Timer, Hash } from 'lucide-react';
import Card from './Card';
import { CardType, HARDWARE_SET, SOFTWARE_SET, CYBER_SET, DIFFICULTY_LEVELS } from '../constants';

interface GameBoardProps {
  difficulty: keyof typeof DIFFICULTY_LEVELS;
  cardSet: 'hardware' | 'software' | 'cyber';
  onGameEnd: (score: number, moves: number, time: number) => void;
}

export default function GameBoard({ difficulty, cardSet, onGameEnd }: GameBoardProps) {
  const settings = DIFFICULTY_LEVELS[difficulty];
  const [cards, setCards] = useState<(CardType & { uniqueId: string })[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isGameActive, setIsGameActive] = useState(false);
  const [lastMatch, setLastMatch] = useState<CardType | null>(null);

  const currentSet = useMemo(() => {
    switch (cardSet) {
      case 'software': return SOFTWARE_SET;
      case 'cyber': return CYBER_SET;
      default: return HARDWARE_SET;
    }
  }, [cardSet]);

  const initGame = () => {
    const numPairs = settings.grid / 2;
    const selectedCards = [...currentSet].sort(() => 0.5 - Math.random()).slice(0, numPairs);
    const gameCards = [...selectedCards, ...selectedCards]
      .sort(() => 0.5 - Math.random())
      .map((card, index) => ({ ...card, uniqueId: `${card.id}-${index}` }));
    
    setCards(gameCards);
    setFlippedIds([]);
    setMatchedIds([]);
    setMoves(0);
    setTimer(0);
    setIsGameActive(true);
    setLastMatch(null);
  };

  useEffect(() => {
    initGame();
  }, [difficulty, cardSet]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isGameActive && matchedIds.length < cards.length) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isGameActive, matchedIds.length, cards.length]);

  const handleCardClick = (uniqueId: string) => {
    if (flippedIds.length === 2) return;
    
    const newFlipped = [...flippedIds, uniqueId];
    setFlippedIds(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const card1 = cards.find(c => c.uniqueId === newFlipped[0]);
      const card2 = cards.find(c => c.uniqueId === newFlipped[1]);

      if (card1?.id === card2?.id) {
        setMatchedIds(prev => [...prev, newFlipped[0], newFlipped[1]]);
        setFlippedIds([]);
        setLastMatch(card1 || null);
        
        if (matchedIds.length + 2 === cards.length) {
          setIsGameActive(false);
          onGameEnd(100, moves + 1, timer);
        }
      } else {
        setTimeout(() => {
          setFlippedIds([]);
        }, 1000);
      }
    }
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full h-full" id="game-panel-container">
      {/* Sidebar: Learning Mode Info */}
      <aside className="w-full lg:w-72 flex flex-col gap-4">
        <div className="flex-1 bg-slate-800/50 border border-slate-700 rounded-xl p-5 flex flex-col min-h-[300px]">
          <div className="flex items-center gap-2 mb-4">
            <motion.span 
              animate={{ opacity: [1, 0.4, 1] }} 
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-cyan-400" 
            />
            <h2 className="text-[10px] font-bold uppercase tracking-wider text-slate-300">Learning Mode: Active</h2>
          </div>
          
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {lastMatch ? (
                <motion.div 
                  key={lastMatch.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="mb-6 p-4 bg-slate-900 border-l-4 border-brand-success rounded-r-lg"
                >
                  <p className="text-[10px] uppercase text-brand-success font-bold mb-1">Recent Match Found</p>
                  <h3 className="text-lg font-bold text-white font-mono">{lastMatch.name}</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed italic">
                    "{lastMatch.info}"
                  </p>
                </motion.div>
              ) : (
                <div className="mb-6 p-4 bg-slate-900/50 border border-dashed border-slate-700 rounded-lg flex flex-col items-center justify-center text-center py-12">
                   <Info size={32} className="text-slate-700 mb-2" />
                   <p className="text-[10px] text-slate-600 uppercase font-mono">Awaiting Synchronization</p>
                </div>
              )}
            </AnimatePresence>

            <div className="p-4 bg-slate-800 border border-slate-700 rounded-lg">
              <p className="text-[10px] uppercase text-slate-500 font-bold mb-3">System Metrics</p>
              <ul className="text-[11px] text-slate-400 space-y-3">
                <li className="flex gap-2 items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                  <span>Hardware is coded blue.</span>
                </li>
                <li className="flex gap-2 items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-success" />
                  <span>Matches reveal intelligence.</span>
                </li>
                <li className="flex gap-2 items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                  <span>Ops increase on failure.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
              <motion.div 
                animate={{ width: `${(matchedIds.length / cards.length) * 100}%` }}
                className="h-full bg-brand-primary" 
              />
            </div>
            <p className="text-[10px] text-slate-500 mt-2 text-center uppercase font-mono tracking-tighter">
              Level Progress: {Math.round((matchedIds.length / cards.length) * 100)}%
            </p>
          </div>
        </div>
      </aside>

      {/* Main Gameplay Area */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Stats Bar */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex gap-8">
            <div className="text-left">
              <span className="block text-[9px] uppercase tracking-widest text-slate-500 mb-1">Time Active</span>
              <span className="text-xl font-mono text-brand-primary font-bold">{formatTime(timer)}</span>
            </div>
            <div className="text-left">
              <span className="block text-[9px] uppercase tracking-widest text-slate-500 mb-1">Sync Ratio</span>
              <span className="text-xl font-mono text-brand-success font-bold">{matchedIds.length / 2}/{cards.length / 2}</span>
            </div>
            <div className="text-left">
              <span className="block text-[9px] uppercase tracking-widest text-slate-500 mb-1">Total Ops</span>
              <span className="text-xl font-mono text-slate-300 font-bold">{moves.toString().padStart(2, '0')}</span>
            </div>
          </div>

          <button 
            onClick={initGame}
            className="px-6 py-2 bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded text-[10px] text-white font-bold transition-all uppercase tracking-widest flex items-center gap-2 group"
          >
            <RotateCcw size={12} className="group-hover:rotate-180 transition-transform duration-500" />
            Restart
          </button>
        </div>

        {/* Grid Container */}
        <div className="flex-1 bg-slate-800/30 rounded-2xl border border-slate-700/50 p-4">
          <div 
            className="grid gap-3 sm:gap-4"
            style={{ gridTemplateColumns: `repeat(${settings.cols}, minmax(0, 1fr))` }}
          >
            {cards.map(card => (
              <Card 
                key={card.uniqueId}
                card={card}
                isFlipped={flippedIds.includes(card.uniqueId)}
                isMatched={matchedIds.includes(card.uniqueId)}
                onClick={() => handleCardClick(card.uniqueId)}
                disabled={!isGameActive || flippedIds.length === 2}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
