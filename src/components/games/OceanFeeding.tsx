/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { playClick, playSuccess, playFail, speakText, playAnimalChirp } from "../../utils/audio";
import { Target, Sparkles, ChevronRight, AlertTriangle, RefreshCw, Trash2, Volume2, HelpCircle } from "lucide-react";

interface OceanFeedingProps {
  onComplete: (score: number) => void;
}

interface FoodItem {
  id: string;
  name: string;
  icon: string;
  category: "shark" | "turtle" | "recycle";
  fact: string;
}

export default function OceanFeeding({ onComplete }: OceanFeedingProps) {
  const [itemsSorted, setItemsSorted] = useState<number>(0);
  const [successCount, setSuccessCount] = useState<number>(0);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [gameFeedback, setGameFeedback] = useState<{ text: string; isError: boolean } | null>(null);

  const feedingDeck: FoodItem[] = [
    {
      id: "shrimp",
      name: "Juicy Shrimp",
      icon: "🦐",
      category: "shark",
      fact: "Great White Sharks love raw high-protein crustaceans and small fish to zoom through cold sea waves!"
    },
    {
      id: "seagrass",
      name: "Fresh Sea Grass",
      icon: "🌿",
      category: "turtle",
      fact: "Adult Green Sea Turtles are strict herbivores! They crawl along sea grass beds to graze and stay strong."
    },
    {
      id: "bottle",
      name: "Plastic Soda Bottle",
      icon: "🍼",
      category: "recycle",
      fact: "Floating plastic bottles look like delicious jellyfish of the deep, posing severe choking hazards to sea reptiles!"
    },
    {
      id: "crab",
      name: "Pinchy Crab",
      icon: "🦀",
      category: "shark",
      fact: "Sharks crack open pinchy crabs with multiple rows of strong, triangular razor-sharp teeth!"
    },
    {
      id: "algae",
      name: "Green Sea Algae",
      icon: "🌱",
      category: "turtle",
      fact: "Seaweed provides essential vitamins that turn the Green Turtle's internal body fat fully green over time!"
    },
    {
      id: "bag",
      name: "Plastic Shopping Bag",
      icon: "🛍️",
      category: "recycle",
      fact: "Plastics do not break down in water. Recycling them keeps the beautiful coral reefs clean and safe!"
    },
    {
      id: "fish",
      name: "Tasty Mackerel",
      icon: "🐟",
      category: "shark",
      fact: "Fast schooling fish are the perfect high-energy meal for hunting sharks of the open currents."
    },
    {
      id: "kelp",
      name: "Forest Kelp Leaves",
      icon: "🍀",
      category: "turtle",
      fact: "Kelp beds are rich marine gardens where turtles eat and baby animals sleep safe from currents."
    },
  ];

  const handleGateClick = (category: "shark" | "turtle" | "recycle") => {
    if (currentIndex >= feedingDeck.length) return;

    const currentItem = feedingDeck[currentIndex];
    playClick();

    if (category === currentItem.category) {
      // Success!
      playSuccess();
      setSuccessCount(prev => prev + 1);
      
      let msg = `Perfect! You sorted the ${currentItem.name}! ${currentItem.fact}`;
      setGameFeedback({ text: msg, isError: false });
      speakText(msg);
    } else {
      // Failed sort
      playFail();
      let errorMsg = `Oh no! The ${currentItem.name} was routed incorrectly. `;
      if (currentItem.category === "recycle") {
        errorMsg += "Plastic trash makes marine mammals and turtles sick if eaten. We must recycle it!";
      } else if (currentItem.category === "turtle") {
        errorMsg += "Green Sea Turtles are gentle plant-grazing herbivores. They don't eat fish or meats!";
      } else {
        errorMsg += "Sharks are sharp carnivores wanting fish, krill, or crabs to power their big muscles!";
      }
      setGameFeedback({ text: errorMsg, isError: true });
      speakText(errorMsg);
    }

    setItemsSorted(prev => prev + 1);

    // After 3 seconds, advance to next card
    setTimeout(() => {
      setGameFeedback(null);
      if (currentIndex < feedingDeck.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        // trigger final complete calculation
        setCurrentIndex(feedingDeck.length);
        setTimeout(() => {
          onComplete(100);
        }, 5000);
      }
    }, 4500);
  };

  const handleReset = () => {
    playClick();
    setCurrentIndex(0);
    setItemsSorted(0);
    setSuccessCount(0);
    setGameFeedback(null);
  };

  const isCompleted = currentIndex >= feedingDeck.length;
  const activeItem = feedingDeck[currentIndex];

  return (
    <div id="ocean-game-root" className="relative w-full rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-gradient-to-b from-cyan-100 via-cyan-50 to-white min-h-[500px] flex flex-col">
      
      {/* Game Header */}
      <div className="bg-cyan-600 text-white py-3 px-6 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-yellow-300 animate-pulse" />
          <h3 className="font-bold font-sans tracking-tight text-lg">Ocean Game: Reef Food Sorter!</h3>
        </div>
        <button
          onClick={handleReset}
          className="p-1 px-3 bg-cyan-700 hover:bg-cyan-800 transition rounded-full text-xs flex items-center gap-1 cursor-pointer font-sans"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {/* Instructions */}
      <div className="p-4 bg-cyan-50/80 border-b border-cyan-100 flex items-center gap-3">
        <Sparkles className="w-5 h-5 text-cyan-600 flex-shrink-0 animate-bounce" />
        <p className="text-gray-700 text-sm md:text-base leading-relaxed">
          <strong>Mission:</strong> Drag or click to route items to the correct feeder. Keep our ocean food webs happy and catch hazardous artificial plastics!
        </p>
      </div>

      {!isCompleted ? (
        <div className="flex-1 flex flex-col justify-between p-4 md:p-6 bg-gradient-to-b from-cyan-200/40 via-cyan-50 to-white">
          
          {/* Progress Tracker Bulbs */}
          <div className="flex items-center justify-center gap-1.5 mb-4 font-mono text-xs">
            {feedingDeck.map((itm, i) => (
              <span 
                key={itm.id} 
                className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center text-[8px]
                  ${i === currentIndex 
                    ? "bg-cyan-500 border-cyan-600 text-white animate-pulse" 
                    : i < currentIndex 
                      ? "bg-emerald-500 border-emerald-600 text-white" 
                      : "bg-white border-slate-200 text-slate-400"
                  }`}
              >
                {i + 1}
              </span>
            ))}
          </div>

          {/* Current Object Floating in deep bubble */}
          <div className="flex-1 flex flex-col items-center justify-center my-4 relative">
            <div className="absolute top-2 w-32 h-10 rounded-full bg-cyan-300 opacity-20 filter blur-sm"></div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: [1, 1.05, 1], opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                className="w-32 h-32 rounded-full border-4 border-cyan-300/60 bg-cyan-100 shadow-xl flex flex-col items-center justify-center cursor-pointer relative z-10"
              >
                <span className="text-5xl">{activeItem.icon}</span>
                <span className="text-[11px] font-bold mt-1 text-cyan-900 font-sans tracking-wide">
                  {activeItem.name}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dynamic Feedbacks Panel */}
          {gameFeedback && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-3 rounded-xl border mb-4 text-xs md:text-sm font-sans flex items-start gap-2.5 max-w-lg mx-auto
                ${gameFeedback.isError 
                  ? "bg-red-50 border-red-200 text-red-950" 
                  : "bg-emerald-50 border-emerald-200 text-emerald-900"
                }`}
            >
              {gameFeedback.isError ? (
                <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 animate-bounce mt-0.5" />
              ) : (
                <Sparkles className="w-5 h-5 text-emerald-500 flex-shrink-0 animate-pulse mt-0.5" />
              )}
              <div className="flex-1">
                <p>{gameFeedback.text}</p>
                <div className="flex justify-end mt-1.5">
                  <button
                    onClick={() => speakText(activeItem.fact)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 bg-white/80 border p-1 px-2.5 rounded-md hover:bg-white cursor-pointer"
                  >
                    <Volume2 className="w-3" /> Read Aloud
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Gate Choices Tray (Shark, Turtle, Trash) */}
          <div className="grid grid-cols-3 gap-2.5 md:gap-4 max-w-xl mx-auto w-full mb-2">
            
            {/* Great White Shark (Carnivore Option) */}
            <button
              onClick={() => handleGateClick("shark")}
              disabled={gameFeedback !== null}
              className={`p-3.5 rounded-2xl border-2 flex flex-col items-center gap-1 transition-all cursor-pointer select-none
                ${gameFeedback 
                  ? "bg-gray-50 border-gray-150 opacity-40 cursor-not-allowed" 
                  : "bg-blue-50 border-blue-200 hover:border-blue-400 hover:bg-blue-100/50"
                }`}
            >
              <span className="text-3xl">🦈</span>
              <span className="text-[11px] font-bold font-sans text-blue-900">Shark Feed</span>
              <span className="text-[9px] font-mono font-semibold text-blue-500 uppercase bg-blue-100/60 px-1.5 py-0.5 rounded-full mt-1">
                Carnivore
              </span>
            </button>

            {/* Green Sea Turtle (Herbivore Option) */}
            <button
              onClick={() => handleGateClick("turtle")}
              disabled={gameFeedback !== null}
              className={`p-3.5 rounded-2xl border-2 flex flex-col items-center gap-1 transition-all cursor-pointer select-none
                ${gameFeedback 
                  ? "bg-gray-50 border-gray-150 opacity-40 cursor-not-allowed" 
                  : "bg-emerald-50 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-100/50"
                }`}
            >
              <span className="text-3xl">🐢</span>
              <span className="text-[11px] font-bold font-sans text-emerald-900">Turtle Feed</span>
              <span className="text-[9px] font-mono font-semibold text-emerald-600 uppercase bg-emerald-100/60 px-1.5 py-0.5 rounded-full mt-1">
                Herbivore
              </span>
            </button>

            {/* Recycling Catcher (Prism recycle Option) */}
            <button
              onClick={() => handleGateClick("recycle")}
              disabled={gameFeedback !== null}
              className={`p-3.5 rounded-2xl border-2 flex flex-col items-center gap-1 transition-all cursor-pointer select-none
                ${gameFeedback 
                  ? "bg-gray-50 border-gray-150 opacity-40 cursor-not-allowed" 
                  : "bg-orange-50 border-orange-200 hover:border-orange-400 hover:bg-orange-100/50"
                }`}
            >
              <span className="text-3xl">🚮</span>
              <span className="text-[11px] font-bold font-sans text-orange-900">Trash Bin</span>
              <span className="text-[9px] font-mono font-semibold text-orange-600 uppercase bg-orange-100/60 px-1.5 py-0.5 rounded-full mt-1">
                Recycle
              </span>
            </button>

          </div>

          {/* Core Tip footer */}
          <div className="flex items-center justify-center gap-1 p-2 border-t border-slate-100 mt-2">
            <HelpCircle className="w-4 h-4 text-cyan-400" />
            <span className="text-[10px] font-mono text-cyan-700">
              Score Rate: {successCount} / {itemsSorted} Correctly Navigated
            </span>
          </div>

        </div>
      ) : (
        // Feeding completed
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-white">
          <div className="text-6xl animate-bounce mb-3">🦈🐢🌊👑</div>
          <h4 className="text-2xl font-bold text-gray-900">Ocean Ecology Master!</h4>
          <p className="text-gray-600 text-sm max-w-md mt-1">
            Phenomenal tasking! You successfully sorted dietary fuels (sea grass vs mackerel) and isolated chemical plastic bottles, keeping our beautiful deep blue coral reefs crystal clear!
          </p>
          <div className="bg-cyan-50 text-cyan-800 text-xs font-semibold px-4 py-2 rounded-xl mt-4 border border-cyan-100">
            Final Accuracy: {Math.round((successCount / feedingDeck.length) * 100)}% (+100 Ocean Coins!)
          </div>
          <button
            onClick={() => { playClick(); onComplete(100); }}
            className="mt-6 px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold transition-all shadow-md text-sm cursor-pointer"
          >
            Claim Ocean Badge Explorer
          </button>
        </div>
      )}
    </div>
  );
}
