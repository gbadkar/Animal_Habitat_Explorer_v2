/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import WorldMap from "./components/WorldMap";
import HabitatScreen from "./components/HabitatScreen";
import BadgeShelf from "./components/BadgeShelf";
import { GameState } from "./types";
import { playClick, playSuccess, playBadgeUnlock, speakText, getMutedState, setMutedState, getPausedState, setPausedState } from "./utils/audio";
import { Compass, Trophy, RotateCcw, Volume2, VolumeX, Pause, Play, Sparkles, Star } from "lucide-react";

const LOCAL_STORAGE_KEY = "animal_explorer_save_state_v1";

const initialGameState: GameState = {
  unlockedBadgeIds: [],
  unlockedAnimalIds: [],
  quizScores: {},
  completedGames: [],
  points: 100, // start with a small reward
  hasVisitedMap: false,
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [activeScreen, setActiveScreen] = useState<"world-map" | "habitat-explore" | "badges">("world-map");
  const [selectedHabitatId, setSelectedHabitatId] = useState<string | null>(null);
  const [showCelebration, setShowCelebration] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);

  // Sync to local storage on changes
  const saveGameState = (newState: GameState) => {
    setGameState(newState);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newState));
    } catch (e) {
      console.warn("Could not save to local storage", e);
    }
  };

  // Load from local storage
  useEffect(() => {
    setIsMuted(getMutedState());
    setIsPaused(getPausedState());
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setGameState(JSON.parse(saved));
      } else {
        // Initial welcome narration
        setTimeout(() => {
          speakText("Welcome, Young Biologist! Complete scavenger hunts around the globe to discover wild animals and earn rare badges!");
        }, 1200);
      }
    } catch (e) {
      console.warn("Could not load save state from local storage", e);
    }
  }, []);

  // Reconcile and auto-unlock badges if conditions are met
  useEffect(() => {
    const nextBadgeIds = [...(gameState.unlockedBadgeIds || [])];
    let changed = false;
    let earnedPoints = 0;

    const habitats = ["arctic", "rainforest", "desert", "ocean"];
    habitats.forEach(id => {
      const isQuizPerfect = ((gameState.quizScores || {})[id] || 0) === 3;
      const isGameDone = (gameState.completedGames || []).includes(id);

      if (isQuizPerfect && isGameDone && !nextBadgeIds.includes(id)) {
        nextBadgeIds.push(id);
        changed = true;
        earnedPoints += 200;
      }
    });

    const isGrandReady = habitats.every(id => nextBadgeIds.includes(id));
    if (isGrandReady && !nextBadgeIds.includes("world_explorer")) {
      nextBadgeIds.push("world_explorer");
      changed = true;
    }

    if (changed) {
      saveGameState({
        ...gameState,
        unlockedBadgeIds: nextBadgeIds,
        points: (gameState.points || 0) + earnedPoints,
      });
      playBadgeUnlock();
      const newlyUnlocked = nextBadgeIds.find(id => !(gameState.unlockedBadgeIds || []).includes(id));
      if (newlyUnlocked) {
        if (newlyUnlocked === "world_explorer") {
          setShowCelebration("Grand World Explorer");
          speakText("Amazing! You unlocked all trophies and became a Grand World Explorer!");
        } else {
          setShowCelebration(
            newlyUnlocked === "arctic" 
              ? "Arctic Scout" 
              : newlyUnlocked === "rainforest" 
                ? "Rainforest Ranger" 
                : newlyUnlocked === "desert" 
                  ? "Desert Survivor" 
                  : "Ocean Deep Diver"
          );
        }
      }
    }
  }, [gameState, saveGameState]);

  const handleToggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    setMutedState(nextMute);
    playClick();
  };

  const handleTogglePause = () => {
    const nextPause = !isPaused;
    setIsPaused(nextPause);
    setPausedState(nextPause);
    playClick();
  };

  const handleSpyAnimal = (animalId: string) => {
    if (gameState.unlockedAnimalIds.includes(animalId)) return;
    
    const nextAnimals = [...gameState.unlockedAnimalIds, animalId];
    const nextPoints = gameState.points + 50; // reward for spotting

    saveGameState({
      ...gameState,
      unlockedAnimalIds: nextAnimals,
      points: nextPoints
    });
  };

  const handleExploreHabitat = (habitatId: string) => {
    setSelectedHabitatId(habitatId);
    setActiveScreen("habitat-explore");
  };

  const handleBackToMap = () => {
    setActiveScreen("world-map");
    setSelectedHabitatId(null);
  };

  const handleAwardPoints = (pts: number) => {
    saveGameState({
      ...gameState,
      points: gameState.points + pts
    });
  };

  const handleSaveQuizScore = (habitatId: string, score: number) => {
    const nextQuizScores = {
      ...(gameState.quizScores || {}),
      [habitatId]: Math.max((gameState.quizScores || {})[habitatId] || 0, score),
    };
    
    const nextBadgeIds = [...gameState.unlockedBadgeIds];
    const isGameDone = (gameState.completedGames || []).includes(habitatId);
    const isQuizPerfect = nextQuizScores[habitatId] === 3;
    let badgeUnlocked = false;
    let earnedPoints = 0;

    if (isGameDone && isQuizPerfect && !nextBadgeIds.includes(habitatId)) {
      nextBadgeIds.push(habitatId);
      badgeUnlocked = true;
      earnedPoints = 200;
      playBadgeUnlock();
    }

    const nextState = {
      ...gameState,
      quizScores: nextQuizScores,
      unlockedBadgeIds: nextBadgeIds,
      points: gameState.points + earnedPoints,
    };

    const isGrandReady = ["arctic", "rainforest", "desert", "ocean"].every(id => nextBadgeIds.includes(id));
    if (isGrandReady && !nextBadgeIds.includes("world_explorer")) {
      nextState.unlockedBadgeIds.push("world_explorer");
      saveGameState(nextState);
      setShowCelebration("Grand World Explorer");
      speakText("Unbelievable job! You are officially a Grand World Explorer! You unlocked all trophies!");
    } else if (badgeUnlocked) {
      saveGameState(nextState);
      setShowCelebration(habitatId === "arctic" ? "Arctic Scout" : habitatId === "rainforest" ? "Rainforest Ranger" : habitatId === "desert" ? "Desert Survivor" : "Ocean Deep Diver");
    } else {
      saveGameState(nextState);
    }
  };

  const handleSaveGameComplete = (habitatId: string) => {
    const nextCompletedGames = [...(gameState.completedGames || [])];
    if (!nextCompletedGames.includes(habitatId)) {
      nextCompletedGames.push(habitatId);
    }

    const nextBadgeIds = [...gameState.unlockedBadgeIds];
    const isQuizPerfect = ((gameState.quizScores || {})[habitatId] || 0) === 3;
    let badgeUnlocked = false;
    let earnedPoints = 0;

    if (isQuizPerfect && !nextBadgeIds.includes(habitatId)) {
      nextBadgeIds.push(habitatId);
      badgeUnlocked = true;
      earnedPoints = 200;
      playBadgeUnlock();
    }

    const nextState = {
      ...gameState,
      completedGames: nextCompletedGames,
      unlockedBadgeIds: nextBadgeIds,
      points: gameState.points + earnedPoints,
    };

    const isGrandReady = ["arctic", "rainforest", "desert", "ocean"].every(id => nextBadgeIds.includes(id));
    if (isGrandReady && !nextBadgeIds.includes("world_explorer")) {
      nextState.unlockedBadgeIds.push("world_explorer");
      saveGameState(nextState);
      setShowCelebration("Grand World Explorer");
      speakText("Unbelievable job! You are officially a Grand World Explorer! You unlocked all trophies!");
    } else if (badgeUnlocked) {
      saveGameState(nextState);
      setShowCelebration(habitatId === "arctic" ? "Arctic Scout" : habitatId === "rainforest" ? "Rainforest Ranger" : habitatId === "desert" ? "Desert Survivor" : "Ocean Deep Diver");
    } else {
      saveGameState(nextState);
    }
  };

  const handleUnlockBadge = (badgeId: string) => {
    if (gameState.unlockedBadgeIds.includes(badgeId)) return;

    playBadgeUnlock();
    const nextBadges = [...gameState.unlockedBadgeIds, badgeId];
    
    // Check if fully complete (has all four base badges) to claim Grand Explorer
    const isGrandReady = ["arctic", "rainforest", "desert", "ocean"].every(id => nextBadges.includes(id));
    if (isGrandReady && !nextBadges.includes("world_explorer")) {
      nextBadges.push("world_explorer");
      setShowCelebration("Grand World Explorer");
      speakText("Unbelievable job! You are officially a Grand World Explorer! You unlocked all trophies!");
    } else {
      setShowCelebration(badgeId === "arctic" ? "Arctic Scout" : badgeId === "rainforest" ? "Rainforest Ranger" : badgeId === "desert" ? "Desert Survivor" : "Ocean Deep Diver");
    }

    saveGameState({
      ...gameState,
      unlockedBadgeIds: nextBadges,
      points: gameState.points + 200 // massive badge gold
    });
  };

  const handleResetGame = () => {
    playClick();
    setShowResetConfirm(true);
  };

  const handleConfirmReset = () => {
    playClick();
    saveGameState(initialGameState);
    setActiveScreen("world-map");
    setSelectedHabitatId(null);
    setShowResetConfirm(false);
    speakText("Scavenger hunt reset! Let's start exploring from the beginning.");
  };

  const handleAnnounceGreeting = () => {
    playClick();
    speakText("Welcome, Young Biologist! Navigate using the Expedition Map and the Trophy cabinet. Spot wild species on the continents, complete mini-games and quizzes, and fill your trophy shelf!");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans relative antialiased selection:bg-orange-100">
      
      {/* Dynamic Celebration Pop-up */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-120 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-sm text-center shadow-2xl relative border border-amber-250 flex flex-col items-center"
            >
              {/* Confetti effect inside standard box */}
              <div className="text-6xl animate-bounce mb-3">🏆🥇👑</div>
              <h3 className="text-2xl font-extrabold text-slate-900 leading-tight">
                Trophy Unlocked!
              </h3>
              <p className="text-purple-600 font-bold text-sm tracking-wide mt-1 uppercase font-mono bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
                {showCelebration} Badge
              </p>
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed mt-3 max-w-xs">
                Incredible biological scouting! You learned adaptations, finished the interactive mini-game tasks, and filled your trophy shelf cabinet.
              </p>
              <div className="bg-yellow-50 text-amber-800 text-xs font-semibold px-4 py-2.5 rounded-xl border border-yellow-250 mt-4 font-mono">
                +200 Grand Travel Stars !
              </div>
              <button
                onClick={() => { playClick(); setShowCelebration(null); }}
                className="mt-6 px-6 py-2.5 w-full rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                Assemble Badges Shelf
              </button>
            </motion.div>
          </motion.div>
        )}

        {showResetConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-120 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-sm text-center shadow-2xl relative border border-red-200 flex flex-col items-center"
            >
              <div className="text-6xl animate-bounce mb-3">⚠️🔄🎒</div>
              <h3 className="text-2xl font-extrabold text-slate-900 leading-tight">
                Reset Progress?
              </h3>
              <p className="text-red-600 font-bold text-xs tracking-wide mt-1 uppercase font-mono bg-red-50 px-3 py-1 rounded-full border border-red-100">
                Warning
              </p>
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed mt-3 max-w-xs">
                Are you sure you want to clear your scavenger hunt history and start a new game? This will lock all your unlocked trophies and animal findings!
              </p>
              <div className="flex gap-3 w-full mt-6">
                <button
                  onClick={() => { playClick(); setShowResetConfirm(false); }}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs transition cursor-pointer"
                >
                  Keep Exploring 🎒
                </button>
                <button
                  onClick={handleConfirmReset}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md transition cursor-pointer"
                >
                  Reset Game 🔄
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Header / Nav */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-100 px-4 py-2 select-none shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-3 items-center justify-between">
          
          {/* Brand Logo and Title */}
          <div className="flex items-center gap-3">
            <span className="text-3xl animate-bounce-slow h-10 w-10 bg-orange-100 rounded-xl flex items-center justify-center">🦓</span>
            <div>
              <h1 className="text-lg font-black tracking-tight text-slate-900 font-sans flex items-center gap-1.5">
                Animal Habitat Explorer
              </h1>
              <p className="text-[10px] text-gray-450 uppercase font-mono font-bold tracking-widest leading-none mt-1">
                Elementary Science Labs
              </p>
            </div>
          </div>

          {/* Navigation & Stars score */}
          <div className="flex items-center gap-2 md:gap-4">
            
            <nav className="flex bg-slate-50 p-1 rounded-xl border border-slate-200/50 font-bold font-sans text-xs">
              <button
                onClick={() => { playClick(); setActiveScreen("world-map"); setSelectedHabitatId(null); }}
                className={`py-1.5 px-3.5 rounded-lg flex items-center gap-1 transition cursor-pointer
                  ${activeScreen === "world-map" || activeScreen === "habitat-explore"
                    ? "bg-white text-slate-900 shadow-xs border border-slate-200/30" 
                    : "text-slate-550 hover:text-slate-800"
                  }`}
              >
                <Compass className="w-4 h-4" /> Continent Map
              </button>

              <button
                onClick={() => { playClick(); setActiveScreen("badges"); }}
                className={`py-1.5 px-3.5 rounded-lg flex items-center gap-1 transition cursor-pointer
                  ${activeScreen === "badges"
                    ? "bg-white text-slate-900 shadow-xs border border-slate-200/30" 
                    : "text-slate-550 hover:text-slate-800"
                  }`}
              >
                <Trophy className="w-4 h-4" /> Badge Cabinet
              </button>
            </nav>

            {/* Global Narration Controls */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200" id="audio-narration-panel">
              {/* Mute Button */}
              <button
                onClick={handleToggleMute}
                className={`p-1.5 rounded-lg transition-all flex items-center gap-1 font-sans text-[10px] font-bold cursor-pointer select-none
                  ${isMuted 
                    ? "bg-red-500 text-white shadow-xs" 
                    : "bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 shadow-3xs"
                  }`}
                title={isMuted ? "Unmute Fact Narration" : "Mute Fact Narration"}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span className="hidden md:inline">{isMuted ? "Muted" : "Mute"}</span>
              </button>

              {/* Pause/Resume Button */}
              <button
                onClick={handleTogglePause}
                disabled={isMuted}
                className={`p-1.5 rounded-lg transition-all flex items-center gap-1 font-sans text-[10px] font-bold select-none
                  ${isMuted
                    ? "opacity-40 cursor-not-allowed bg-slate-50 text-slate-400"
                    : isPaused 
                      ? "bg-amber-500 text-white shadow-xs cursor-pointer" 
                      : "bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 shadow-3xs cursor-pointer"
                  }`}
                title={isPaused ? "Resume Fact Narration" : "Pause Fact Narration"}
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                <span className="hidden md:inline">{isPaused ? "Paused" : "Pause"}</span>
              </button>
            </div>

            {/* Stars Bubble */}
            <div className="bg-amber-100/80 text-amber-950 font-bold px-3.5 py-1.5 rounded-full border border-amber-250 flex items-center gap-1 font-mono text-xs shadow-inner">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500 animate-spin-slow" />
              <span>⭐ {gameState.points}</span>
            </div>

          </div>

        </div>
      </header>

      {/* Main Container screen transitions */}
      <main className="max-w-7xl mx-auto w-full px-4 py-8 flex-1 flex flex-col justify-start">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen + (selectedHabitatId || "")}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="w-full flex-1"
          >
            {activeScreen === "world-map" && (
              <WorldMap 
                unlockedAnimalIds={gameState.unlockedAnimalIds}
                onSpyAnimal={handleSpyAnimal}
                onExploreHabitat={handleExploreHabitat}
                points={gameState.points}
              />
            )}

            {activeScreen === "habitat-explore" && selectedHabitatId && (
              <HabitatScreen
                habitatId={selectedHabitatId}
                onBackToMap={handleBackToMap}
                 onUnlockBadge={handleUnlockBadge}
                onAwardPoints={handleAwardPoints}
                unlockedBadgeIds={gameState.unlockedBadgeIds}
                completedGames={gameState.completedGames || []}
                quizScores={gameState.quizScores || {}}
                onSaveQuizScore={handleSaveQuizScore}
                onSaveGameComplete={handleSaveGameComplete}
              />
            )}

            {activeScreen === "badges" && (
              <BadgeShelf
                unlockedBadgeIds={gameState.unlockedBadgeIds}
                points={gameState.points}
                unlockedAnimalIds={gameState.unlockedAnimalIds}
                quizScores={gameState.quizScores}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer / Clear tool row */}
      <footer className="bg-white border-t border-slate-100 py-5 px-4 select-none mt-12 text-center text-slate-400 text-xs font-sans">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 justify-center sm:justify-start">
            <button
              onClick={handleAnnounceGreeting}
              className="p-1.5 rounded-full bg-slate-50 hover:bg-slate-100 border text-slate-600 transition flex items-center justify-center cursor-pointer"
              title="Global Audio Travel Guide"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono">Audio assistance enabled for pre-readers & elementary kids</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleResetGame}
              className="flex items-center gap-1 justify-center py-1.5 px-3 rounded-lg border border-red-200 text-red-600 font-bold hover:bg-red-50 hover:border-red-300 transition text-[10px] uppercase font-mono tracking-widest cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset Scavenger Progress
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}
