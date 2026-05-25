/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { playClick, playSuccess, playFail, speakText } from "../../utils/audio";
import { Hammer, Sparkles, AlertCircle, HelpCircle, RefreshCw, Volume2 } from "lucide-react";

interface RainforestNestProps {
  onComplete: (score: number) => void;
}

interface Material {
  id: string;
  name: string;
  icon: string;
  desc: string;
  type: "correct" | "incorrect";
  requiredLayer?: number; // 1 = base, 2 = padding, 3 = lining
}

export default function RainforestNest({ onComplete }: RainforestNestProps) {
  const [currentLayer, setCurrentLayer] = useState<number>(0); // 0 = empty, 1 = twigs, 2 = leaves, 3 = moss (complete!)
  const [attemptFeedback, setAttemptFeedback] = useState<{ text: string; isError: boolean } | null>(null);
  const [laidEgg, setLaidEgg] = useState<boolean>(false);

  const materials: Material[] = [
    {
      id: "twigs",
      name: "Sturdy Twigs",
      icon: "🪵",
      desc: "Creates a strong and sturdy floor foundation inside the hollow tree.",
      type: "correct",
      requiredLayer: 1,
    },
    {
      id: "leaves",
      name: "Broad Dry Leaves",
      icon: "🍂",
      desc: "Pads the hard wood with soft dry leaves to insulate against wet rain.",
      type: "correct",
      requiredLayer: 2,
    },
    {
      id: "moss",
      name: "Fluffy Forest Moss",
      icon: "🌱",
      desc: "An incredibly soft, pillowy green sponge perfect for warm eggs.",
      type: "correct",
      requiredLayer: 3,
    },
    {
      id: "cactus",
      name: "Sharp Cactus Spikes",
      icon: "🌵",
      desc: "Sharp needles from dry deserts. Ouch!",
      type: "incorrect",
    },
    {
      id: "plastic",
      name: "Discarded Plastic Bottle",
      icon: "🍼",
      desc: "Man-made plastic trash that does not belong in the forest.",
      type: "incorrect",
    },
    {
      id: "stones",
      name: "Heavy Rough Rocks",
      icon: "🪨",
      desc: "Too heavy and rough, they could crack delicate speckled toucan eggs!",
      type: "incorrect",
    },
  ];

  const handleMaterialClick = (material: Material) => {
    playClick();

    if (material.type === "incorrect") {
      playFail();
      let msg = "";
      if (material.id === "cactus") msg = "Ouch! Those spikes are way too sharp. Toucan would get poked!";
      if (material.id === "plastic") msg = "Oh no! Plastic bottles are trash, not nesting materials. We should recycle it!";
      if (material.id === "stones") msg = "Whoops! Heavy rocks are too hard and rough. They might crack the delicate eggs!";
      
      setAttemptFeedback({ text: msg, isError: true });
      speakText(msg);
      return;
    }

    // Material is correct, check sequence
    if (material.requiredLayer === currentLayer + 1) {
      playSuccess();
      const nextLayer = currentLayer + 1;
      setCurrentLayer(nextLayer);
      
      let msg = "";
      if (nextLayer === 1) msg = "Excellent! You laid the sturdy twigs. Now we have a strong wood foundation!";
      if (nextLayer === 2) msg = "Great job! A layer of soft leaves keeps the cold rainforest dampness away!";
      if (nextLayer === 3) msg = "Perfect! The fluffy forest moss is complete! It looks so incredibly cozy.";

      setAttemptFeedback({ text: msg, isError: false });
      speakText(msg);

      if (nextLayer === 3) {
        // Trigger egg laying animation in 1.5 seconds
        setTimeout(() => {
          setLaidEgg(true);
          playSuccess();
          speakText("Look! Now that the nest is snug, the Toucan laid an egg! A cute baby toucan will hatch soon.");
        }, 2200);
      }
    } else {
      playFail();
      let msg = "";
      if (currentLayer === 0) msg = "Wait on that! Before adding soft beds, we need sturdy twigs first to construct a strong floor.";
      if (currentLayer === 1 && material.id === "moss") msg = "Not quite! Moss is too fine. We need broad dry leaves first to pad the gaps in the wood.";
      
      setAttemptFeedback({ text: msg, isError: true });
      speakText(msg);
    }
  };

  const handleReset = () => {
    playClick();
    setCurrentLayer(0);
    setLaidEgg(false);
    setAttemptFeedback(null);
  };

  return (
    <div id="rainforest-game-root" className="relative w-full rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-gradient-to-b from-emerald-150 via-emerald-50 to-white min-h-[500px] flex flex-col">
      
      {/* Game Header */}
      <div className="bg-emerald-600 text-white py-3 px-6 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <Hammer className="w-5 h-5 text-yellow-300 animate-pulse" />
          <h3 className="font-bold font-sans tracking-tight text-lg">Rainforest Game: Nest Architect!</h3>
        </div>
        <button
          onClick={handleReset}
          className="p-1 px-3 bg-emerald-700 hover:bg-emerald-800 transition rounded-full text-xs flex items-center gap-1 cursor-pointer font-sans"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Restart
        </button>
      </div>

      {/* Instructions */}
      <div className="p-4 bg-emerald-50/85 border-b border-emerald-100 flex items-center gap-3">
        <Sparkles className="w-5 h-5 text-emerald-600 flex-shrink-0 animate-spin-slow" />
        <p className="text-gray-700 text-sm md:text-base leading-relaxed">
          <strong>Mission:</strong> Build a warm cavity nest for the Toco Toucan! Click on the materials in order to layer them: <span className="font-semibold text-emerald-800">1. Base twigs</span>, then <span className="font-semibold text-emerald-800">2. Dry leaves</span>, and finally <span className="font-semibold text-emerald-800">3. Soft moss</span>.
        </p>
      </div>

      {/* Main Interactive Workboard */}
      <div className="relative flex-1 w-full h-[320px] md:h-[350px] bg-gradient-to-b from-emerald-100 to-emerald-250 border-b border-emerald-100 overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Half: Tree Cavity Display */}
        <div className="flex-1 relative flex items-center justify-center p-4">
          
          {/* Rainforest Leafy Canopy Background */}
          <div className="absolute top-2 left-2 w-16 h-16 rounded-full bg-emerald-400 opacity-20 filter blur-sm"></div>
          <div className="absolute top-6 right-8 w-24 h-24 rounded-full bg-green-500 opacity-20 filter blur-md"></div>
          
          <div className="relative w-64 h-64 bg-amber-950/20 border-8 border-amber-900 rounded-t-[100px] rounded-b-[40px] shadow-2xl flex flex-col items-center justify-end overflow-hidden pb-4">
            {/* Hollow Opening Inner Shadow */}
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 to-amber-950/45 pointer-events-none"></div>

            {/* Tree Hollow Label */}
            <div className="absolute top-4 text-center z-10 text-[9px] font-mono text-amber-200/50 uppercase tracking-widest">
              Tree Cavity Hollow
            </div>

            {/* NEST LAYERS - Layered over each other based on current state */}
            {currentLayer >= 1 && (
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="absolute bottom-6 w-[85%] h-14 z-10"
              >
                {/* Twigs SVG graphic */}
                <svg className="w-full h-full text-amber-800 filter drop-shadow" viewBox="0 0 100 30" fill="currentColor">
                  <path d="M5,25 Q40,15 95,25" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path d="M10,20 Q60,10 90,20" stroke="currentColor" strokeWidth="3" fill="none" />
                  <path d="M15,28 Q50,18 85,28" stroke="currentColor" strokeWidth="3.5" fill="none" />
                  <line x1="20" y1="12" x2="40" y2="28" stroke="currentColor" strokeWidth="2.5" />
                  <line x1="80" y1="12" x2="60" y2="28" stroke="currentColor" strokeWidth="2.5" />
                  <line x1="30" y1="28" x2="65" y2="15" stroke="currentColor" strokeWidth="2" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-sans font-bold text-amber-300 pointer-events-none drop-shadow-md">
                  1. Sturdy Foundation
                </div>
              </motion.div>
            )}

            {currentLayer >= 2 && (
              <motion.div 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="absolute bottom-[42px] w-[80%] h-12 z-20"
              >
                {/* Leaves SVG graphic */}
                <svg className="w-full h-full text-amber-600/90" viewBox="0 0 100 25" fill="currentColor">
                  {/* Scatter leaves */}
                  <ellipse cx="25" cy="12" rx="14" ry="6" transform="rotate(-5 25 12)" />
                  <ellipse cx="50" cy="16" rx="16" ry="7" transform="rotate(2 50 16)" />
                  <ellipse cx="75" cy="11" rx="14" ry="6" transform="rotate(7 75 11)" />
                  <ellipse cx="37" cy="18" rx="12" ry="5" transform="rotate(-15 37 18)" />
                  <ellipse cx="62" cy="18" rx="12" ry="5" transform="rotate(15 62 18)" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-sans font-bold text-orange-200 pointer-events-none drop-shadow-md">
                  2. Leafy Insulating Pad
                </div>
              </motion.div>
            )}

            {currentLayer >= 3 && (
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="absolute bottom-[54px] w-[75%] h-10 z-35"
              >
                {/* Moss puff shape */}
                <div className="w-full h-full bg-emerald-500 rounded-t-full border-t border-emerald-300 opacity-90 flex items-center justify-center relative">
                  <div className="absolute -top-1 w-6 h-3 bg-emerald-400 rounded-full"></div>
                  <div className="absolute -top-1 right-4 w-5 h-2 bg-emerald-400 rounded-full"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-[10px] font-sans font-bold text-white pointer-events-none drop-shadow-md">
                    3. Fluffy Moss Lining
                  </div>
                </div>
              </motion.div>
            )}

            {/* Cute animated Toucan mascot inside/above the hollow cavity */}
            <div className="absolute left-[38%] top-[10%] w-16 h-20 z-30 pointer-events-none">
              <motion.div
                animate={laidEgg ? { y: [0, -12, 0] } : { y: [0, -4, 0] }}
                transition={laidEgg ? { duration: 1.5, repeat: 1 } : { duration: 3, repeat: Infinity }}
              >
                {/* Toucan vector-like drawing with SVG */}
                <svg className="w-16 h-20" viewBox="0 0 64 80">
                  {/* Body black */}
                  <ellipse cx="32" cy="48" rx="16" ry="20" fill="#111827" />
                  {/* Chest white/yellow */}
                  <ellipse cx="36" cy="42" rx="11" ry="11" fill="#FEF08A" />
                  {/* Eye ring blue */}
                  <circle cx="28" cy="24" r="9" fill="#0284C7" />
                  <circle cx="28" cy="24" r="5" fill="#38BDF8" />
                  <circle cx="28" cy="24" r="2.5" fill="#000" />
                  {/* Famous huge Toucan Beak */}
                  <path d="M 22,20 C 14,16 2,12 0,22 C 0,32 12,32 22,28 Z" fill="#F97316" />
                  {/* Beak tip red */}
                  <path d="M 6,14 C 2,13 0,18 0,22 C 0,24 2,24 6,21 Z" fill="#EF4444" />
                </svg>
              </motion.div>
            </div>

            {/* Speckled egg appears once lining is complete! */}
            {laidEgg && (
              <motion.div
                initial={{ scale: 0, y: -20 }}
                animate={{ scale: 1, y: 0 }}
                className="absolute bottom-[62px] left-[45%] w-7 h-9 bg-yellow-50 border-2 border-yellow-200 rounded-[50%_50%_50%_50%/_60%_60%_40%_40%] z-40 shadow flex items-center justify-center overflow-hidden"
              >
                {/* Speckles */}
                <div className="absolute top-2 left-1.5 w-1 h-1 bg-amber-600 rounded-full opacity-65"></div>
                <div className="absolute bottom-3 right-1 w-1 h-1 bg-amber-650 rounded-full opacity-65"></div>
                <div className="absolute top-4 right-2 w-1.5 h-1 bg-amber-650 rounded-full opacity-65"></div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Right Half: Material Shelf */}
        <div id="material-shelf" className="flex-1 p-5 flex flex-col justify-between bg-white/70 backdrop-blur-sm">
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-800 mb-2">
              Construction Inventory
            </h4>
            
            <div className="grid grid-cols-2 gap-2">
              {materials.map((mat) => {
                const isSelected = mat.type === "correct" && currentLayer >= (mat.requiredLayer || 0);
                return (
                  <button
                    key={mat.id}
                    onClick={() => handleMaterialClick(mat)}
                    disabled={laidEgg}
                    className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-all duration-200 select-none cursor-pointer
                      ${isSelected 
                        ? "bg-emerald-50 border-emerald-300 text-emerald-900 pointer-events-none opacity-60"
                        : laidEgg 
                          ? "bg-gray-50 border-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-white hover:bg-emerald-50/50 border-slate-200 hover:border-emerald-300 active:scale-95 shadow-sm"
                      }`}
                  >
                    <span className="text-2xl">{mat.icon}</span>
                    <span className="text-xs font-bold font-sans text-center">{mat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback Display Board */}
          <div className={`mt-4 p-3 rounded-xl border min-h-[75px] flex items-center justify-center text-center
            ${attemptFeedback 
              ? attemptFeedback.isError 
                ? "bg-red-50 border-red-200 text-red-700" 
                : "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-slate-50 border-slate-100 text-slate-500"
            }`}
          >
            {attemptFeedback ? (
              <div className="flex items-center gap-2 text-xs md:text-sm font-sans">
                {attemptFeedback.isError ? (
                  <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-500 animate-pulse" />
                ) : (
                  <Sparkles className="w-5 h-5 flex-shrink-0 text-emerald-500" />
                )}
                <span>{attemptFeedback.text}</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600/70">
                <HelpCircle className="w-4 h-4" /> Click materials above to stack the nest!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Narrative Fact Display */}
      <div className="p-5 bg-white min-h-[100px] flex items-center border-t border-slate-100 justify-between">
        <div className="flex-1">
          <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
            💡 Cavity Nesting Fact
          </h4>
          <p className="text-slate-600 text-xs md:text-sm leading-relaxed mt-1">
            "Many birds such as Toucans do not build twig nests out in the open sky! Instead, they search for hollow tree cavities created by woodpeckers or rotting wood, filling them with soft thermal lining to protect their babies."
          </p>
        </div>
        <button
          onClick={() => { playClick(); speakText("Many birds such as Toucans do not build twig nests out in the open sky! Instead, they search for hollow tree cavities created by woodpeckers or rotting wood, filling them with soft thermal lining to protect their babies."); }}
          className="ml-3 p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full transition cursor-pointer"
          title="Read Aloud"
        >
          <Volume2 className="w-4 h-4" />
        </button>
      </div>

      {/* Nest Complete Victory Board */}
      {laidEgg && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-x-4 bottom-4 top-16 bg-white/95 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center justify-center text-center z-50 border border-green-200 shadow-2xl"
        >
          <div className="text-5xl animate-bounce mb-2">🥚🥳</div>
          <h4 className="text-2xl font-bold text-gray-900">Expert Nest Architect!</h4>
          <p className="text-gray-600 text-sm max-w-sm mt-1">
            You successfully layered a warm bedding of twigs, dry leaves, and green moss. Look! The Toucan laid a gorgeous speckled egg because the cavity is perfectly safe!
          </p>
          <div className="bg-emerald-50 text-emerald-800 text-xs font-semibold px-4 py-2 rounded-xl mt-3 border border-emerald-100">
            +100 Structural Coins!
          </div>
          <button
            onClick={() => { playClick(); onComplete(100); }}
            className="mt-5 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all shadow-md text-sm cursor-pointer"
          >
            Claim Rainforest Badge
          </button>
        </motion.div>
      )}
    </div>
  );
}
