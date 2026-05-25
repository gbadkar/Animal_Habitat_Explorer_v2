/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { HABITATS } from "../utils/data";
import { playClick, playSuccess, playAnimalChirp, speakText } from "../utils/audio";
import { Compass, HelpCircle, Flame, Star, Trophy, MapPin, Volume2 } from "lucide-react";

interface WorldMapProps {
  unlockedAnimalIds: string[];
  onSpyAnimal: (animalId: string) => void;
  onExploreHabitat: (habitatId: string) => void;
  points: number;
}

interface MapTarget {
  id: string;
  name: string;
  icon: string;
  habitatId: string;
  x: string; // percentage left
  y: string; // percentage top
  clue: string;
}

export default function WorldMap({ unlockedAnimalIds, onSpyAnimal, onExploreHabitat, points }: WorldMapProps) {
  const [selectedMapTarget, setSelectedMapTarget] = useState<MapTarget | null>(null);

  // Define hidden animal scatter coordinates on the world map page
  const hiddenAnimals: MapTarget[] = [
    // Arctic (Top coordinates)
    { id: "polar_bear", name: "Polar Bear", icon: "🐻‍❄️", habitatId: "arctic", x: "32%", y: "15%", clue: "Hiding near the snowy ice blocks near Northern Canada!" },
    { id: "arctic_fox", name: "Arctic Fox", icon: "🦊", habitatId: "arctic", x: "48%", y: "11%", clue: "Curled up in a tiny snowbank in Greenland!" },
    { id: "snowy_owl", name: "Snowy Owl", icon: "🦉", habitatId: "arctic", x: "65%", y: "14%", clue: "Sitting high on white birch trees in Northern Siberia!" },
    
    // Rainforest (Equator, South America/Africa)
    { id: "jaguar", name: "Jaguar", icon: "🐆", habitatId: "rainforest", x: "28%", y: "65%", clue: "Sneaking in the bushes of the Amazon Rainforest!" },
    { id: "toucan", name: "Toco Toucan", icon: "🦤", habitatId: "rainforest", x: "32%", y: "55%", clue: "Chirping high in the tall tropical green trees!" },
    { id: "sloth", name: "Three-Toed Sloth", icon: "🦥", habitatId: "rainforest", x: "22%", y: "60%", clue: "Clinging slowly to branches in the canopy layer!" },
    
    // Desert (Northern Africa / Middle East)
    { id: "camel", name: "Bactrian Camel", icon: "🐫", habitatId: "desert", x: "53%", y: "45%", clue: "Walking in a neat row across the hot Egyptian dunes!" },
    { id: "fennec_fox", name: "Fennec Fox", icon: "🦊", habitatId: "desert", x: "48%", y: "42%", clue: "Resting inside sand burrows near the Nile River!" },
    { id: "gila_monster", name: "Gila Monster", icon: "🦎", habitatId: "desert", x: "12%", y: "40%", clue: "Chilling out under flat stones in the Southwest USA!" },
    
    // Ocean (Deep blue Pacific, Atlantic, Indian coords)
    { id: "shark", name: "Great White Shark", icon: "🦈", habitatId: "ocean", x: "78%", y: "78%", clue: "Cruising currents near Australia's Great Barrier Reef!" },
    { id: "sea_turtle", name: "Green Sea Turtle", icon: "🐢", habitatId: "ocean", x: "42%", y: "75%", clue: "Paddling along warm currents in the South Atlantic!" },
    { id: "blue_whale", name: "Blue Whale", icon: "🐋", habitatId: "ocean", x: "82%", y: "38%", clue: "Singing deep ocean songs in the vast blue Pacific!" }
  ];

  const handleAnimalClick = (tgt: MapTarget) => {
    const isAlreadyFound = unlockedAnimalIds.includes(tgt.id);
    playClick();
    setSelectedMapTarget(tgt);

    if (!isAlreadyFound) {
      playSuccess();
      onSpyAnimal(tgt.id);
      speakText(`Hooray! You found the ${tgt.name} on the world map! Keep looking or let's explore their habitat!`);
    } else {
      playAnimalChirp();
      speakText(`${tgt.name} is resting safely on our map! Would you like to travel to their cozy habitat?`);
    }
  };

  return (
    <div id="world-map-root" className="w-full flex flex-col gap-6 font-sans">
      
      {/* Scavenger Hunt Tracker Bar */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center font-bold text-2xl shadow-sm">
            🧭
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
              Continent Scavenger Hunt Card
            </h2>
            <p className="text-gray-500 text-xs md:text-sm">
              Scan the wild world map below to spot hidden species. Unlock habitats by finding their local animals!
            </p>
          </div>
        </div>

        {/* Global Stats */}
        <div className="flex gap-4 font-sans">
          <div className="bg-white px-4 py-2 rounded-xl border border-amber-250 flex flex-col items-center">
            <span className="text-[10px] font-mono text-gray-400 uppercase font-bold tracking-wider">Species Spotted</span>
            <span className="text-lg font-bold text-orange-600 font-mono">
              {unlockedAnimalIds.length} / 12
            </span>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl border border-amber-250 flex flex-col items-center">
            <span className="text-[10px] font-mono text-gray-400 uppercase font-bold tracking-wider">Explorer Reward Pool</span>
            <span className="text-lg font-bold text-amber-500 font-mono flex items-center gap-1">
              ⭐ {points}
            </span>
          </div>
        </div>
      </div>

      {/* Styled Interactive SVG Map with clickable markers */}
      <div id="interactive-map-board" className="relative w-full rounded-3xl overflow-hidden border border-slate-200/80 shadow-lg bg-sky-200/90 aspect-[16/9] min-h-[350px] select-none">
        
        {/* Decorative Grid Lines to make it look like an old explorer chart */}
        <svg className="absolute inset-0 w-full h-full text-sky-300 opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* COMPASS ROSACE DESIGN Accent */}
        <div className="absolute bottom-6 right-6 opacity-35 w-24 h-24 pointer-events-none">
          <Compass className="w-full h-full text-slate-700 animate-spin-slow" />
        </div>

        {/* Stylized Continents Layout */}
        {/* Americas (Left) */}
        <div className="absolute left-[8%] top-[15%] w-[25%] h-[72%] bg-emerald-700/40 border border-emerald-600/30 rounded-[60px_40px_100px_40px] flex items-center justify-center filter blur-[1px]">
          <span className="text-[9px] font-mono text-emerald-950 font-bold tracking-widest uppercase opacity-40">Americas</span>
        </div>
        
        {/* Eurasia & Africa (Center/Right) */}
        <div className="absolute left-[45%] top-[15%] w-[28%] h-[40%] bg-amber-800/25 border border-amber-700/20 rounded-[80px_120px_40px_40px] flex items-center justify-center filter blur-[1px]">
          <span className="text-[9px] font-mono text-amber-950 font-bold tracking-widest uppercase opacity-40">Eurasia</span>
        </div>
        <div className="absolute left-[42%] top-[45%] w-[20%] h-[35%] bg-yellow-700/25 border border-yellow-600/20 rounded-[50px_40px_80px_100px] flex items-center justify-center filter blur-[1px]">
          <span className="text-[9px] font-mono text-yellow-950 font-bold tracking-widest uppercase opacity-40">Africa</span>
        </div>

        {/* Australia (Bottom Right) */}
        <div className="absolute right-[8%] top-[60%] w-[12%] h-[20%] bg-amber-600/35 border border-amber-500/20 rounded-[40px_30px_60px_20px] flex items-center justify-center filter blur-[1px]">
          <span className="text-[9px] font-mono text-orange-950 font-bold tracking-widest uppercase opacity-40">Australia</span>
        </div>

        {/* Arctic (Top polar cap) */}
        <div className="absolute inset-x-0 top-0 h-[10%] bg-blue-100/60 flex items-center justify-center pointer-events-none">
          <span className="text-[8px] font-mono text-blue-900 font-bold tracking-widest uppercase opacity-55">Chilly Polar Cap</span>
        </div>

        {/* ANTARCTICA (Bottom Polar cap) */}
        <div className="absolute inset-x-0 bottom-0 h-[8%] bg-blue-50/75 flex items-center justify-center pointer-events-none"></div>

        {/* Scattered Animal Targets Layer */}
        {hiddenAnimals.map((tgt) => {
          const isSpotted = unlockedAnimalIds.includes(tgt.id);
          return (
            <button
              key={tgt.id}
              onClick={() => handleAnimalClick(tgt)}
              className={`absolute p-1.5 rounded-full border shadow-md transition-all duration-300 z-20 cursor-pointer focus:outline-none select-none
                ${isSpotted 
                  ? "bg-white border-green-300 scale-110 rotate-3 text-2xl hover:scale-120 animate-wiggle" 
                  : "bg-sky-100/70 border-sky-300 scale-95 opacity-80 hover:opacity-100 hover:scale-105"
                }`}
              style={{
                left: tgt.x,
                top: tgt.y,
              }}
              title={isSpotted ? `Click to inspect ${tgt.name}` : `Clue: ${tgt.clue}`}
            >
              <div className="w-8 h-8 flex items-center justify-center">
                {isSpotted ? (
                  <span>{tgt.icon}</span>
                ) : (
                  <span className="text-sm font-bold text-sky-700 animate-pulse">?</span>
                )}
              </div>
            </button>
          );
        })}

        {/* Clickable Continent Expedition Gates */}
        {HABITATS.map((hab) => {
          // Count found local animals
          const localAnimalIds = hab.animals.map(a => a.id);
          const localSpottedCount = localAnimalIds.filter(id => unlockedAnimalIds.includes(id)).length;
          const isGateUnlocked = localSpottedCount >= 1; // Unlocks ticket if at least 1 found

          // Put gate overlays near correct general sectors
          let gateStyle = { top: "45%", left: "55%" };
          if (hab.id === "arctic") gateStyle = { top: "6%", left: "45%" };
          if (hab.id === "rainforest") gateStyle = { top: "68%", left: "20%" };
          if (hab.id === "desert") gateStyle = { top: "40%", left: "48%" };
          if (hab.id === "ocean") gateStyle = { top: "72%", left: "75%" };

          return (
            <div
              key={hab.id}
              className="absolute z-10 transform -translate-x-1/2 -translate-y-1/2"
              style={gateStyle}
            >
              <button
                onClick={() => { playClick(); onExploreHabitat(hab.id); }}
                className={`p-2 rounded-2xl shadow-xl flex items-center gap-1.5 border-2 text-xs font-bold transition-all duration-300 font-sans cursor-pointer
                  ${isGateUnlocked 
                    ? "bg-white border-orange-400 text-orange-950 scale-105 hover:scale-110 active:scale-95" 
                    : "bg-slate-100/90 border-slate-300 text-slate-400 hover:text-slate-600 hover:bg-white"
                  }`}
              >
                <span className="text-sm">{hab.icon}</span>
                <span className="hidden sm:inline">Explore {hab.name}</span>
                <span className="bg-slate-100 text-slate-700 px-1.5 py-0.5 text-[9px] rounded-full font-mono">
                  {localSpottedCount}/3
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Target Clue & Spotlights Sheet */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
        
        {/* Left column: Selected Creature Panel */}
        <div id="scavenger-inspected-card" className="col-span-1 border border-slate-200 rounded-3xl p-5 bg-white shadow-sm flex flex-col justify-between min-h-[220px]">
          {selectedMapTarget ? (
            (() => {
              const animalFound = unlockedAnimalIds.includes(selectedMapTarget.id);
              const habRef = HABITATS.find(h => h.id === selectedMapTarget.habitatId)!;
              return (
                <div className="flex flex-col h-full justify-between gap-3">
                  <div>
                    <span className="text-4xl">{animalFound ? selectedMapTarget.icon : "❔"}</span>
                    <h3 className="text-base font-bold text-gray-900 mt-2 flex items-center gap-2">
                      {selectedMapTarget.name}
                      {animalFound && <span className="text-[10px] bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-bold">Spotted!</span>}
                    </h3>
                    <p className="text-xs text-gray-400 italic">Ecosystem: {habRef.name}</p>
                    <p className="text-gray-600 text-xs md:text-sm leading-relaxed mt-2 italic bg-slate-50 p-2.5 rounded-xl border">
                      {animalFound ? "You successfully scoped this species out on the map! Travel to their habitat page to access their mini-game and earn badges." : `Clue: ${selectedMapTarget.clue}`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 font-sans pt-1">
                    <button
                      onClick={() => speakText(animalFound ? `This has been found! Travel to its habitat.` : `Clue: ${selectedMapTarget.clue}`)}
                      className="p-2 border rounded-xl hover:bg-slate-50 text-slate-700 cursor-pointer"
                      title="Read aloud details"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => { playClick(); onExploreHabitat(selectedMapTarget.habitatId); }}
                      className="flex-1 py-1.5 rounded-xl bg-orange-600 text-white font-bold hover:bg-orange-700 text-xs text-center transition cursor-pointer"
                    >
                      Travel to {habRef.name}
                    </button>
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-6 h-full gap-2">
              <Compass className="w-10 h-10 text-slate-300 animate-pulse" />
              <h4 className="text-sm font-bold text-gray-700">Binoculars Focused!</h4>
              <p className="text-gray-400 text-[11px] leading-relaxed max-w-xs">
                Click on any hidden question mark (?) or found animal icon on the map above to inspect secret trails and hunt clues!
              </p>
            </div>
          )}
        </div>

        {/* Right Columns: Continental species guide */}
        <div className="col-span-1 md:col-span-2 border border-slate-200 rounded-3xl p-5 bg-white shadow-sm flex flex-col justify-between min-h-[220px]">
          <div>
            <h4 className="text-sm font-bold text-gray-900 flex items-center gap-1.5 mb-3">
              <Trophy className="w-4 h-4 text-amber-500" /> Scavenger Expedition Checklist
            </h4>
            <p className="text-xs text-gray-500 mb-4 leading-relaxed">
              Find each of these hidden species on the world map! Unlocking animals allows you to travel to their ecosystems. Click on found animal icons to hear quick vocal calls!
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {hiddenAnimals.map((creature) => {
                const found = unlockedAnimalIds.includes(creature.id);
                return (
                  <button
                    key={creature.id}
                    onClick={() => {
                      playClick();
                      setSelectedMapTarget(creature);
                      if (found) {
                        playAnimalChirp();
                        speakText(creature.name);
                      } else {
                        speakText(`Find me! ${creature.clue}`);
                      }
                    }}
                    className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-all select-none text-center cursor-pointer 
                      ${found 
                        ? "bg-green-50/50 border-green-200 text-green-950" 
                        : "bg-slate-50 border-slate-150 text-slate-400"
                      }`}
                  >
                    <span className="text-lg md:text-xl">{found ? creature.icon : "❓"}</span>
                    <span className="text-[10px] font-bold font-sans tracking-wide truncate max-w-full">
                      {creature.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-blue-50/50 rounded-xl border border-blue-100 flex items-center justify-between">
            <span className="text-[10px] md:text-xs text-blue-800 leading-relaxed max-w-md">
              💡 <strong>Travel tip:</strong> Spotting at least 1 animal from an ecosystem allows you to request passport passage on the gates overlaying the map! Spot them all for special coins!
            </span>
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center animate-bounce text-sm">🎒</div>
          </div>
        </div>

      </div>

    </div>
  );
}
