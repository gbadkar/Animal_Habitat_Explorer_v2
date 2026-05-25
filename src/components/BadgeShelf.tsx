/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { BADGES } from "../utils/data";
import { playClick, playSuccess, speakText } from "../utils/audio";
import { Trophy, Star, Sparkles, Award, Volume2, Shield } from "lucide-react";

interface BadgeShelfProps {
  unlockedBadgeIds: string[];
  points: number;
  unlockedAnimalIds: string[];
  quizScores: Record<string, number>;
}

export default function BadgeShelf({ unlockedBadgeIds, points, unlockedAnimalIds, quizScores }: BadgeShelfProps) {
  
  const handleBadgeClick = (badge: typeof BADGES[0], isUnlocked: boolean) => {
    playClick();
    if (isUnlocked) {
      playSuccess();
      const text = `Congratulations! You unlocked the ${badge.title} badge! ${badge.description}`;
      speakText(text);
    } else {
      const lockText = `This beautiful ${badge.title} badge is locked. ${badge.description}`;
      speakText(lockText);
    }
  };

  // Check if they are eligible for the ultimate "Grand World Explorer" badge
  const hasFourBadges = unlockedBadgeIds.includes("arctic") && 
                        unlockedBadgeIds.includes("rainforest") && 
                        unlockedBadgeIds.includes("desert") && 
                        unlockedBadgeIds.includes("ocean");

  return (
    <div id="badge-shelf-root" className="w-full flex flex-col gap-6 font-sans">
      
      {/* Trophy Header Box */}
      <div className="bg-gradient-to-r from-purple-500 to-indigo-650 text-white rounded-3xl p-6 shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center font-bold text-3xl animate-bounce">
            👑
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold font-sans tracking-tight">Your Explorer Trophy Room</h2>
            <p className="text-purple-100 text-xs md:text-sm mt-0.5">
              Look at all the incredible badges you earned on your scavenger expeditions around planet Earth!
            </p>
          </div>
        </div>

        {/* Level Banner */}
        <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/25">
          <Award className="w-5 h-5 text-yellow-300" />
          <div className="text-right">
            <p className="text-[9px] uppercase font-mono tracking-wider font-bold text-purple-200">Explorer Rank</p>
            <p className="text-sm font-bold font-sans">
              {unlockedBadgeIds.length === 5 
                ? "Grand Naturalist Master 👑" 
                : unlockedBadgeIds.length >= 3 
                  ? "Elite Wildlife Scout 🏔️" 
                  : unlockedBadgeIds.length >= 1 
                    ? "Ecosystem Apprentice 🌱" 
                    : "Aspiring Biologist 🎒"
              }
            </p>
          </div>
        </div>
      </div>

      {/* Main Badges Display Shelf */}
      <div className="border border-slate-200 rounded-3xl bg-white p-6 shadow-sm flex flex-col gap-6">
        <div>
          <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-500" /> Unlocked Badges Cabinet
          </h3>
          <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
            Completing the mini-games and scoring 3/3 on a habitat's adaptation quiz awards you that ecosystem's badge. Collect all four to unlock the final legendary Grand Explorer emblem!
          </p>
        </div>

        {/* Dynamic Badge Grid */}
        <div id="badges-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {BADGES.map((badge) => {
            // Evaluates active unlock
            const holdsBadge = badge.id === "world_explorer" ? hasFourBadges : unlockedBadgeIds.includes(badge.id);

            return (
              <motion.div
                key={badge.id}
                onClick={() => handleBadgeClick(badge, holdsBadge)}
                whileHover={holdsBadge ? { scale: 1.05, y: -4 } : { scale: 1.01 }}
                className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-between text-center transition-all cursor-pointer select-none min-h-[220px] relative overflow-hidden
                  ${holdsBadge 
                    ? `bg-gradient-to-b from-white to-slate-50/60 ${badge.borderColor} shadow-md` 
                    : "bg-slate-50/50 border-slate-100 text-slate-300 grayscale select-none cursor-default opacity-50"
                  }`}
              >
                {/* Glossy highlight for unlocked badges */}
                {holdsBadge && (
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-300"></div>
                )}

                {/* Badge Icon Emblem */}
                <div className="flex flex-col items-center gap-2.5 mt-2">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-sm border-2
                    ${holdsBadge 
                      ? `bg-gradient-to-tr ${badge.color} text-white border-white/20 animate-wiggle`
                      : "bg-slate-200 text-slate-450 border-slate-300"
                    }`}
                  >
                    {badge.icon.substring(0, 4)}
                  </div>
                  
                  <div>
                    <h4 className={`text-xs md:text-sm font-bold font-sans ${holdsBadge ? "text-gray-900" : "text-gray-450"}`}>
                      {badge.title}
                    </h4>
                    <p className={`text-[10px] mt-0.5 max-w-[130px] mx-auto leading-relaxed ${holdsBadge ? "text-gray-500" : "text-gray-400"}`}>
                      {badge.description}
                    </p>
                  </div>
                </div>

                {/* Unlock status pill */}
                <div className="mt-3 w-full">
                  {holdsBadge ? (
                    <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full border border-emerald-200">
                      🏅 Active Scout
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-wider bg-slate-150 text-slate-450 px-2 py-1 rounded-full">
                      🔒 Locked Card
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Explorer Career Stats shelf */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
        
        {/* Achievements Counter Card */}
        <div className="border border-slate-200 rounded-3xl p-5 bg-white shadow-sm flex flex-col justify-between min-h-[200px]">
          <div>
            <h4 className="text-sm font-bold text-gray-900 flex items-center gap-1.5 mb-3">
              <Shield className="w-4 h-4 text-purple-500" /> Naturalist Achievements Ledger
            </h4>
            
            <div className="flex flex-col gap-2 font-sans">
              <div className="flex items-center justify-between p-2 hover:bg-slate-50 transition rounded-xl">
                <span className="text-xs text-gray-500 font-medium">Animals Identified on Map:</span>
                <span className="text-xs font-bold font-mono text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                  {unlockedAnimalIds.length} / 12 Spied
                </span>
              </div>
              <div className="flex items-center justify-between p-2 hover:bg-slate-50 transition rounded-xl">
                <span className="text-xs text-gray-500 font-medium">Habitat Mini-Games Unlocked:</span>
                <span className="text-xs font-bold font-mono text-green-700 bg-green-50 px-2.5 py-1 rounded-full">
                  {unlockedBadgeIds.length} / 4 Visited
                </span>
              </div>
              <div className="flex items-center justify-between p-2 hover:bg-slate-50 transition rounded-xl">
                <span className="text-xs text-gray-500 font-medium">Quiz Scores Accumulated:</span>
                <span className="text-xs font-bold font-mono text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                  {Object.values(quizScores).reduce((a, b) => a + b, 0)} Trivia Coins
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 p-2.5 bg-purple-50 rounded-xl border border-purple-100 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600 flex-shrink-0" />
            <span className="text-[10px] text-purple-800 leading-relaxed">
              Show these badges to your mom or dad! You successfully completed difficult biology problems and sorted physical items accurately!
            </span>
          </div>
        </div>

        {/* Read aloud guide box */}
        <div className="border border-slate-200 rounded-3xl p-5 bg-white shadow-sm flex flex-col justify-between min-h-[200px]">
          <div>
            <h4 className="text-sm font-bold text-gray-900 flex items-center gap-1.5 mb-2">
              📢 Trophy Voice Narration
            </h4>
            <p className="text-xs text-gray-500 leading-relaxed mb-4">
              Click the audio button below to hear your explorer rank declared aloud using the built-in travel guide voiceover narrator!
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                playClick();
                const text = `Explorer Rank Checked! You have discovered ${unlockedAnimalIds.length} out of twelve wild animals and earned ${unlockedBadgeIds.length} badges. Your explorer rank is officially: ${
                  unlockedBadgeIds.length === 5 
                    ? "Grand Naturalist Master" 
                    : unlockedBadgeIds.length >= 3 
                      ? "Elite Wildlife Scout" 
                      : unlockedBadgeIds.length >= 1 
                        ? "Ecosystem Apprentice" 
                        : "Aspiring Biologist"
                }. Outstanding work! Keep searching!`;
                speakText(text);
              }}
              className="w-full py-2.5 bg-gradient-to-tr from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Announce Ranger Status Aloud!
            </button>
            <p className="text-[9px] text-center text-slate-400 font-mono">
              Designed as sensory-friendly assistive tech for pre-readers
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
