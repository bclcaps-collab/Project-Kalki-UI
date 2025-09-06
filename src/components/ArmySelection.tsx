import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';
import { GameScreen, Faction, Character, Army } from '../App';
import { Star, Shield, Zap, Heart, Crown } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ArmySelectionProps {
  onNavigate: (screen: GameScreen) => void;
  selectedFaction: Faction;
  onInitializeBattleRoyale: (playerArmy: Army, allArmies: Army[]) => void;
}

export function ArmySelection({ onNavigate, selectedFaction, onInitializeBattleRoyale }: ArmySelectionProps) {
  const [selectedWarriors, setSelectedWarriors] = useState<Character[]>([]);

  const allWarriors: Character[] = [
    // Pandavas
    {
      id: 'krishna',
      name: 'Krishna',
      attack: 100,
      health: 100,
      defense: 95,
      speed: 90,
      specialAbility: 'Divine Guidance',
      faction: 'pandavas'
    },
    {
      id: 'arjuna',
      name: 'Arjuna',
      attack: 95,
      health: 90,
      defense: 85,
      speed: 88,
      specialAbility: 'Celestial Arrows',
      faction: 'pandavas'
    },
    {
      id: 'bhima',
      name: 'Bhima',
      attack: 90,
      health: 95,
      defense: 80,
      speed: 70,
      specialAbility: 'Thunder Strike',
      faction: 'pandavas'
    },
    {
      id: 'yudhishthira',
      name: 'Yudhishthira',
      attack: 75,
      health: 85,
      defense: 90,
      speed: 65,
      specialAbility: 'Dharma Shield',
      faction: 'pandavas'
    },
    // Kauravas
    {
      id: 'karna',
      name: 'Karna',
      attack: 92,
      health: 87,
      defense: 82,
      speed: 85,
      specialAbility: 'Solar Spear',
      faction: 'kauravas'
    },
    {
      id: 'duryodhana',
      name: 'Duryodhana',
      attack: 85,
      health: 88,
      defense: 78,
      speed: 75,
      specialAbility: 'Rage Fury',
      faction: 'kauravas'
    },
    {
      id: 'drona',
      name: 'Drona',
      attack: 88,
      health: 80,
      defense: 90,
      speed: 82,
      specialAbility: 'Master Tactics',
      faction: 'kauravas'
    },
    {
      id: 'ashwatthama',
      name: 'Ashwatthama',
      attack: 89,
      health: 82,
      defense: 85,
      speed: 78,
      specialAbility: 'Immortal Rage',
      faction: 'kauravas'
    },
    // Yadavas
    {
      id: 'balarama',
      name: 'Balarama',
      attack: 87,
      health: 92,
      defense: 88,
      speed: 75,
      specialAbility: 'Plough Strike',
      faction: 'yadavas'
    },
    {
      id: 'satyaki',
      name: 'Satyaki',
      attack: 83,
      health: 78,
      defense: 80,
      speed: 92,
      specialAbility: 'Lightning Speed',
      faction: 'yadavas'
    },
    {
      id: 'kritavarma',
      name: 'Kritavarma',
      attack: 80,
      health: 85,
      defense: 87,
      speed: 83,
      specialAbility: 'Shield Wall',
      faction: 'yadavas'
    },
    // Matsya
    {
      id: 'virata',
      name: 'Virata',
      attack: 78,
      health: 88,
      defense: 85,
      speed: 80,
      specialAbility: 'Royal Command',
      faction: 'matsya'
    },
    {
      id: 'uttara',
      name: 'Uttara',
      attack: 82,
      health: 75,
      defense: 70,
      speed: 95,
      specialAbility: 'Swift Arrow',
      faction: 'matsya'
    },
    {
      id: 'sankha',
      name: 'Sankha',
      attack: 85,
      health: 80,
      defense: 78,
      speed: 88,
      specialAbility: 'War Cry',
      faction: 'matsya'
    },
    // Kekaya
    {
      id: 'kekaya_prince',
      name: 'Kekaya Prince',
      attack: 87,
      health: 84,
      defense: 92,
      speed: 76,
      specialAbility: 'Mountain Fury',
      faction: 'kekaya'
    },
    {
      id: 'mountain_guard',
      name: 'Mountain Guard',
      attack: 79,
      health: 90,
      defense: 95,
      speed: 70,
      specialAbility: 'Stone Shield',
      faction: 'kekaya'
    },
    {
      id: 'storm_rider',
      name: 'Storm Rider',
      attack: 91,
      health: 75,
      defense: 80,
      speed: 85,
      specialAbility: 'Thunder Charge',
      faction: 'kekaya'
    },
    // Magadha
    {
      id: 'jarasandha',
      name: 'Jarasandha',
      attack: 93,
      health: 95,
      defense: 87,
      speed: 72,
      specialAbility: 'Unbreakable Body',
      faction: 'magadha'
    },
    {
      id: 'kalayavana',
      name: 'Kalayavana',
      attack: 90,
      health: 83,
      defense: 82,
      speed: 88,
      specialAbility: 'Fire Magic',
      faction: 'magadha'
    },
    {
      id: 'shishupala',
      name: 'Shishupala',
      attack: 86,
      health: 81,
      defense: 79,
      speed: 84,
      specialAbility: 'Cursed Strength',
      faction: 'magadha'
    }
  ];

  const availableWarriors = allWarriors.filter(w => w.faction === selectedFaction);

  const toggleWarrior = (warrior: Character) => {
    if (selectedWarriors.some(w => w.id === warrior.id)) {
      setSelectedWarriors(selectedWarriors.filter(w => w.id !== warrior.id));
    } else if (selectedWarriors.length < 3) {
      setSelectedWarriors([...selectedWarriors, warrior]);
    }
  };

  const generateAIArmy = (faction: Faction): Army => {
    const factionWarriors = allWarriors.filter(w => w.faction === faction);
    const selectedAIWarriors = factionWarriors.slice(0, 3); // Take first 3 for consistency
    
    return {
      characters: selectedAIWarriors,
      totalHealth: selectedAIWarriors.reduce((sum, w) => sum + w.health, 0),
      currentHealth: selectedAIWarriors.reduce((sum, w) => sum + w.health, 0),
      faction,
      isEliminated: false,
      isPlayer: false
    };
  };

  const deployArmy = () => {
    const playerArmy: Army = {
      characters: selectedWarriors,
      totalHealth: selectedWarriors.reduce((sum, w) => sum + w.health, 0),
      currentHealth: selectedWarriors.reduce((sum, w) => sum + w.health, 0),
      faction: selectedFaction,
      isEliminated: false,
      isPlayer: true
    };
    
    // Generate AI armies for all other factions
    const allFactions: Faction[] = ['pandavas', 'kauravas', 'yadavas', 'matsya', 'kekaya', 'magadha'];
    const aiArmies = allFactions
      .filter(f => f !== selectedFaction)
      .map(faction => generateAIArmy(faction));
    
    const allArmies = [playerArmy, ...aiArmies];
    
    onInitializeBattleRoyale(playerArmy, allArmies);
    onNavigate('battleRoyale');
  };

  const getWarriorIcon = (name: string) => {
    const iconMap: { [key: string]: string } = {
      'Krishna': '👑',
      'Arjuna': '🏹',
      'Bhima': '🔨',
      'Yudhishthira': '⚖️',
      'Karna': '☀️',
      'Duryodhana': '⚔️',
      'Drona': '🎯',
      'Ashwatthama': '🔥',
      'Balarama': '🔱',
      'Satyaki': '⚡',
      'Kritavarma': '🛡️',
      'Virata': '👨‍💼',
      'Uttara': '🏹',
      'Sankha': '📯',
      'Kekaya Prince': '⛰️',
      'Mountain Guard': '🗻',
      'Storm Rider': '🌩️',
      'Jarasandha': '💪',
      'Kalayavana': '🔥',
      'Shishupala': '😈'
    };
    return iconMap[name] || '⚔️';
  };

  const getFactionColor = (faction: Faction) => {
    const colorMap = {
      pandavas: 'blue',
      kauravas: 'red',
      yadavas: 'purple',
      matsya: 'green',
      kekaya: 'orange',
      magadha: 'yellow'
    };
    return colorMap[faction];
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

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Background with parchment texture */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1596993868744-bb3cfab80b0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwcGFyY2htZW50JTIwdGV4dHVyZXxlbnwxfHx8fDE3NTcxMDMzOTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Ancient parchment background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-amber-100/90 via-orange-50/95 to-amber-200/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 
            className="text-5xl font-bold text-amber-900 mb-4 drop-shadow-lg"
            style={{ fontFamily: 'serif' }}
          >
            Build Your Army
          </h1>
          <div className="flex items-center justify-center gap-4 text-amber-700">
            <div className="w-24 h-1 bg-amber-600 rounded-full" />
            <Crown className="w-8 h-8" />
            <div className="w-24 h-1 bg-amber-600 rounded-full" />
          </div>
          <p className="text-lg text-amber-800 mt-4">
            Choose 3 warriors for the {getFactionName(selectedFaction)} in the Battle Royal
          </p>
          <p className="text-sm text-amber-700 mt-2">
            You will face 5 other kingdoms in simultaneous combat!
          </p>
        </div>

        {/* Available Warriors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {availableWarriors.map((warrior) => {
            const isSelected = selectedWarriors.some(w => w.id === warrior.id);
            const canSelect = selectedWarriors.length < 3 || isSelected;
            
            return (
              <Card
                key={warrior.id}
                className={`cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                  isSelected
                    ? `bg-gradient-to-br from-${getFactionColor(selectedFaction)}-200 to-${getFactionColor(selectedFaction)}-300 border-${getFactionColor(selectedFaction)}-500 shadow-2xl`
                    : canSelect
                    ? 'bg-gradient-to-br from-amber-50 to-amber-100 border-amber-300 hover:shadow-xl'
                    : 'bg-gray-200 border-gray-300 opacity-50 cursor-not-allowed'
                }`}
                onClick={() => canSelect && toggleWarrior(warrior)}
              >
                <CardHeader className="text-center pb-2">
                  <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-gradient-to-r from-amber-300 to-yellow-400 flex items-center justify-center text-2xl shadow-lg">
                    {getWarriorIcon(warrior.name)}
                  </div>
                  <h3 className="font-bold text-xl text-amber-900">{warrior.name}</h3>
                  {isSelected && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                      ✓
                    </div>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-red-600">
                        <Star className="w-4 h-4" />
                        <span className="text-sm">Attack</span>
                      </div>
                      <span className="font-bold">{warrior.attack}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-green-600">
                        <Heart className="w-4 h-4" />
                        <span className="text-sm">Health</span>
                      </div>
                      <span className="font-bold">{warrior.health}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-blue-600">
                        <Shield className="w-4 h-4" />
                        <span className="text-sm">Defense</span>
                      </div>
                      <span className="font-bold">{warrior.defense}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-purple-600">
                        <Zap className="w-4 h-4" />
                        <span className="text-sm">Speed</span>
                      </div>
                      <span className="font-bold">{warrior.speed}</span>
                    </div>
                    <div className="border-t pt-2 mt-3">
                      <p className="text-xs text-amber-700 font-medium">
                        🔮 {warrior.specialAbility}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Selected Army Display */}
        <div className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 rounded-lg p-6 mb-8 shadow-inner">
          <h3 className="text-2xl font-bold text-amber-900 text-center mb-4">
            Your Battle Royal Army ({selectedWarriors.length}/3)
          </h3>
          <div className="flex justify-center gap-4 min-h-[80px] items-center">
            {selectedWarriors.length === 0 ? (
              <div className="text-amber-600 italic">Select 3 warriors to enter the Battle Royal...</div>
            ) : (
              selectedWarriors.map((warrior) => (
                <div
                  key={warrior.id}
                  className="bg-white rounded-lg p-3 shadow-md text-center min-w-[120px]"
                >
                  <div className="text-2xl mb-1">
                    {getWarriorIcon(warrior.name)}
                  </div>
                  <div className="font-bold text-sm text-amber-900">{warrior.name}</div>
                  <div className="text-xs text-amber-600">HP: {warrior.health}</div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center items-center gap-4">
          <Button
            onClick={() => onNavigate('chooseFaction')}
            variant="outline"
            className="bg-gray-100 border-gray-400 text-gray-700 hover:bg-gray-200 px-6 py-3"
          >
            ← Change Faction
          </Button>
          
          <Button
            onClick={deployArmy}
            disabled={selectedWarriors.length !== 3}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-3 text-lg shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ fontFamily: 'serif' }}
          >
            <span className="mr-2">⚔️</span>
            Enter Battle Royal
          </Button>
        </div>
      </div>
    </div>
  );
}