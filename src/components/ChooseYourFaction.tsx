import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { GameScreen, Faction } from '../App';
import { Crown, Sword, Shield, Star } from 'lucide-react';

interface ChooseYourFactionProps {
  onNavigate: (screen: GameScreen) => void;
  selectedFaction: Faction;
  onSelectFaction: (faction: Faction) => void;
}

export function ChooseYourFaction({ onNavigate, selectedFaction, onSelectFaction }: ChooseYourFactionProps) {
  const factions = [
    {
      id: 'pandavas' as Faction,
      name: 'PANDAVAS',
      description: 'The righteous sons of Pandu',
      color: 'blue',
      champions: ['Arjuna 🏹', 'Bhima 🔨', 'Yudhishthira ⚔️'],
      speciality: 'Divine Blessings',
      stats: { attack: 90, defense: 85, speed: 88 }
    },
    {
      id: 'kauravas' as Faction,
      name: 'KAURAVAS',
      description: 'The mighty sons of Dhritarashtra',
      color: 'red',
      champions: ['Duryodhana ⚔️', 'Karna ☀️', 'Drona 🎯'],
      speciality: 'Military Might',
      stats: { attack: 88, defense: 90, speed: 82 }
    },
    {
      id: 'yadavas' as Faction,
      name: 'YADAVAS',
      description: 'Krishna\'s noble clan',
      color: 'purple',
      champions: ['Krishna 👑', 'Balarama 🔱', 'Satyaki ⚡'],
      speciality: 'Divine Strategy',
      stats: { attack: 85, defense: 88, speed: 92 }
    },
    {
      id: 'matsya' as Faction,
      name: 'MATSYA',
      description: 'King Virata\'s valiant warriors',
      color: 'green',
      champions: ['Virata 🛡️', 'Uttara 🏹', 'Sankha ⚔️'],
      speciality: 'Swift Strikes',
      stats: { attack: 82, defense: 80, speed: 95 }
    },
    {
      id: 'kekaya' as Faction,
      name: 'KEKAYA',
      description: 'The fierce mountain warriors',
      color: 'orange',
      champions: ['Kekaya Prince 🗡️', 'Mountain Guard 🛡️', 'Storm Rider ⚡'],
      speciality: 'Terrain Mastery',
      stats: { attack: 87, defense: 92, speed: 78 }
    },
    {
      id: 'magadha' as Faction,
      name: 'MAGADHA',
      description: 'The ancient empire\'s elite',
      color: 'yellow',
      champions: ['Jarasandha 💪', 'Kalayavana 🔥', 'Shishupala ⚔️'],
      speciality: 'Ancient Power',
      stats: { attack: 93, defense: 87, speed: 80 }
    }
  ];

  const getColorClasses = (color: string, isSelected: boolean) => {
    const baseClasses = 'cursor-pointer transition-all duration-500 transform hover:scale-105';
    
    switch (color) {
      case 'blue':
        return `${baseClasses} ${isSelected 
          ? 'bg-gradient-to-br from-blue-800 to-blue-900 shadow-2xl shadow-blue-500/50 border-2 border-yellow-400' 
          : 'bg-gradient-to-br from-blue-700/80 to-blue-800/80 hover:from-blue-700 hover:to-blue-800 border border-blue-400'}`;
      case 'red':
        return `${baseClasses} ${isSelected 
          ? 'bg-gradient-to-br from-red-800 to-red-900 shadow-2xl shadow-red-500/50 border-2 border-yellow-400' 
          : 'bg-gradient-to-br from-red-700/80 to-red-800/80 hover:from-red-700 hover:to-red-800 border border-red-400'}`;
      case 'purple':
        return `${baseClasses} ${isSelected 
          ? 'bg-gradient-to-br from-purple-800 to-purple-900 shadow-2xl shadow-purple-500/50 border-2 border-yellow-400' 
          : 'bg-gradient-to-br from-purple-700/80 to-purple-800/80 hover:from-purple-700 hover:to-purple-800 border border-purple-400'}`;
      case 'green':
        return `${baseClasses} ${isSelected 
          ? 'bg-gradient-to-br from-green-800 to-green-900 shadow-2xl shadow-green-500/50 border-2 border-yellow-400' 
          : 'bg-gradient-to-br from-green-700/80 to-green-800/80 hover:from-green-700 hover:to-green-800 border border-green-400'}`;
      case 'orange':
        return `${baseClasses} ${isSelected 
          ? 'bg-gradient-to-br from-orange-800 to-orange-900 shadow-2xl shadow-orange-500/50 border-2 border-yellow-400' 
          : 'bg-gradient-to-br from-orange-700/80 to-orange-800/80 hover:from-orange-700 hover:to-orange-800 border border-orange-400'}`;
      case 'yellow':
        return `${baseClasses} ${isSelected 
          ? 'bg-gradient-to-br from-yellow-700 to-yellow-800 shadow-2xl shadow-yellow-500/50 border-2 border-yellow-400' 
          : 'bg-gradient-to-br from-yellow-600/80 to-yellow-700/80 hover:from-yellow-600 hover:to-yellow-700 border border-yellow-400'}`;
      default:
        return baseClasses;
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-amber-900 via-orange-900 to-red-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-yellow-400/10 to-amber-600/5" />
      
      {/* Title Banner */}
      <div className="relative z-10 text-center py-8">
        <h1 
          className="text-5xl font-bold text-transparent bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 bg-clip-text mb-4 drop-shadow-2xl"
          style={{
            fontFamily: 'serif',
            textShadow: '0 0 30px rgba(255, 215, 0, 0.5)'
          }}
        >
          Choose Your Kingdom
        </h1>
        <p className="text-xl text-yellow-200 mb-2">Battle Royal of Six Great Powers</p>
        <div className="w-32 h-1 bg-gradient-to-r from-yellow-300 to-amber-500 mx-auto rounded-full shadow-lg" />
      </div>

      {/* Faction Grid */}
      <div className="relative z-10 p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {factions.map((faction) => (
            <div 
              key={faction.id}
              className={getColorClasses(faction.color, selectedFaction === faction.id)}
              onClick={() => onSelectFaction(faction.id)}
            >
              <Card className="bg-black/20 border-0 shadow-none h-full">
                <CardContent className="p-6 h-full flex flex-col">
                  {/* Header */}
                  <div className="text-center mb-4">
                    <h2 
                      className="text-2xl font-bold text-yellow-300 mb-2"
                      style={{ fontFamily: 'serif' }}
                    >
                      {faction.name}
                    </h2>
                    <p className="text-yellow-200 text-sm italic">{faction.description}</p>
                    <div className="w-12 h-1 bg-yellow-300 mx-auto rounded-full mt-2" />
                  </div>

                  {/* Champions */}
                  <div className="mb-4 flex-1">
                    <h3 className="text-yellow-300 text-sm font-bold mb-2 flex items-center gap-1">
                      <Crown className="w-4 h-4" />
                      Champions
                    </h3>
                    <div className="space-y-1">
                      {faction.champions.map((champion, index) => (
                        <div key={index} className="text-yellow-100 text-sm">
                          {champion}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Speciality */}
                  <div className="mb-4">
                    <h3 className="text-yellow-300 text-sm font-bold mb-1 flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      Speciality
                    </h3>
                    <p className="text-yellow-100 text-sm">{faction.speciality}</p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="text-center">
                      <Sword className="w-4 h-4 mx-auto mb-1 text-red-300" />
                      <div className="text-yellow-200">{faction.stats.attack}</div>
                      <div className="text-xs text-yellow-400">ATK</div>
                    </div>
                    <div className="text-center">
                      <Shield className="w-4 h-4 mx-auto mb-1 text-blue-300" />
                      <div className="text-yellow-200">{faction.stats.defense}</div>
                      <div className="text-xs text-yellow-400">DEF</div>
                    </div>
                    <div className="text-center">
                      <Star className="w-4 h-4 mx-auto mb-1 text-green-300" />
                      <div className="text-yellow-200">{faction.stats.speed}</div>
                      <div className="text-xs text-yellow-400">SPD</div>
                    </div>
                  </div>

                  {/* Selection Indicator */}
                  {selectedFaction === faction.id && (
                    <div className="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded-full text-xs font-bold animate-pulse">
                      SELECTED
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="relative z-10 flex justify-center items-center py-8 bg-gradient-to-t from-black/40 to-transparent">
        <div className="flex gap-4">
          <Button
            onClick={() => onNavigate('start')}
            variant="outline"
            className="bg-gray-800/80 border-gray-600 text-gray-300 hover:bg-gray-700 px-6 py-3"
          >
            ← Back
          </Button>
          
          <Button
            onClick={() => onNavigate('armySelection')}
            className="bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 text-amber-900 px-8 py-3 text-lg shadow-2xl transform hover:scale-105 transition-all duration-300"
            style={{ fontFamily: 'serif' }}
          >
            <span className="mr-2">⚔️</span>
            Build Army
          </Button>
        </div>
      </div>
    </div>
  );
}