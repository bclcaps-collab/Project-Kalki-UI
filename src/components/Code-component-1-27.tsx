import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';
import { GameScreen, Side, Character, Army } from '../App';
import { Star, Shield, Zap, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ArmySelectionProps {
  onNavigate: (screen: GameScreen) => void;
  selectedSide: Side;
  onSetArmies: (player: Army, enemy: Army) => void;
}

export function ArmySelection({ onNavigate, selectedSide, onSetArmies }: ArmySelectionProps) {
  const [selectedWarriors, setSelectedWarriors] = useState<Character[]>([]);

  const allWarriors: Character[] = [
    {
      id: 'krishna',
      name: 'Krishna',
      attack: 100,
      health: 100,
      defense: 95,
      speed: 90,
      specialAbility: 'Divine Guidance',
      side: 'pandavas'
    },
    {
      id: 'arjuna',
      name: 'Arjuna',
      attack: 95,
      health: 90,
      defense: 85,
      speed: 88,
      specialAbility: 'Celestial Arrows',
      side: 'pandavas'
    },
    {
      id: 'bhima',
      name: 'Bhima',
      attack: 90,
      health: 95,
      defense: 80,
      speed: 70,
      specialAbility: 'Thunder Strike',
      side: 'pandavas'
    },
    {
      id: 'karna',
      name: 'Karna',
      attack: 92,
      health: 87,
      defense: 82,
      speed: 85,
      specialAbility: 'Solar Spear',
      side: 'kauravas'
    },
    {
      id: 'duryodhana',
      name: 'Duryodhana',
      attack: 85,
      health: 88,
      defense: 78,
      speed: 75,
      specialAbility: 'Rage Fury',
      side: 'kauravas'
    },
    {
      id: 'drona',
      name: 'Drona',
      attack: 88,
      health: 80,
      defense: 90,
      speed: 82,
      specialAbility: 'Master Tactics',
      side: 'kauravas'
    }
  ];

  const availableWarriors = allWarriors.filter(w => w.side === selectedSide);
  const enemyWarriors = allWarriors.filter(w => w.side !== selectedSide);

  const toggleWarrior = (warrior: Character) => {
    if (selectedWarriors.some(w => w.id === warrior.id)) {
      setSelectedWarriors(selectedWarriors.filter(w => w.id !== warrior.id));
    } else if (selectedWarriors.length < 3) {
      setSelectedWarriors([...selectedWarriors, warrior]);
    }
  };

  const deployArmy = () => {
    const playerArmy: Army = {
      characters: selectedWarriors,
      totalHealth: selectedWarriors.reduce((sum, w) => sum + w.health, 0)
    };
    
    // Select random enemy army of same size
    const enemyArmy: Army = {
      characters: enemyWarriors.slice(0, selectedWarriors.length),
      totalHealth: enemyWarriors.slice(0, selectedWarriors.length).reduce((sum, w) => sum + w.health, 0)
    };
    
    onSetArmies(playerArmy, enemyArmy);
    onNavigate('battlefield');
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
            Select Your Warriors
          </h1>
          <div className="flex items-center justify-center gap-4 text-amber-700">
            <div className="w-24 h-1 bg-amber-600 rounded-full" />
            <span className="text-2xl">⚔️</span>
            <div className="w-24 h-1 bg-amber-600 rounded-full" />
          </div>
          <p className="text-lg text-amber-800 mt-4">
            Choose up to 3 warriors for the {selectedSide === 'pandavas' ? 'Pandava' : 'Kaurava'} army
          </p>
        </div>

        {/* Available Warriors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {availableWarriors.map((warrior) => {
            const isSelected = selectedWarriors.some(w => w.id === warrior.id);
            const canSelect = selectedWarriors.length < 3 || isSelected;
            
            return (
              <Card
                key={warrior.id}
                className={`cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                  isSelected
                    ? `bg-gradient-to-br ${selectedSide === 'pandavas' ? 'from-blue-200 to-blue-300 border-blue-500' : 'from-red-200 to-red-300 border-red-500'} shadow-2xl`
                    : canSelect
                    ? 'bg-gradient-to-br from-amber-50 to-amber-100 border-amber-300 hover:shadow-xl'
                    : 'bg-gray-200 border-gray-300 opacity-50 cursor-not-allowed'
                }`}
                onClick={() => canSelect && toggleWarrior(warrior)}
              >
                <CardHeader className="text-center pb-2">
                  <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-gradient-to-r from-amber-300 to-yellow-400 flex items-center justify-center text-2xl shadow-lg">
                    {warrior.name === 'Krishna' && '👑'}
                    {warrior.name === 'Arjuna' && '🏹'}
                    {warrior.name === 'Bhima' && '🔨'}
                    {warrior.name === 'Karna' && '☀️'}
                    {warrior.name === 'Duryodhana' && '⚔️'}
                    {warrior.name === 'Drona' && '🎯'}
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
            Your Army ({selectedWarriors.length}/3)
          </h3>
          <div className="flex justify-center gap-4 min-h-[80px] items-center">
            {selectedWarriors.length === 0 ? (
              <div className="text-amber-600 italic">Select warriors to build your army...</div>
            ) : (
              selectedWarriors.map((warrior) => (
                <div
                  key={warrior.id}
                  className="bg-white rounded-lg p-3 shadow-md text-center min-w-[120px]"
                >
                  <div className="text-2xl mb-1">
                    {warrior.name === 'Krishna' && '👑'}
                    {warrior.name === 'Arjuna' && '🏹'}
                    {warrior.name === 'Bhima' && '🔨'}
                    {warrior.name === 'Karna' && '☀️'}
                    {warrior.name === 'Duryodhana' && '⚔️'}
                    {warrior.name === 'Drona' && '🎯'}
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
            onClick={() => onNavigate('chooseSide')}
            variant="outline"
            className="bg-gray-100 border-gray-400 text-gray-700 hover:bg-gray-200 px-6 py-3"
          >
            ← Change Side
          </Button>
          
          <Button
            onClick={deployArmy}
            disabled={selectedWarriors.length === 0}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-3 text-lg shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ fontFamily: 'serif' }}
          >
            <span className="mr-2">⚔️</span>
            Deploy Army
          </Button>
        </div>
      </div>
    </div>
  );
}