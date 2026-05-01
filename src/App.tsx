import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Layout, ShieldCheck, Trophy, ChevronRight, Terminal } from 'lucide-react';
import GameBoard from './components/GameBoard';
import { DIFFICULTY_LEVELS } from './constants';

type GameState = 'lobby' | 'playing' | 'results';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('lobby');
  const [difficulty, setDifficulty] = useState<keyof typeof DIFFICULTY_LEVELS>('EASY');
  const [cardSet, setCardSet] = useState<'hardware' | 'software' | 'cyber'>('hardware');
  const [lastResults, setLastResults] = useState({ score: 0, moves: 0, time: 0 });

  const handleGameEnd = (score: number, moves: number, time: number) => {
    setLastResults({ score, moves, time });
    setTimeout(() => {
      setGameState('results');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-900 border-x border-slate-800 flex flex-col items-center max-w-6xl mx-auto shadow-2xl relative overflow-hidden">
      {/* Background visual flair */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-primary/0 via-brand-primary to-brand-primary/0 opacity-50" />
      
      {/* Header */}
      <header className="w-full h-20 bg-slate-800 border-b border-slate-700 flex items-center justify-between px-8 shrink-0 relative z-10">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-brand-primary rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.3)]">
            <Cpu className="w-6 h-6 text-slate-900" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white uppercase">Tech Memory Match</h1>
            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">Comp_Arch_Studio v1.0.4</p>
          </div>
        </div>

        <div className="hidden md:flex gap-8 items-center">
          <div className="text-center">
            <span className="block text-[8px] uppercase tracking-widest text-slate-500 mb-0.5">Session Status</span>
            <span className="text-xs font-mono text-brand-primary font-bold uppercase flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
              Connected
            </span>
          </div>
          <div className="text-center">
            <span className="block text-[8px] uppercase tracking-widest text-slate-500 mb-0.5">Module Base</span>
            <span className="text-xs font-mono text-slate-200 font-bold uppercase">{cardSet}</span>
          </div>
        </div>

        {gameState !== 'lobby' && (
          <button 
            onClick={() => setGameState('lobby')}
            className="px-6 py-2 bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded text-[10px] text-white font-bold transition-all uppercase tracking-widest"
          >
            Lobby
          </button>
        )}
      </header>

      <main className="w-full flex-1 p-6 flex flex-col relative z-10">
        <AnimatePresence mode="wait">
          {gameState === 'lobby' && (
            <motion.div 
              key="lobby"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full">
                <div className="space-y-8">
                  <div>
                    <h2 className="text-4xl font-bold text-white mb-4 leading-tight tracking-tight">Technical Training <br/><span className="text-brand-primary">Terminal</span></h2>
                    <p className="text-slate-400 text-sm leading-relaxed max-w-md">
                      Calibrate your cognitive mapping by identifying core technical architecture components. Select a dataset and load intensity to begin.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">A_Dataset_Selection</span>
                    <div className="grid gap-3">
                      {[
                        { id: 'hardware', name: '01: Hardware', icon: Cpu, desc: 'Core system components' },
                        { id: 'software', name: '02: Software', icon: Layout, desc: 'Programming paradigms' },
                        { id: 'cyber', name: '03: Security', icon: ShieldCheck, desc: 'Protection protocols' },
                      ].map((set) => (
                        <button
                          key={set.id}
                          onClick={() => setCardSet(set.id as any)}
                          className={`p-4 rounded-xl tech-border flex items-center gap-4 transition-all text-left group ${
                            cardSet === set.id ? 'bg-slate-800 border-brand-primary' : 'bg-slate-800/40 hover:bg-slate-800'
                          }`}
                        >
                          <div className={`p-2.5 rounded-lg ${cardSet === set.id ? 'bg-brand-primary text-slate-900' : 'bg-slate-700 text-slate-400'}`}>
                            <set.icon size={20} />
                          </div>
                          <div>
                            <p className={`text-sm font-bold uppercase font-mono ${cardSet === set.id ? 'text-white' : 'text-slate-400'}`}>{set.name}</p>
                            <p className="text-[10px] text-slate-600">{set.desc}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-8 lg:pt-20">
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">B_System_Load</span>
                    <div className="grid grid-cols-3 gap-3">
                      {(Object.keys(DIFFICULTY_LEVELS) as Array<keyof typeof DIFFICULTY_LEVELS>).map((level) => (
                        <button
                          key={level}
                          onClick={() => setDifficulty(level)}
                          className={`py-6 px-2 rounded-xl tech-border flex flex-col items-center justify-center gap-2 transition-all group ${
                            difficulty === level 
                              ? 'bg-slate-800 border-brand-primary' 
                              : 'bg-slate-800/40 hover:bg-slate-800'
                          }`}
                        >
                          <span className={`text-[10px] font-bold font-mono tracking-widest ${difficulty === level ? 'text-brand-primary' : 'text-slate-500'}`}>{level}</span>
                          <span className="text-[8px] text-slate-600 uppercase">Grid: {DIFFICULTY_LEVELS[level].grid}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => setGameState('playing')}
                    className="w-full py-5 bg-brand-primary hover:bg-cyan-300 text-slate-900 font-bold uppercase tracking-[0.2em] rounded-xl transition-all shadow-[0_10px_30px_rgba(34,211,238,0.2)] hover:translate-y-[-2px] active:translate-y-[1px] text-sm"
                  >
                    Initiate Boot Sequence
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {gameState === 'playing' && (
            <motion.div 
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1"
            >
              <GameBoard 
                difficulty={difficulty}
                cardSet={cardSet}
                onGameEnd={handleGameEnd}
              />
            </motion.div>
          )}

          {gameState === 'results' && (
            <motion.div 
              key="results"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full text-center"
            >
              <div className="relative mb-12">
                <div className="w-32 h-32 bg-slate-800 rounded-full border border-slate-700 flex items-center justify-center relative z-10 shadow-2xl">
                  <Trophy size={64} className="text-brand-primary" />
                </div>
                <motion.div 
                  className="absolute inset-[-10px] border border-cyan-500/20 rounded-full"
                  animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.2, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </div>

              <h2 className="text-3xl font-mono font-bold text-white mb-2 uppercase tracking-tight">Session Synchronized</h2>
              <p className="text-slate-500 font-mono text-[10px] tracking-[0.4em] uppercase mb-12">Neural_Pathways_Validated</p>

              <div className="grid grid-cols-2 gap-4 w-full mb-12">
                <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2">Completion Time</p>
                  <p className="text-3xl font-mono text-brand-primary font-bold tracking-tighter">
                    {Math.floor(lastResults.time / 60)}:{(lastResults.time % 60).toString().padStart(2, '0')}
                  </p>
                </div>
                <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2">Efficiency Rating</p>
                  <p className="text-3xl font-mono text-white font-bold tracking-tighter">{lastResults.moves} <span className="text-xs text-slate-600 ml-1 uppercase">Ops</span></p>
                </div>
              </div>

              <div className="flex gap-4 w-full">
                <button 
                  onClick={() => setGameState('playing')}
                  className="flex-1 py-4 bg-white text-slate-900 font-bold uppercase text-xs tracking-[0.2em] rounded-xl hover:bg-slate-100 transition-colors"
                >
                  Re-Sync
                </button>
                <button 
                  onClick={() => setGameState('lobby')}
                  className="flex-1 py-4 bg-slate-800 border border-slate-700 text-slate-300 font-bold uppercase text-xs tracking-[0.2em] rounded-xl hover:bg-slate-700 transition-colors"
                >
                  Return_Lobby
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <footer className="w-full h-12 bg-slate-900 border-t border-slate-800 px-8 flex items-center justify-between text-[8px] text-slate-600 font-mono tracking-widest uppercase relative z-10 shrink-0">
        <div className="flex gap-6">
          <span>Session_Logs: 0x48A</span>
          <span>Buffer_State: Stable</span>
        </div>
        <div className="flex gap-4">
          <span className="italic">Project: Tech Memory Match Lab</span>
          <span className="text-brand-primary opacity-50">© 2026 Ais_Build</span>
        </div>
      </footer>
    </div>
  );
}
