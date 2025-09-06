import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Progress } from './ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { GameScreen, Faction, Army, BattleRoyaleState } from '../App';
import { Heart, Shield, Sparkles, Skull, Crown } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BattleRoyaleGameplayProps {
  onNavigate: (screen: GameScreen) => void;
  battleRoyaleState: BattleRoyaleState;
  setBattleRoyaleState: (state: BattleRoyaleState) => void;
  selectedFaction: Faction;
}

const krishnaQuotes = [
  "In the arena of dharma, only the righteous shall prevail.",
  "Battle not for victory alone, but for the triumph of truth.",
  "Let courage be your weapon and wisdom your shield.",
  "The battlefield tests not just strength, but the purity of one's heart.",
  "Fight with honor, for that is the way of the noble warrior.",
  "In unity of purpose, find your greatest strength."
];

export function BattleRoyaleGameplay({ 
  onNavigate, 
  battleRoyaleState, 
  setBattleRoyaleState, 
  selectedFaction 
}: BattleRoyaleGameplayProps) {
  const [showKrishnaDialog, setShowKrishnaDialog] = useState(false);
  const [currentQuote, setCurrentQuote] = useState('');
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [moraleBoosted, setMoraleBoosted] = useState(false);
  const [eliminationMessage, setEliminationMessage] = useState('');
  const [isSpectating, setIsSpectating] = useState(false);

  const playerArmy = battleRoyaleState.armies.find(army => army.isPlayer);
  const activeArmies = battleRoyaleState.armies.filter(army => !army.isEliminated);

  useEffect(() => {
    // Start battle simulation
    const timer = setTimeout(() => {
      simulateBattleRound();
    }, 2000);

    // Show Krishna dialog periodically
    const krishnaTimer = setTimeout(() => {
      showKrishnaWisdom();
    }, 8000);

    return () => {
      clearTimeout(timer);
      clearTimeout(krishnaTimer);
    };
  }, [battleRoyaleState.currentRound]);

  const simulateBattleRound = () => {
    if (activeArmies.length <= 1) {
      // Battle Royal is over
      setTimeout(() => onNavigate('victory'), 2000);
      return;
    }

    let updatedArmies = [...battleRoyaleState.armies];
    let newBattleLog: string[] = [];
    let newEliminationOrder = [...battleRoyaleState.eliminationOrder];

    // Each army attacks a random other army
    activeArmies.forEach(attackingArmy => {
      if (attackingArmy.isEliminated) return;

      const possibleTargets = activeArmies.filter(army => 
        army.faction !== attackingArmy.faction && !army.isEliminated
      );
      
      if (possibleTargets.length === 0) return;

      const target = possibleTargets[Math.floor(Math.random() * possibleTargets.length)];
      const damage = Math.floor(Math.random() * 40) + 20; // 20-60 damage
      
      const targetIndex = updatedArmies.findIndex(army => army.faction === target.faction);
      const newHealth = Math.max(0, updatedArmies[targetIndex].currentHealth - damage);
      updatedArmies[targetIndex].currentHealth = newHealth;

      newBattleLog.push(`${getFactionName(attackingArmy.faction)} attacks ${getFactionName(target.faction)} for ${damage} damage!`);

      // Check for elimination
      if (newHealth <= 0 && !updatedArmies[targetIndex].isEliminated) {
        updatedArmies[targetIndex].isEliminated = true;
        updatedArmies[targetIndex].eliminationRank = newEliminationOrder.length + 1;
        newEliminationOrder.push(target.faction);
        
        newBattleLog.push(`💀 ${getFactionName(target.faction)} has been eliminated!`);
        
        if (target.isPlayer) {
          setEliminationMessage(`Your army has been eliminated! You finished in position ${newEliminationOrder.length}`);
          setIsSpectating(true);
        }
      }
    });

    // Update battle state
    setBattleRoyaleState({
      ...battleRoyaleState,
      armies: updatedArmies,
      currentRound: battleRoyaleState.currentRound + 1,
      eliminationOrder: newEliminationOrder,
      lastStanding: activeArmies.filter(army => !updatedArmies.find(ua => ua.faction === army.faction)?.isEliminated).length === 1
        ? activeArmies.filter(army => !updatedArmies.find(ua => ua.faction === army.faction)?.isEliminated)[0]?.faction
        : undefined
    });

    setBattleLog(prev => [...prev.slice(-3), ...newBattleLog.slice(-3)]); // Keep last 6 messages

    // Continue battle if more than 1 army remains
    const remainingArmies = updatedArmies.filter(army => !army.isEliminated);
    if (remainingArmies.length > 1) {
      setTimeout(simulateBattleRound, 4000);
    }
  };

  const showKrishnaWisdom = () => {
    const randomQuote = krishnaQuotes[Math.floor(Math.random() * krishnaQuotes.length)];
    setCurrentQuote(randomQuote);
    setShowKrishnaDialog(true);
    
    // Show dialog again later
    setTimeout(() => {
      if (activeArmies.length > 1) {
        showKrishnaWisdom();
      }
    }, 20000);
  };

  const boostMorale = () => {
    if (!moraleBoosted && playerArmy && !playerArmy.isEliminated) {
      const boost = 30;
      const updatedArmies = battleRoyaleState.armies.map(army => 
        army.isPlayer 
          ? { ...army, currentHealth: Math.min(army.totalHealth, army.currentHealth + boost) }
          : army
      );
      
      setBattleRoyaleState({
        ...battleRoyaleState,
        armies: updatedArmies
      });
      
      setMoraleBoosted(true);
      setBattleLog(prev => [
        ...prev.slice(-2),
        `🌟 Krishna's blessing heals your army for ${boost} HP!`
      ]);
    }
  };

  const getFactionName = (faction: Faction) => {
    const nameMap = {
      pandavas: 'Pandavas',
      kauravas: 'Kauravas',
      yadavas: 'Yadavas',
      matsya: 'Matsya',
      kekaya: 'Kekaya',
      magadha: 'Magadha'
    };
    return nameMap[faction];
  };

  const getFactionColor = (faction: Faction) => {
    const colorMap = {
      pandavas: 'bg-blue-600',
      kauravas: 'bg-red-600',
      yadavas: 'bg-purple-600',
      matsya: 'bg-green-600',
      kekaya: 'bg-orange-600',
      magadha: 'bg-yellow-600'
    };
    return colorMap[faction];
  };

  const getHealthPercent = (army: Army) => {
    return army.totalHealth > 0 ? (army.currentHealth / army.totalHealth) * 100 : 0;
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Battlefield Background */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1607462983782-f495b0a267ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwd2FycmlvcnMlMjBzaWxob3VldHRlc3xlbnwxfHx8fDE3NTcxMDMzOTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Battle Royal arena"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-orange-900/60 via-red-900/40 to-amber-900/70" />
        
        {/* Animated particles */}
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-amber-600/10 animate-pulse" />
      </div>

      {/* Header with Round Info */}
      <div className="relative z-10 p-4 bg-black/40 backdrop-blur-sm">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-yellow-300 mb-2">
            BATTLE ROYAL - Round {battleRoyaleState.currentRound}
          </h1>
          <div className="flex justify-center items-center gap-4 text-yellow-200">
            <span>{activeArmies.length} Kingdoms Remaining</span>
            <span>•</span>
            <span>{battleRoyaleState.eliminationOrder.length} Eliminated</span>
          </div>
        </div>
      </div>

      {/* Army Health Bars Grid */}
      <div className="relative z-10 p-4">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {battleRoyaleState.armies.map((army) => (
            <Card 
              key={army.faction} 
              className={`${army.isEliminated ? 'opacity-50 grayscale' : ''} ${
                army.isPlayer ? 'ring-2 ring-yellow-400 ring-opacity-75' : ''
              } bg-black/60 backdrop-blur-sm border-gray-600`}
            >
              <CardContent className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getFactionColor(army.faction)}`} />
                    <span className="text-white text-sm font-bold">
                      {getFactionName(army.faction)}
                      {army.isPlayer && <Crown className="w-3 h-3 inline ml-1 text-yellow-400" />}
                    </span>
                  </div>
                  {army.isEliminated && <Skull className="w-4 h-4 text-red-400" />}
                </div>
                
                <div className="flex items-center gap-1 mb-1">
                  <Heart className="w-3 h-3 text-red-400" />
                  <span className="text-white text-xs">
                    {army.currentHealth}/{army.totalHealth}
                  </span>
                </div>
                
                <Progress 
                  value={getHealthPercent(army)} 
                  className="h-2 bg-black/40"
                />
                
                {army.eliminationRank && (
                  <div className="text-xs text-gray-400 mt-1">
                    Rank: {army.eliminationRank}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Main Battle Area */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4">
        <div className="max-w-4xl w-full">
          {/* Battle Log */}
          <div className="bg-black/70 backdrop-blur-md rounded-lg p-6 mb-6">
            <h3 className="text-xl font-bold text-yellow-300 mb-4 text-center">Battle Log</h3>
            <div className="space-y-2 text-white text-sm max-h-40 overflow-y-auto">
              {battleLog.length === 0 ? (
                <p className="text-center text-yellow-200 italic">The Battle Royal begins...</p>
              ) : (
                battleLog.map((log, index) => (
                  <p key={index} className="animate-fade-in">{log}</p>
                ))
              )}
            </div>
          </div>

          {/* Player Controls */}
          {!isSpectating && playerArmy && !playerArmy.isEliminated && (
            <div className="text-center mb-6">
              <Button
                onClick={boostMorale}
                disabled={moraleBoosted}
                className="bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 text-amber-900 shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {moraleBoosted ? 'Divine Blessing Used' : 'Call Upon Krishna ✨'}
              </Button>
            </div>
          )}

          {/* Spectator Mode Message */}
          {isSpectating && (
            <div className="bg-red-900/80 backdrop-blur-sm rounded-lg p-4 mb-6 text-center">
              <h3 className="text-xl font-bold text-red-200 mb-2">Spectator Mode</h3>
              <p className="text-red-100">{eliminationMessage}</p>
              <p className="text-red-200 text-sm mt-2">Watch the remaining kingdoms battle for supremacy!</p>
            </div>
          )}

          {/* Army Details for Player */}
          {playerArmy && !playerArmy.isEliminated && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <h3 className="text-lg font-bold text-white mb-2 col-span-full text-center">Your Army</h3>
              {playerArmy.characters.map((character) => (
                <Card key={character.id} className="bg-blue-900/80 border-blue-400/50 backdrop-blur-sm">
                  <CardContent className="p-3">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">
                        {character.name === 'Krishna' && '👑'}
                        {character.name === 'Arjuna' && '🏹'}
                        {character.name === 'Bhima' && '🔨'}
                        {character.name === 'Balarama' && '🔱'}
                        {character.name === 'Satyaki' && '⚡'}
                        {character.name === 'Virata' && '👨‍💼'}
                        {character.name === 'Uttara' && '🏹'}
                        {character.name === 'Kekaya Prince' && '⛰️'}
                        {character.name === 'Jarasandha' && '💪'}
                        {!['Krishna', 'Arjuna', 'Bhima', 'Balarama', 'Satyaki', 'Virata', 'Uttara', 'Kekaya Prince', 'Jarasandha'].includes(character.name) && '⚔️'}
                      </div>
                      <div>
                        <div className="text-white font-bold text-sm">{character.name}</div>
                        <div className="flex items-center gap-1 text-green-300 text-xs">
                          <Heart className="w-3 h-3" />
                          <span>{Math.max(0, Math.floor((character.health * getHealthPercent(playerArmy)) / 100))}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Krishna's Wisdom Dialog */}
      <Dialog open={showKrishnaDialog} onOpenChange={setShowKrishnaDialog}>
        <DialogContent className="bg-gradient-to-br from-blue-100 to-yellow-100 border-2 border-yellow-400 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-2xl text-blue-900">
              <span className="text-4xl">👑</span>
              Krishna's Guidance
            </DialogTitle>
            <DialogDescription className="text-blue-800">
              Receive divine wisdom during the Battle Royal
            </DialogDescription>
          </DialogHeader>
          <div className="p-6">
            <div className="bg-white/80 rounded-lg p-4 shadow-inner mb-4">
              <p className="text-lg text-blue-900 italic text-center leading-relaxed">
                "{currentQuote}"
              </p>
            </div>
            <div className="text-center">
              <Button
                onClick={() => setShowKrishnaDialog(false)}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white"
              >
                Continue Battle Royal
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Back Button */}
      <div className="absolute top-20 left-4 z-20">
        <Button
          onClick={() => onNavigate('armySelection')}
          variant="outline"
          className="bg-black/60 border-gray-400 text-white hover:bg-black/80"
        >
          ← Retreat
        </Button>
      </div>
    </div>
  );
}