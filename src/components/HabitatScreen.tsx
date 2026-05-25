/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HABITATS, QUIZZES } from "../utils/data";
import { playClick, playSuccess, playFail, speakText, stopSpeech } from "../utils/audio";
import { ChevronLeft, BookOpen, Gamepad2, Award, Volume2, CheckCircle2, XCircle, ArrowRight, Sparkles } from "lucide-react";

// Import mini-games
import ArcticCamouflage from "./games/ArcticCamouflage";
import RainforestNest from "./games/RainforestNest";
import DesertSurvival from "./games/DesertSurvival";
import OceanFeeding from "./games/OceanFeeding";

interface HabitatScreenProps {
  habitatId: string;
  onBackToMap: () => void;
  onUnlockBadge: (badgeId: string) => void;
  onAwardPoints: (pts: number) => void;
  unlockedBadgeIds: string[];
  completedGames: string[];
  quizScores: Record<string, number>;
  onSaveQuizScore: (habitatId: string, score: number) => void;
  onSaveGameComplete: (habitatId: string) => void;
}

export default function HabitatScreen({
  habitatId,
  onBackToMap,
  onUnlockBadge,
  onAwardPoints,
  unlockedBadgeIds,
  completedGames,
  quizScores,
  onSaveQuizScore,
  onSaveGameComplete
}: HabitatScreenProps) {
  const [activeTab, setActiveTab] = useState<"encyclopedia" | "game" | "quiz">("encyclopedia");
  const [selectedAnimalIndex, setSelectedAnimalIndex] = useState<number>(0);
  const [gameCompleted, setGameCompleted] = useState<boolean>(false);

  // Quiz state
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({}); // questionIndex -> chosenOptionIndex
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);

  const habitat = HABITATS.find(h => h.id === habitatId)!;
  const quizQuestions = QUIZZES[habitatId] || [];

  // Sync completion values when habitat or props change
  useEffect(() => {
    setGameCompleted(completedGames.includes(habitatId));
    const score = quizScores[habitatId] || 0;
    setQuizScore(score);
    setQuizCompleted(score === quizQuestions.length);
  }, [habitatId, completedGames, quizScores]);

  // Stop speech when leaving the screen or changing tabs
  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [activeTab]);

  // Read out the introductory greeting
  useEffect(() => {
    const greetingText = `Welcome to the ${habitat.name}! ${habitat.description} Let's read about the native animals first!`;
    speakText(greetingText);
  }, [habitatId]);

  const handleAnimalSelect = (idx: number) => {
    playClick();
    setSelectedAnimalIndex(idx);
    const animal = habitat.animals[idx];
    const speech = `${animal.name}. Scientific name: ${animal.scientificName}. Diet: ${animal.diet}. Interesting Fact: ${animal.funFact}`;
    speakText(speech);
  };

  const handleGameComplete = (score: number) => {
    playClick();
    setGameCompleted(true);
    onSaveGameComplete(habitatId);
    onAwardPoints(score);
  };

  const handleOptionSelect = (optIndex: number) => {
    if (selectedOption !== null) return; // limit double selects
    playClick();
    setSelectedOption(optIndex);
  };

  const handleNextQuizQuestion = () => {
    if (selectedOption === null) return;
    playClick();

    const isCorrect = selectedOption === quizQuestions[currentQuizIndex].correctIndex;
    const nextAnswers = { ...quizAnswers, [currentQuizIndex]: selectedOption };
    setQuizAnswers(nextAnswers);

    if (isCorrect) {
      playSuccess();
      setQuizScore(prev => prev + 1);
    } else {
      playFail();
    }

    setSelectedOption(null);

    if (currentQuizIndex < quizQuestions.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
    } else {
      // Evaluate end of quiz
      const finalCorrectCount = isCorrect ? quizScore + 1 : quizScore;
      setQuizCompleted(true);
      
      const totalScorePoints = finalCorrectCount * 50;
      onAwardPoints(totalScorePoints);
      onSaveQuizScore(habitatId, finalCorrectCount);

      if (finalCorrectCount === quizQuestions.length) {
        // Perfect score handles automatic badge unlock if mini-game is also fulfilled!
        playSuccess();
        speakText(`Incredible job! You answered all ${quizQuestions.length} questions correctly! You earned a perfect score and unlocked coins.`);
      } else {
        playFail();
        speakText(`Fantastic effort! You got ${finalCorrectCount} out of ${quizQuestions.length} correct. Play again to get perfect marks and unlock your ecosystem badge!`);
      }
    }
  };

  const resetQuiz = () => {
    playClick();
    setCurrentQuizIndex(0);
    setQuizAnswers({});
    setQuizCompleted(false);
    setSelectedOption(null);
    setQuizScore(0);
  };

  // Render correct mini-game component
  const renderMiniGame = () => {
    switch (habitatId) {
      case "arctic":
        return <ArcticCamouflage onComplete={handleGameComplete} />;
      case "rainforest":
        return <RainforestNest onComplete={handleGameComplete} />;
      case "desert":
        return <DesertSurvival onComplete={handleGameComplete} />;
      case "ocean":
        return <OceanFeeding onComplete={handleGameComplete} />;
      default:
        return <div className="text-center py-10">Mini-game config missing</div>;
    }
  };

  return (
    <div id="habitat-dashboard" className="w-full flex flex-col gap-6 font-sans">
      
      {/* Return Navigation and Title Line */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <button
          onClick={() => { playClick(); stopSpeech(); onBackToMap(); }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white shadow-sm text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Field Map
        </button>

        <div className="flex items-center gap-2">
          {unlockedBadgeIds.includes(habitatId) ? (
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
              🏅 Badge Earned!
            </span>
          ) : (
            <span className="bg-slate-100 text-gray-500 text-xs font-bold px-3 py-1 rounded-full border flex items-center gap-1">
              🎒 Exploratory Stage
            </span>
          )}
        </div>
      </div>

      {/* Hero Welcome banner */}
      <div className={`p-6 rounded-3xl border-2 ${habitat.bannerColor} flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm`}>
        <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
          <span className="text-5xl md:text-6xl animate-bounce-slow">{habitat.icon}</span>
          <div>
            <h2 className={`text-2xl md:text-3xl font-extrabold tracking-tight ${habitat.textColor}`}>
              {habitat.name}
            </h2>
            <p className="text-gray-500 text-[10px] uppercase font-mono font-bold tracking-widest mt-0.5">
              Natural Habitat of {habitat.continent}
            </p>
            <p className="text-slate-600 text-xs md:text-sm mt-2 max-w-2xl leading-relaxed">
              {habitat.description}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-slate-200 font-sans font-bold text-sm bg-slate-50 p-1 rounded-xl">
        <button
          onClick={() => { playClick(); setActiveTab("encyclopedia"); }}
          className={`flex-1 py-2.5 rounded-lg flex items-center justify-center gap-2 transition cursor-pointer 
            ${activeTab === "encyclopedia" 
              ? "bg-white text-gray-900 shadow-sm border border-slate-100" 
              : "text-slate-500 hover:text-slate-800"
            }`}
        >
          <BookOpen className="w-4 h-4" /> Animal Journal
        </button>

        <button
          onClick={() => { playClick(); setActiveTab("game"); }}
          className={`flex-1 py-2.5 rounded-lg flex items-center justify-center gap-2 transition cursor-pointer
            ${activeTab === "game" 
              ? "bg-white text-gray-900 shadow-sm border border-slate-100" 
              : "text-slate-500 hover:text-slate-800"
            }`}
        >
          <Gamepad2 className="w-4 h-4" /> Adaptation Mini-Game
        </button>

        <button
          onClick={() => { playClick(); setActiveTab("quiz"); }}
          className={`flex-1 py-2.5 rounded-lg flex items-center justify-center gap-2 transition cursor-pointer
            ${activeTab === "quiz" 
              ? "bg-white text-gray-900 shadow-sm border border-slate-100" 
              : "text-slate-500 hover:text-slate-800"
            }`}
        >
          <Award className="w-4 h-4" /> Trivia Quiz
        </button>
      </div>

      {/* Active Tab rendering */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="w-full flex-1"
        >
          
          {/* TAB 1: ANIMAL ENCYCLOPEDIA */}
          {activeTab === "encyclopedia" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Left Selector Column */}
              <div className="col-span-1 flex flex-col gap-2">
                <h4 className="text-[11px] font-mono tracking-widest uppercase font-bold text-gray-400 mb-2">
                  Ecosystem Members
                </h4>
                {habitat.animals.map((itm, index) => {
                  const isSelected = index === selectedAnimalIndex;
                  return (
                    <button
                      key={itm.id}
                      onClick={() => handleAnimalSelect(index)}
                      className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer select-none
                        ${isSelected 
                          ? "bg-slate-900 border-slate-900 text-white shadow-md font-sans" 
                          : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700"
                        }`}
                    >
                      <span className="text-2xl">{itm.icon}</span>
                      <div className="truncate">
                        <span className="text-xs font-bold block">{itm.name}</span>
                        <span className={`text-[9px] block italic ${isSelected ? "text-slate-300" : "text-gray-400"}`}>
                          {itm.scientificName}
                        </span>
                      </div>
                    </button>
                  );
                })}

                <div className="mt-4 p-3.5 rounded-2xl bg-blue-50 border border-blue-100 flex flex-col gap-1 text-[11px]" id="companion-badge-requirement-hint">
                  <span className="font-bold text-blue-900 flex items-center gap-1">🏆 How to earn badge:</span>
                  <span className="text-blue-800 leading-relaxed font-sans">
                    1. Help the ecosystem species in the dynamic <strong>Mini-Game tab</strong>.<br />
                    2. Answer <strong>3/3 perfect questions</strong> on the <strong>Quiz tab</strong> to register your badge!
                  </span>
                </div>
              </div>

              {/* Right Profile Details Display Sheet */}
              {(() => {
                const anim = habitat.animals[selectedAnimalIndex];
                return (
                  <div className="col-span-1 md:col-span-2 border border-slate-200 rounded-3xl p-6 bg-white shadow-sm flex flex-col justify-between" id="species-journal-card">
                    <div>
                      {/* Badge diet markers */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-4xl">{anim.icon}</span>
                          <div>
                            <h3 className="text-lg md:text-xl font-bold text-gray-900">{anim.name}</h3>
                            <p className="text-[11px] text-gray-400 italic">Scientific: {anim.scientificName}</p>
                          </div>
                        </div>

                        {/* Speech synthesis prompt */}
                        <button
                          onClick={() => {
                            playClick();
                            speakText(`${anim.name}. Scientific name: ${anim.scientificName}. Diet: ${anim.diet}. Fun Fact: ${anim.funFact}`);
                          }}
                          className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full transition cursor-pointer"
                          title="Read animal journal entry aloud"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Fact bubbles */}
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4 font-sans text-xs">
                        <div className="p-2.5 rounded-xl border bg-slate-50">
                          <span className="text-[9px] uppercase font-mono tracking-wider text-gray-400 font-bold block mb-0.5">Diet Type</span>
                          <span className="font-bold text-slate-800">{anim.diet}</span>
                        </div>
                        <div className="p-2.5 rounded-xl border bg-slate-50">
                          <span className="text-[9px] uppercase font-mono tracking-wider text-gray-400 font-bold block mb-0.5">Favorite Food</span>
                          <span className="font-bold text-slate-800">{anim.favoriteFood}</span>
                        </div>
                        <div className="p-2.5 rounded-xl border bg-slate-50">
                          <span className="text-[9px] uppercase font-mono tracking-wider text-gray-400 font-bold block mb-0.5">Global Status</span>
                          <span className={`font-bold ${anim.conservationStatus === "Lease Concern" ? "text-emerald-600" : "text-amber-600"}`}>
                            {anim.conservationStatus}
                          </span>
                        </div>
                      </div>

                      {/* Key adaptations list */}
                      <div className="mb-4">
                        <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 mb-2">
                          Super Adaptation Upgrades
                        </h4>
                        <div className="flex flex-col gap-1.5">
                          {anim.adaptations.map((adapt, index) => (
                            <div key={index} className="flex items-start gap-2 text-xs md:text-sm text-gray-700 bg-slate-50/50 p-2.5 rounded-xl border border-slate-100 leading-relaxed font-sans">
                              <span className="text-emerald-500 font-extrabold mt-0.5">✓</span>
                              <span>{adapt}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 flex gap-3 text-xs md:text-sm text-orange-950 italic">
                        <span className="text-2xl flex-shrink-0">💡</span>
                        <div>
                          <span className="font-bold font-sans not-italic block text-orange-900">Did you know?</span>
                          <span className="font-sans leading-relaxed">"{anim.funFact}"</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3">
                      <span className="text-[10px] text-gray-400 font-mono">
                        Source: Royal Biosphere Young Naturalist Registry
                      </span>
                      <button
                        onClick={() => { playClick(); setActiveTab("game"); }}
                        className="p-2 px-4 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition shadow flex items-center gap-1 cursor-pointer font-sans"
                      >
                        Launch Adaptation Mini-Game <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })()}

            </div>
          )}

          {/* TAB 2: MINI-GAME */}
          {activeTab === "game" && (
            <div className="max-w-3xl mx-auto">
              {renderMiniGame()}
            </div>
          )}

          {/* TAB 3: MCQ trivia QUIZ */}
          {activeTab === "quiz" && (
            <div className="max-w-2xl mx-auto border border-slate-200 rounded-3xl bg-white shadow-sm overflow-hidden p-6">
              
              {!quizCompleted ? (
                (() => {
                  const q = quizQuestions[currentQuizIndex];
                  return (
                    <div className="flex flex-col gap-6" id="quiz-question-container">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-mono uppercase font-bold tracking-widest text-slate-400">
                          Ecosystem Quiz: Question {currentQuizIndex + 1} / {quizQuestions.length}
                        </span>
                        
                        <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className="bg-indigo-600 h-full transition-all duration-300"
                            style={{ width: `${((currentQuizIndex) / quizQuestions.length) * 100}%` }}
                          />
                        </div>
                      </div>

                      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5">
                        <h4 className="text-sm md:text-base font-bold font-sans leading-relaxed text-indigo-950">
                          {q.question}
                        </h4>
                      </div>

                      <div className="flex flex-col gap-2.5">
                        {q.options.map((opt, oIdx) => {
                          const isChosen = selectedOption === oIdx;
                          const showCorrect = selectedOption !== null && oIdx === q.correctIndex;
                          const showWrong = isChosen && oIdx !== q.correctIndex;

                          return (
                            <button
                              key={oIdx}
                              onClick={() => handleOptionSelect(oIdx)}
                              disabled={selectedOption !== null}
                              className={`p-3.5 rounded-2xl border-2 text-left font-semibold text-xs md:text-sm font-sans flex items-center justify-between transition-all select-none cursor-pointer
                                ${showCorrect 
                                  ? "bg-green-50 border-green-500 text-green-950" 
                                  : showWrong 
                                    ? "bg-red-50 border-red-500 text-red-910" 
                                    : isChosen 
                                      ? "bg-indigo-100/50 border-indigo-500 text-indigo-950"
                                      : selectedOption !== null 
                                        ? "bg-slate-50 border-slate-100 text-slate-300 opacity-60 cursor-default"
                                        : "bg-white border-slate-200 hover:border-indigo-400 hover:bg-slate-50"
                                }`}
                            >
                              <span>{opt}</span>
                              {showCorrect && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                              {showWrong && <XCircle className="w-5 h-5 text-red-500" />}
                            </button>
                          );
                        })}
                      </div>

                      {/* Immediate Explanation Display */}
                      <AnimatePresence>
                        {selectedOption !== null && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className={`p-4 rounded-xl border text-xs md:text-sm transition-all flex flex-col gap-1.5
                              ${selectedOption === q.correctIndex 
                                ? "bg-green-50 border-green-200 text-green-900" 
                                : "bg-red-50 border-red-200 text-red-900"
                              }`}
                          >
                            <span className="font-bold flex items-center gap-1.5">
                              {selectedOption === q.correctIndex ? "🎉 Spot on! Correct Adaptation!" : "⚠️ Close! Let's examine biology:"}
                            </span>
                            <p className="leading-relaxed font-sans">{q.explanation}</p>
                            
                            <div className="flex justify-between items-center pt-2 border-t mt-1 border-slate-200">
                              <button
                                onClick={() => speakText(q.explanation)}
                                className="flex items-center gap-1 px-3 py-1 bg-white border border-slate-200 text-xs text-slate-705 rounded-lg hover:bg-slate-50 cursor-pointer"
                              >
                                <Volume2 className="w-3" /> Read Details
                              </button>

                              <button
                                onClick={handleNextQuizQuestion}
                                className="p-1 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                              >
                                {currentQuizIndex < quizQuestions.length - 1 ? "Next Question" : "Complete Quiz"} <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })()
              ) : (
                // Completed Quiz Screen
                <div className="text-center py-8 flex flex-col items-center justify-center gap-4">
                  <div className="text-6xl animate-bounce">
                    {quizScore === quizQuestions.length ? "👑🦎💯" : "🎒🌱🎉"}
                  </div>
                  
                  <div>
                    <h3 className="text-xl md:text-2xl font-extrabold text-slate-800">
                      Quiz Completed!
                    </h3>
                    <p className="text-slate-500 text-xs md:text-sm max-w-md mx-auto leading-relaxed mt-1">
                      You completed the {habitat.name} ecosystem check! Let's count your correct biology adaptations.
                    </p>
                  </div>

                  {/* High score badge */}
                  <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 w-full max-w-sm">
                    <span className="text-[10px] uppercase font-mono font-bold text-gray-400 block tracking-wider">Your Score</span>
                    <span className="text-3xl font-extrabold text-indigo-700 font-mono block mt-1">
                      {quizScore} / {quizQuestions.length} Correct
                    </span>
                    <span className="text-xs text-amber-600 font-bold block mt-1">
                      ⭐ Earned: {quizScore * 50} Trivia Coins!
                    </span>
                  </div>

                  {/* Requirements warning if incomplete badge */}
                  {quizScore === quizQuestions.length ? (
                    <div className="mt-2 bg-green-50 border border-green-200 rounded-xl p-3 max-w-md text-xs text-green-900 leading-normal">
                      {gameCompleted || unlockedBadgeIds.includes(habitatId) ? (
                        <>🎉 **Ecosystem badge fully unlocked!** You mastered both the habitat mini-game and solved the adaptation trivia perfectly!</>
                      ) : (
                        <>🌟 **Perfect Quiz!** Now travel to the **Mini-Game tab** and finalize the task to claim your persistent ecosystem badge!</>
                      )}
                    </div>
                  ) : (
                    <div className="mt-2 text-xs text-slate-400">
                      Tip: Get all 3 questions correct to unlock this ecosystem's persistent badge! Let's try again!
                    </div>
                  )}

                  <div className="flex gap-2.5 mt-2.5">
                    <button
                      onClick={resetQuiz}
                      className="px-4 py-2 border rounded-xl hover:bg-slate-50 text-slate-700 text-xs font-bold font-sans cursor-pointer"
                    >
                      Retry Quiz 🔄
                    </button>
                    
                    <button
                      onClick={() => { playClick(); onBackToMap(); }}
                      className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow transition cursor-pointer font-sans"
                    >
                      Return to Map 🧭
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}

        </motion.div>
      </AnimatePresence>

    </div>
  );
}
