import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Progress } from './ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { GameScreen, Side, Army } from '../App';
import { Heart, Shield, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BattlefieldGameplayProps {
  onNavigate: (screen: GameScreen) => void;
  playerArmy: Army;
  enemyArmy: Army;
  selectedSide: Side;
}

const krishnaQuotes = [
  "Do your duty without attachment to results, O Arjuna.",
  "The wise grieve neither for the living nor the dead.",
  "You have the right to perform your actions, but not to the fruits of action.",
  "The soul is neither born, nor does it die.",
  "Set your heart upon your work, but never its reward.",
  "A person can rise through his own efforts; he can also degrade himself."
];

export function BattlefieldGameplay({ onNavigate, playerArmy, enemyArmy, selectedSide }: BattlefieldGameplayProps) {
  const [playerHealth, setPlayerHealth] = useState(playerArmy.totalHealth);
  const [enemyHealth, setEnemyHealth] = useState(enemyArmy.totalHealth);
  const [showKrishnaDialog, setShowKrishnaDialog] = useState(false);
  const [currentQuote, setCurrentQuote] = useState('');
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [moraleBoosted, setMoraleBoosted] = useState(false);

  useEffect(() => {
    // Start battle simulation
    const timer = setTimeout(() => {
      simulateBattleRound();
    }, 2000);

    // Show Krishna dialog periodically
    const krishnaTimer = setTimeout(() => {
      showKrishnaWisdom();
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearTimeout(krishnaTimer);
    };
  }, []);

  const simulateBattleRound = () => {
    if (playerHealth <= 0 || enemyHealth <= 0) return;

    const playerDamage = Math.floor(Math.random() * 30) + 10;
    const enemyDamage = Math.floor(Math.random() * 25) + 8;

    const newEnemyHealth = Math.max(0, enemyHealth - playerDamage);
    const newPlayerHealth = Math.max(0, playerHealth - enemyDamage);

    setEnemyHealth(newEnemyHealth);
    setPlayerHealth(newPlayerHealth);

    setBattleLog(prev => [
      ...prev.slice(-2), // Keep only last 2 messages
      `Your army deals ${playerDamage} damage!`,
      `Enemy army deals ${enemyDamage} damage!`
    ]);

    // Check for victory/defeat
    if (newEnemyHealth <= 0) {
      setTimeout(() => onNavigate('victory'), 2000);
    } else if (newPlayerHealth <= 0) {
      setTimeout(() => {
        // Restart the battle or go back to army selection
        onNavigate('armySelection');
      }, 2000);
    } else {
      // Continue battle
      setTimeout(simulateBattleRound, 3000);
    }
  };

  const showKrishnaWisdom = () => {
    const randomQuote = krishnaQuotes[Math.floor(Math.random() * krishnaQuotes.length)];
    setCurrentQuote(randomQuote);
    setShowKrishnaDialog(true);
    
    // Show dialog again later
    setTimeout(() => {
      if (playerHealth > 0 && enemyHealth > 0) {
        showKrishnaWisdom();
      }
    }, 15000);
  };

  const boostMorale = () => {
    if (!moraleBoosted) {
      const boost = 20;
      setPlayerHealth(prev => Math.min(playerArmy.totalHealth, prev + boost));
      setMoraleBoosted(true);
      setBattleLog(prev => [
        ...prev.slice(-2),
        `Krishna's blessing heals your army for ${boost} HP!`
      ]);
    }
  };

  const playerHealthPercent = (playerHealth / playerArmy.totalHealth) * 100;
  const enemyHealthPercent = (enemyHealth / enemyArmy.totalHealth) * 100;

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Battlefield Background */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1607462983782-f495b0a267ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwd2FycmlvcnMlMjBzaWxob3VldHRlc3xlbnwxfHx8fDE3NTcxMDMzOTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Kurukshetra battlefield"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-orange-900/60 via-red-900/40 to-amber-900/70" />
        
        {/* Animated dust and particles */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23FFD700" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="1"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] animate-pulse" />
      </div>

      {/* Health Bars Header */}
      <div className="relative z-10 p-6">
        <div className="flex justify-between items-center mb-4">
          {/* Player Army Health */}
          <div className="flex-1 mr-8">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-4 h-4 rounded-full bg-blue-500" />
              <span className="font-bold text-white">
                {selectedSide === 'pandavas' ? 'Pandavas' : 'Kauravas'}
              </span>
              <Heart className="w-4 h-4 text-red-400" />
              <span className="text-white">{playerHealth}/{playerArmy.totalHealth}</span>
            </div>
            <Progress 
              value={playerHealthPercent} 
              className="h-3 bg-black/40"
            />
          </div>

          {/* VS Indicator */}
          <div className="mx-4 text-center">
            <div className="text-3xl animate-pulse">⚔️</div>
            <div className="text-yellow-300 text-sm font-bold">VS</div>
          </div>

          {/* Enemy Army Health */}
          <div className="flex-1 ml-8">
            <div className="flex items-center gap-2 mb-2 justify-end">
              <span className="text-white">{enemyHealth}/{enemyArmy.totalHealth}</span>
              <Heart className="w-4 h-4 text-red-400" />
              <span className="font-bold text-white">
                {selectedSide === 'pandavas' ? 'Kauravas' : 'Pandavas'}
              </span>
              <div className="w-4 h-4 rounded-full bg-red-500" />
            </div>
            <Progress 
              value={enemyHealthPercent} 
              className="h-3 bg-black/40"
            />
          </div>
        </div>
      </div>

      {/* Battle Scene */}
      <div className="relative z-10 flex-1 flex items-center justify-between px-8 py-8">
        {/* Player Army */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-bold text-white mb-2">Your Army</h3>
          {playerArmy.characters.map((character, index) => (
            <Card key={character.id} className="bg-blue-900/80 border-blue-400/50 backdrop-blur-sm">
              <CardContent className="p-3">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">
                    {character.name === 'Krishna' && '👑'}
                    {character.name === 'Arjuna' && '🏹'}
                    {character.name === 'Bhima' && '🔨'}
                    {character.name === 'Karna' && '☀️'}
                    {character.name === 'Duryodhana' && '⚔️'}
                    {character.name === 'Drona' && '🎯'}
                  </div>
                  <div>
                    <div className="text-white font-bold">{character.name}</div>
                    <div className="flex items-center gap-1 text-green-300 text-sm">
                      <Heart className="w-3 h-3" />
                      <span>{Math.max(0, Math.floor((character.health * playerHealthPercent) / 100))}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Battle Log */}
        <div className="flex-1 max-w-md mx-8">
          <div className="bg-black/60 backdrop-blur-md rounded-lg p-6 min-h-[200px]">
            <h3 className="text-xl font-bold text-yellow-300 mb-4 text-center">Battle Log</h3>
            <div className="space-y-2 text-white text-sm">
              {battleLog.length === 0 ? (
                <p className="text-center text-yellow-200 italic">The battle begins...</p>
              ) : (
                battleLog.map((log, index) => (
                  <p key={index} className="animate-fade-in">{log}</p>
                ))
              )}
            </div>
          </div>

          {/* Morale Boost Button */}
          <div className="mt-4 text-center">
            <Button
              onClick={boostMorale}
              disabled={moraleBoosted}
              className="bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 text-amber-900 shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              {moraleBoosted ? 'Blessing Used' : 'Boost Morale ✨'}
            </Button>
          </div>
        </div>

        {/* Enemy Army */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-bold text-white mb-2 text-right">Enemy Army</h3>
          {enemyArmy.characters.map((character, index) => (
            <Card key={character.id} className="bg-red-900/80 border-red-400/50 backdrop-blur-sm">
              <CardContent className="p-3">
                <div className="flex items-center gap-3 justify-end">
                  <div className="text-right">
                    <div className="text-white font-bold">{character.name}</div>
                    <div className="flex items-center gap-1 text-red-300 text-sm justify-end">
                      <span>{Math.max(0, Math.floor((character.health * enemyHealthPercent) / 100))}</span>
                      <Heart className="w-3 h-3" />
                    </div>
                  </div>
                  <div className="text-2xl">
                    {character.name === 'Krishna' && '👑'}
                    {character.name === 'Arjuna' && '🏹'}
                    {character.name === 'Bhima' && '🔨'}
                    {character.name === 'Karna' && '☀️'}
                    {character.name === 'Duryodhana' && '⚔️'}
                    {character.name === 'Drona' && '🎯'}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Krishna's Wisdom Dialog */}
      <Dialog open={showKrishnaDialog} onOpenChange={setShowKrishnaDialog}>
        <DialogContent className="bg-gradient-to-br from-blue-100 to-yellow-100 border-2 border-yellow-400 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-2xl text-blue-900">
              <span className="text-4xl">👑</span>
              Krishna's Wisdom
            </DialogTitle>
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
                Continue Battle
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Back Button */}
      <div className="absolute top-4 left-4 z-20">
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