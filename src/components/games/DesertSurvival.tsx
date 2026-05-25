/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { playClick, playSuccess, playFail, speakText } from "../../utils/audio";
import { Shield, Sun, Wind, HelpCircle, Check, Play, Volume2 } from "lucide-react";

interface DesertSurvivalProps {
  onComplete: (score: number) => void;
}

interface Choice {
  id: string;
  text: string;
  icon: string;
  isCorrect: boolean;
  consequence: string;
}

interface Scenario {
  id: number;
  title: string;
  icon: React.ReactNode;
  themeColor: string;
  textColor: string;
  accentBg: string;
  problem: string;
  choices: Choice[];
}

export default function DesertSurvival({ onComplete }: DesertSurvivalProps) {
  const [currentStep, setCurrentStep] = useState<number>(0); // 0, 1, 2 = scenarios, 3 = complete
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState<string | null>(null);
  const [isSuccessState, setIsSuccessState] = useState<boolean>(false);
  const [hasClaimed, setHasClaimed] = useState<boolean>(false);

  const triggerComplete = (score: number) => {
    if (hasClaimed) return;
    setHasClaimed(true);
    onComplete(score);
  };

  const scenarios: Scenario[] = [
    {
      id: 0,
      title: "Hot Afternoon Sun! (115°F / 46°C)",
      icon: <Sun className="w-6 h-6 text-amber-500 animate-spin-slow" />,
      themeColor: "from-amber-100 to-yellow-150 border-amber-300",
      textColor: "text-amber-800",
      accentBg: "bg-amber-100/50",
      problem: "The burning afternoon sun is scorching the sand dunes! How does the Fennec Fox stay cool and protect its tiny pink toes?",
      choices: [
        {
          id: "burrow",
          text: "Sleep deep inside a cool underground burrow!",
          icon: "🕳️💤",
          isCorrect: true,
          consequence: "Superb choice! Underground soil stays cozy and cool (around 75°F). Fennec foxes are nocturnal, sleeping away the sizzling heat in their sub-sand cozy burrows!"
        },
        {
          id: "run",
          text: "Run around on top of the dunes to get a breeze!",
          icon: "🏃‍♂️🔥",
          isCorrect: false,
          consequence: "Ouch! Sizzling hot sand! Even with hairy paw-socks, the desert sun is too intense. The fox starts over-heating and must retreat!"
        }
      ]
    },
    {
      id: 1,
      title: "Sudden Gritty Sandstorm!",
      icon: <Wind className="w-6 h-6 text-orange-400 animate-bounce" />,
      themeColor: "from-orange-100 to-amber-200 border-orange-300",
      textColor: "text-orange-900",
      accentBg: "bg-orange-100/50",
      problem: "Gale-force winds are whipping up a violent storm of stinging sand! How does the Fox protect its big eyes and nose from the clouds?",
      choices: [
        {
          id: "bark",
          text: "Open eyes wide and bark loud at the wind!",
          icon: "🦊😠",
          isCorrect: false,
          consequence: "Oh dear! Grit and dust get straight inside the fox's eyes and nose! It gets very sneezy and uncomfortable."
        },
        {
          id: "squint",
          text: "Use triple eyelids to squint, and squeeze its nostrils shut!",
          icon: "🛡️🦊",
          isCorrect: true,
          consequence: "Spot-on! Our desert friends have secondary clear eyelids that act like goggles, and special voluntary muscles inside their snout to seal out flying sand!"
        }
      ]
    },
    {
      id: 2,
      title: "Midnight Hunger Seek!",
      icon: <Shield className="w-6 h-6 text-indigo-500" />,
      themeColor: "from-indigo-150 to-blue-200 border-indigo-250",
      textColor: "text-indigo-900",
      accentBg: "bg-indigo-100/30",
      problem: "It is pitch black at midnight! The sand is cold, and Fennec Fox's belly is grumbling. How can it catch bugs hiding under the sand dunes?",
      choices: [
        {
          id: "ears",
          text: "Listen using giant 6-inch radar ears!",
          icon: "👂🪲",
          isCorrect: true,
          consequence: "Incredible tracking! Fennec's enormous ears work like radar dishes. They capture the tiny, soft scratching noises of beetles crawling inches below the thick sand!"
        },
        {
          id: "cactus_hunt",
          text: "Bite massive spiky cacti hoping they hide honey!",
          icon: "🌵🐝",
          isCorrect: false,
          consequence: "Yikes! Prickly needles poke its soft nose. Deserts don't hide honey shelves! That leaves the poor fox empty-handed and sore."
        }
      ]
    }
  ];

  const handleChoiceSelect = (choice: Choice) => {
    if (selectedChoiceId) return; // Wait for next tick

    playClick();
    setSelectedChoiceId(choice.id);
    setFeedbackText(choice.consequence);
    setIsSuccessState(choice.isCorrect);

    if (choice.isCorrect) {
      playSuccess();
      speakText(`Good choice! ${choice.consequence}`);
    } else {
      playFail();
      speakText(`Not quite! ${choice.consequence}`);
    }
  };

  const handleNextStep = () => {
    playClick();
    setSelectedChoiceId(null);
    setFeedbackText(null);
    setIsSuccessState(false);

    if (currentStep < scenarios.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Completed last step! Show victory screen
      setCurrentStep(scenarios.length);
      setTimeout(() => {
        triggerComplete(100);
      }, 5000);
    }
  };

  const resetGame = () => {
    playClick();
    setCurrentStep(0);
    setSelectedChoiceId(null);
    setFeedbackText(null);
    setIsSuccessState(false);
  };

  const activeScenario = scenarios[currentStep];

  return (
    <div id="desert-game-root" className="relative w-full rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-gradient-to-b from-amber-100 via-amber-50 to-white min-h-[500px] flex flex-col">
      
      {/* Game Header */}
      <div className="bg-amber-600 text-white py-3 px-6 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-yellow-300 animate-pulse" />
          <h3 className="font-bold font-sans tracking-tight text-lg">Desert Game: Fennec Fox Tracker!</h3>
        </div>
        <div className="text-sm font-semibold bg-amber-700/60 px-3 py-1 rounded-full font-mono">
          Stage: {currentStep < scenarios.length ? `${currentStep + 1} / ${scenarios.length}` : "Finished"}
        </div>
      </div>

      {currentStep < scenarios.length ? (
        <div className="flex-1 flex flex-col">
          {/* Situation Header */}
          <div className={`p-4 border-b ${activeScenario.themeColor} flex items-center gap-3 transition-colors duration-300`}>
            {activeScenario.icon}
            <div>
              <h4 className={`font-bold font-sans ${activeScenario.textColor}`}>
                Situation {activeScenario.id + 1}: {activeScenario.title}
              </h4>
            </div>
          </div>

          {/* Main Visual Board */}
          <div className="flex-1 relative w-full min-h-[220px] bg-gradient-to-b from-amber-200/40 to-yellow-50 overflow-hidden p-6 flex flex-col items-center justify-center">
            
            {/* Dune illustrations */}
            <div className="absolute inset-x-0 bottom-0 h-12 bg-amber-200 rounded-t-[100px] opacity-80"></div>
            <div className="absolute inset-x-12 bottom-0 h-16 bg-amber-200/60 rounded-t-[120px]"></div>

            {/* Fennec Fox SVG Rendering */}
            <div className="relative w-40 h-40 z-10 flex items-center justify-center">
              <motion.div
                animate={isSuccessState ? { y: [0, -15, 0], scale: [1, 1.05, 1] } : selectedChoiceId ? { x: [-5, 5, -5, 5, 0] } : { y: [0, -4, 0] }}
                transition={{ duration: isSuccessState ? 1 : selectedChoiceId ? 0.3 : 3, repeat: selectedChoiceId ? 1 : Infinity }}
              >
                <svg className="w-32 h-32" viewBox="0 0 64 64">
                  {/* Sandy fox coat color */}
                  {/* Huge 6-inch Ears */}
                  <polygon points="12,18 20,2 26,16" fill="#FED7AA" stroke="#FDBA74" strokeWidth="1.5" />
                  <polygon points="15,16 20,5 23,15" fill="#FECDD3" /> {/* ear inside pink */}

                  <polygon points="52,18 44,2 38,16" fill="#FED7AA" stroke="#FDBA74" strokeWidth="1.5" />
                  <polygon points="49,16 44,5 41,15" fill="#FECDD3" /> {/* ear inside pink */}

                  {/* Face Body */}
                  <ellipse cx="32" cy="32" rx="16" ry="12" fill="#FDBA74" />
                  <ellipse cx="32" cy="35" rx="10" ry="8" fill="#FFF" />

                  {/* Furry paw-socks */}
                  <circle cx="21" cy="48" r="4.5" fill="#FFEDD5" />
                  <circle cx="43" cy="48" r="4.5" fill="#FFEDD5" />

                  {/* Huge eyes (Nocturnal) */}
                  <circle cx="24" cy="28" r="4" fill="#111827" />
                  <circle cx="24" cy="27" r="1" fill="#FFF" />
                  <circle cx="40" cy="28" r="4" fill="#111827" />
                  <circle cx="40" cy="27" r="1" fill="#FFF" />

                  {/* Snout Nose */}
                  <ellipse cx="32" cy="34" rx="2" ry="1.5" fill="#000" />
                  
                  {/* Sleepy eyes if burrowed */}
                  {selectedChoiceId === "burrow" && (
                    <>
                      <rect x="20" y="27" width="8" height="2" fill="#FDBA74" />
                      <rect x="36" y="27" width="8" height="2" fill="#FDBA74" />
                    </>
                  )}
                  {/* Happy mouth */}
                  <path d="M 30,38 Q 32,40 34,38" stroke="#000" strokeWidth="1.5" fill="none" />
                </svg>
              </motion.div>

              {/* Little Beetle Accessory if searching at night */}
              {selectedChoiceId === "ears" && (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute bottom-1 right-2 text-xl"
                >
                  🪲
                </motion.div>
              )}
            </div>

            <p className="text-gray-800 text-sm md:text-base font-semibold text-center max-w-md z-15 mt-2 bg-white/70 backdrop-blur-xs p-3 rounded-xl border border-amber-100">
              {activeScenario.problem}
            </p>
          </div>

          {/* Interactive Choice shelf */}
          <div className="p-5 bg-white border-t border-slate-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeScenario.choices.map((choice) => {
                const isThisSelected = selectedChoiceId === choice.id;
                const isDisable = selectedChoiceId !== null;
                return (
                  <button
                    key={choice.id}
                    onClick={() => handleChoiceSelect(choice)}
                    disabled={isDisable}
                    className={`p-3.5 rounded-xl border-2 text-left flex items-center gap-3 transition-all cursor-pointer select-none
                      ${isThisSelected 
                        ? choice.isCorrect 
                          ? "bg-emerald-50 border-emerald-400 text-emerald-950" 
                          : "bg-red-50 border-red-300 text-red-950"
                        : isDisable 
                          ? "bg-gray-50 border-gray-100 text-gray-300"
                          : "bg-white hover:bg-amber-50/40 border-slate-200 hover:border-amber-400"
                      }`}
                  >
                    <span className="text-3xl">{choice.icon}</span>
                    <span className="text-xs md:text-sm font-bold font-sans leading-snug">{choice.text}</span>
                  </button>
                );
              })}
            </div>

            {/* Choice Explanation Text */}
            <AnimatePresence>
              {feedbackText && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className={`mt-4 p-4 rounded-xl border text-xs md:text-sm font-sans flex flex-col gap-2
                    ${isSuccessState ? "bg-emerald-50 text-emerald-900 border-emerald-200" : "bg-red-50 text-red-900 border-red-200"}`}
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    {isSuccessState ? "✅ Spot-On Adaptation!" : "❌ Try Another Spot!"}
                  </div>
                  <p>{feedbackText}</p>
                  
                  <div className="flex justify-between items-center mt-2 font-sans pt-1">
                    <button
                      onClick={() => speakText(feedbackText || "")}
                      className="text-xs font-semibold px-2 px-3 py-1 bg-white border rounded-lg hover:bg-slate-50 text-slate-700 flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Read
                    </button>

                    <button
                      onClick={handleNextStep}
                      className={`px-4 py-1.5 rounded-lg font-bold text-white shadow-sm flex items-center gap-1 transition-all cursor-pointer text-xs
                        ${isSuccessState ? "bg-emerald-600 hover:bg-emerald-700" : "bg-red-600 hover:bg-red-700"}`}
                    >
                      {currentStep < scenarios.length - 1 ? (
                        <>Challenge {currentStep + 2} <Play className="w-3 h-3 fill-white" /></>
                      ) : (
                        "Finish Expedition!"
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      ) : (
        // Completed Level Screen
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-white">
          <div className="text-6xl animate-bounce mb-3">🦊🏜️🏅</div>
          <h4 className="text-2xl font-bold text-gray-900">Desert Survival Master!</h4>
          <p className="text-gray-600 text-sm max-w-md mt-1">
            Excellent! You helped Fennec Fox burrow underground during midday flares, guard against sandstorms with protected nostrils, and track bugs using radar-eared acoustics!
          </p>
          <div className="bg-amber-50 text-amber-800 text-xs font-semibold px-4 py-2 rounded-xl mt-4 border border-amber-100">
            +100 Survival Coins!
          </div>
          <button
            onClick={() => { playClick(); triggerComplete(100); }}
            className="mt-6 px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold transition-all shadow-md text-sm cursor-pointer"
          >
            Claim Desert Badge Explorer
          </button>
        </div>
      )}
    </div>
  );
}
