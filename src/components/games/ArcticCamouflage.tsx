/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { playClick, playSuccess, playAnimalChirp, speakText } from "../../utils/audio";
import { Target, HelpCircle, Sparkles, Volume2, CheckCircle2 } from "lucide-react";

interface ArcticCamouflageProps {
  onComplete: (score: number) => void;
}

export default function ArcticCamouflage({ onComplete }: ArcticCamouflageProps) {
  const [foundAnimals, setFoundAnimals] = useState<string[]>([]);
  const [selectedAnimal, setSelectedAnimal] = useState<string | null>(null);
  const [snowflakes, setSnowflakes] = useState<{ id: number; left: number; delay: number; duration: number; size: number }[]>([]);
  const [hasClaimed, setHasClaimed] = useState<boolean>(false);

  const triggerComplete = (score: number) => {
    if (hasClaimed) return;
    setHasClaimed(true);
    onComplete(score);
  };

  // Generate snowflake positions on mount
  useEffect(() => {
    const list = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      size: 4 + Math.random() * 8,
    }));
    setSnowflakes(list);
  }, []);

  const targets = [
    {
      id: "owl",
      name: "Snowy Owl",
      hint: "Perching silently in the snowy paper birch tree branch",
      x: "15%",
      y: "25%",
      width: "w-20",
      height: "h-20",
      fact: "My pristine white feathers blend perfectly with snow-covered birch wood bark! My silent wings let me sneak up on prey without a single sound."
    },
    {
      id: "fox",
      name: "Arctic Fox",
      hint: "Curled up next to the cold white boulders on the right",
      x: "75%",
      y: "68%",
      width: "w-28",
      height: "h-20",
      fact: "My coat turns absolute snow-white in the winter! It makes me invisible to larger predators like polar bears, and keeps me incredibly warm."
    },
    {
      id: "bear",
      name: "Polar Bear",
      hint: "Resting comfortably as a large white mounds in the center snowdrifts",
      x: "45%",
      y: "52%",
      width: "w-36",
      height: "h-28",
      fact: "My hollow fur fibers focus sunlight right down to my deep black skin to keep me cozy, and help me blend with floating ice floes!"
    }
  ];

  const handleAnimalClick = (id: string, name: string, fact: string) => {
    if (foundAnimals.includes(id)) {
      setSelectedAnimal(id);
      playAnimalChirp();
      speakText(`${name}. ${fact}`);
      return;
    }

    playSuccess();
    const updated = [...foundAnimals, id];
    setFoundAnimals(updated);
    setSelectedAnimal(id);
    speakText(`You found the ${name}! ${fact}`);

    if (updated.length === targets.length) {
      setTimeout(() => {
        triggerComplete(100);
      }, 5000);
    }
  };

  return (
    <div id="arctic-game-root" className="relative w-full rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-gradient-to-b from-sky-100 via-blue-50 to-white min-h-[500px] flex flex-col">
      {/* Dynamic Sound Header */}
      <div className="bg-blue-600 text-white py-3 px-6 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-300 animate-spin-slow" />
          <h3 className="font-bold font-sans tracking-tight text-lg">Arctic Game: Spot the Camouflage!</h3>
        </div>
        <div className="text-sm font-semibold bg-blue-700/60 px-3 py-1 rounded-full font-mono">
          Score Tracker: {foundAnimals.length} / {targets.length} Found
        </div>
      </div>

      {/* Instruction Banner */}
      <div className="p-4 bg-blue-50/80 border-b border-blue-100 flex items-center gap-3">
        <Target className="w-6 h-6 text-blue-600 flex-shrink-0 animate-bounce" />
        <p className="text-gray-700 text-sm md:text-base leading-relaxed">
          <strong>Mission:</strong> Click on the <span className="font-semibold text-blue-700">3 hidden animals</span> that are camouflaged in the snowstorm. Hover around to see subtle movements!
        </p>
      </div>

      {/* Main Game Stage Container */}
      <div className="relative flex-1 w-full h-[320px] md:h-[380px] bg-gradient-to-b from-blue-200 via-blue-50 to-blue-100 border-b border-blue-200 overflow-hidden select-none">
        
        {/* Animated Snowflakes Falling */}
        {snowflakes.map(sf => (
          <motion.div
            key={sf.id}
            className="absolute rounded-full bg-white opacity-80"
            style={{
              left: `${sf.left}%`,
              top: -10,
              width: sf.size,
              height: sf.size,
            }}
            animate={{
              y: ["0px", "400px"],
              x: ["0px", `${(Math.sin(sf.id) * 30)}px`],
            }}
            transition={{
              repeat: Infinity,
              duration: sf.duration,
              delay: sf.delay,
              ease: "linear",
            }}
          />
        ))}

        {/* Scenic Background Illustrations (Birch Trees & Rocks) */}
        {/* Left Birch Tree */}
        <div className="absolute left-[10%] bottom-0 w-8 h-full bg-slate-50 border-r-4 border-slate-200/50 shadow-inner flex flex-col justify-around">
          <div className="w-full h-1 bg-slate-300/40"></div>
          <div className="w-full h-2 bg-slate-300/40"></div>
          <div className="w-full h-1.5 bg-slate-300/40"></div>
        </div>
        <div className="absolute left-[5%] top-[15%] w-24 h-16 rounded-full bg-slate-100 opacity-60 filter blur-sm"></div>

        {/* Tree Branch on the left mounting the Owl */}
        <div className="absolute left-[10%] top-[35%] w-32 h-3 bg-zinc-100 border-b-2 border-zinc-200 rounded-r-full transform rotate-3 z-10">
          <div className="absolute right-2 top-[-10px] w-12 h-4 bg-slate-50 opacity-90 rounded-full"></div>
        </div>

        {/* Right Rocks */}
        <div className="absolute right-[15%] bottom-0 flex items-end gap-0 z-15">
          <div className="w-16 h-16 bg-slate-50 border border-slate-200/60 rounded-t-3xl shadow-md"></div>
          <div className="w-24 h-24 bg-zinc-50 border border-slate-200/60 rounded-t-[40px] shadow-lg -ml-4"></div>
          <div className="w-14 h-14 bg-slate-100 border border-slate-200/60 rounded-t-2xl shadow-sm -ml-4"></div>
        </div>

        {/* Center Drifts */}
        <div className="absolute left-[30%] bottom-0 w-96 h-16 bg-slate-100 rounded-t-full filter blur-[1px] opacity-90"></div>
        <div className="absolute left-[40%] bottom-[-5px] w-64 h-20 bg-white rounded-t-full shadow-inner z-5"></div>

        {/* Hidden Targets Map */}
        {targets.map((animal) => {
          const isFound = foundAnimals.includes(animal.id);
          return (
            <button
              key={animal.id}
              id={`target-${animal.id}`}
              onClick={() => handleAnimalClick(animal.id, animal.name, animal.fact)}
              className={`absolute group cursor-pointer border focus:outline-none transition-all duration-300 rounded-2xl flex items-center justify-center 
                ${isFound 
                  ? "border-emerald-400 bg-emerald-50/90 shadow-lg scale-105 z-30" 
                  : "border-transparent bg-white/5 hover:border-blue-400/30 hover:bg-white/10 hover:shadow-sm z-20"
                }`}
              style={{
                left: animal.x,
                top: animal.y,
                transformOrigin: "center bottom",
              }}
            >
              {/* Animal Graphics (Render Custom Cute SVGs or Clues depending on state) */}
              <div className={`transition-all duration-500 flex flex-col items-center p-2 `}>
                {animal.id === "owl" && (
                  <div className="relative">
                    {/* SVG Snowy Owl */}
                    <svg className={`w-14 h-14 transition-colors duration-500 ${isFound ? "text-amber-800" : "text-white/40 group-hover:text-white/60"}`} viewBox="0 0 64 64" fill="currentColor">
                      {/* Owl Shape */}
                      <circle cx="32" cy="24" r="16" />
                      <path d="M16,24 Q32,56 48,24" />
                      {/* Eyes - yellow if found or slightly glowing on hover */}
                      <circle cx="26" cy="20" r="4" fill={isFound ? "#FBBF24" : "rgba(255,255,255,0.3)"} />
                      <circle cx="38" cy="20" r="4" fill={isFound ? "#FBBF24" : "rgba(255,255,255,0.3)"} />
                      <circle cx="26" cy="20" r="1" fill="#000" />
                      <circle cx="38" cy="20" r="1" fill="#000" />
                      {/* Beak */}
                      <polygon points="32,23 35,27 29,27" fill={isFound ? "#EA580C" : "rgba(255,160,0,0.3)"} />
                      {/* Wings/Feathers dots */}
                      {isFound && <path d="M 22,32 L 26,38 M 38,32 L 34,38" stroke="#78350F" strokeWidth="2" />}
                    </svg>
                    {isFound && <span className="absolute -top-1 -right-1 bg-green-500 text-white rounded-full p-0.5"><CheckCircle2 className="w-3.5 h-3.5" /></span>}
                  </div>
                )}

                {animal.id === "fox" && (
                  <div className="relative">
                    {/* SVG Arctic Fox */}
                    <svg className={`w-18 h-12 transition-colors duration-500 ${isFound ? "text-amber-600" : "text-white/30 group-hover:text-white/50"}`} viewBox="0 0 64 32" fill="currentColor">
                      {/* Body */}
                      <ellipse cx="32" cy="18" rx="18" ry="10" />
                      {/* Head */}
                      <circle cx="50" cy="12" r="7" />
                      {/* Ears */}
                      <polygon points="46,7 48,1 51,7" />
                      <polygon points="51,7 54,1 55,7" />
                      {/* Tail rolled */}
                      <path d="M14,18 Q8,10 14,8 Q20,10 16,18" />
                      {/* Eyes/Nose details */}
                      <circle cx="52" cy="11" r="1.2" fill={isFound ? "#1F2937" : "rgba(0,0,0,0.1)"} />
                      <circle cx="56" cy="14" r="1" fill="#000" />
                    </svg>
                    {isFound && <span className="absolute -top-1 -right-1 bg-green-500 text-white rounded-full p-0.5"><CheckCircle2 className="w-3.5 h-3.5" /></span>}
                  </div>
                )}

                {animal.id === "bear" && (
                  <div className="relative">
                    {/* SVG Polar Bear */}
                    <svg className={`w-24 h-16 transition-colors duration-500 ${isFound ? "text-slate-400" : "text-white/20 group-hover:text-white/40"}`} viewBox="0 0 80 48" fill="currentColor">
                      {/* Big body */}
                      <ellipse cx="40" cy="26" rx="26" ry="16" />
                      {/* Head */}
                      <circle cx="64" cy="16" r="10" />
                      {/* Snout */}
                      <ellipse cx="72" cy="18" rx="6" ry="4" />
                      {/* Ears */}
                      <circle cx="60" cy="8" r="3" />
                      {/* Sturdy legs */}
                      <rect x="22" y="32" width="10" height="12" rx="4" />
                      <rect x="42" y="32" width="10" height="12" rx="4" />
                      {/* Eye / Nose details */}
                      <circle cx="68" cy="14" r="1.5" fill={isFound ? "#000" : "rgba(0,0,0,0.1)"} />
                      <circle cx="75" cy="18" r="1.5" fill="#000" />
                    </svg>
                    {isFound && <span className="absolute -top-1 -right-1 bg-green-500 text-white rounded-full p-0.5"><CheckCircle2 className="w-3.5 h-3.5" /></span>}
                  </div>
                )}

                <span className="text-[11px] font-bold mt-1 font-sans text-center">
                  {isFound ? animal.name : "❔ Hidden"}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Narrative Fact Display Panel */}
      <div className="p-5 flex-1 bg-white flex flex-col justify-center border-t border-slate-100 min-h-[140px]">
        <AnimatePresence mode="wait">
          {selectedAnimal ? (
            (() => {
              const anim = targets.find(t => t.id === selectedAnimal)!;
              const completed = foundAnimals.includes(anim.id);
              return (
                <motion.div
                  key={anim.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col gap-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">❄️</span>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 flex items-center gap-2">
                        {anim.name}
                        {completed && <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">Spotted!</span>}
                      </h4>
                      <p className="text-xs text-gray-400 italic">Scientific Name Adaptation Study</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm md:text-base bg-blue-50/50 p-3 rounded-xl border border-blue-100 italic">
                    "{anim.fact}"
                  </p>
                  <div className="flex gap-2 mt-1">
                    <button
                      onClick={() => { playClick(); speakText(`${anim.name}. ${anim.fact}`); }}
                      className="px-3 py-1.5 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-700 text-xs font-semibold flex items-center gap-1.5 transition-all w-fit"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Read Aloud
                    </button>
                  </div>
                </motion.div>
              );
            })()
          ) : (
            <div className="text-center text-gray-400 py-6 flex flex-col items-center justify-center gap-2">
              <HelpCircle className="w-8 h-8 text-blue-300 animate-pulse" />
              <p className="text-sm font-sans">
                Click on any hidden shape in the Arctic wilderness map above to begin!
              </p>
              <div className="flex flex-col gap-1 mt-2 text-xs font-mono text-blue-500">
                {targets.map(t => (
                  <span key={t.id} className="flex items-center justify-center gap-1.5">
                    • Hint: {foundAnimals.includes(t.id) ? "✅ Spotted!" : t.hint}
                  </span>
                ))}
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Success Victory Overlay */}
      {foundAnimals.length === targets.length && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-x-4 bottom-4 top-16 bg-white/95 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center justify-center text-center z-50 border border-green-200 shadow-2xl"
        >
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
            <CheckCircle2 className="w-10 h-10 animate-bounce" />
          </div>
          <h4 className="text-2xl font-bold text-gray-900">Brilliant Scouting!</h4>
          <p className="text-gray-600 text-sm max-w-sm mt-1">
            You successfully discovered all 3 camouflaged animals and learned how they blend with the deep snowy dunes to thrive!
          </p>
          <div className="bg-emerald-50 text-emerald-800 text-xs font-semibold px-4 py-2 rounded-xl mt-3 border border-emerald-100">
            +100 Exploration Coins!
          </div>
          <button
            onClick={() => { playClick(); triggerComplete(100); }}
            className="mt-5 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all shadow-md text-sm cursor-pointer"
          >
            Claim Arctic Badge Adventure
          </button>
        </motion.div>
      )}
    </div>
  );
}
