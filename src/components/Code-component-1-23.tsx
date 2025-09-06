import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { GameScreen, Side } from '../App';
import { Star, Heart, Zap } from 'lucide-react';

interface ChooseYourSideProps {
  onNavigate: (screen: GameScreen) => void;
  selectedSide: Side;
  onSelectSide: (side: Side) => void;
}

export function ChooseYourSide({ onNavigate, selectedSide, onSelectSide }: ChooseYourSideProps) {
  const pandavasChampions = [
    { name: 'Arjuna', weapon: '🏹', attack: 95, health: 90, special: 'Divine Arrows' },
    { name: 'Bhima', weapon: '🔨', attack: 90, health: 95, special: 'Thunder Strike' },
    { name: 'Yudhishthira', weapon: '⚔️', attack: 75, health: 85, special: 'Dharma Shield' }
  ];

  const kauravasChampions = [
    { name: 'Duryodhana', weapon: '🔨', attack: 85, health: 88, special: 'Rage Fury' },
    { name: 'Karna', weapon: '🏹', attack: 92, health: 87, special: 'Solar Spear' },
    { name: 'Drona', weapon: '⚔️', attack: 88, health: 80, special: 'Master Tactics' }
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-amber-900 via-orange-900 to-red-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23FFD700" fill-opacity="0.3"%3E%3Cpath d="m0 40 40-40h-40z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
      
      {/* Title Banner */}
      <div className="relative z-10 text-center py-12">
        <h1 
          className="text-6xl font-bold text-transparent bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 bg-clip-text mb-4 drop-shadow-2xl"
          style={{
            fontFamily: 'serif',
            textShadow: '0 0 30px rgba(255, 215, 0, 0.5)'
          }}
        >
          Choose Your Side
        </h1>
        <div className="w-32 h-1 bg-gradient-to-r from-yellow-300 to-amber-500 mx-auto rounded-full shadow-lg" />
      </div>

      {/* Split Screen Selection */}
      <div className="relative z-10 flex min-h-[600px]">
        {/* Pandavas Side */}
        <div 
          className={`flex-1 p-8 cursor-pointer transition-all duration-500 transform hover:scale-105 ${
            selectedSide === 'pandavas' 
              ? 'bg-gradient-to-br from-blue-800 to-blue-900 shadow-2xl shadow-blue-500/50' 
              : 'bg-gradient-to-br from-blue-700/80 to-blue-800/80 hover:from-blue-700 hover:to-blue-800'
          }`}
          onClick={() => onSelectSide('pandavas')}
        >
          <div className="text-center mb-8">
            <h2 
              className="text-4xl font-bold text-yellow-300 mb-2"
              style={{ fontFamily: 'serif' }}
            >
              PANDAVAS
            </h2>
            <div className="w-16 h-1 bg-yellow-300 mx-auto rounded-full" />
          </div>

          <div className="space-y-4">
            {pandavasChampions.map((champion, index) => (
              <Card key={index} className="bg-blue-900/50 border-2 border-yellow-400/50 shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{champion.weapon}</span>
                      <h3 className="font-bold text-yellow-200">{champion.name}</h3>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="flex items-center gap-1 text-yellow-300">
                      <Star className="w-4 h-4" />
                      <span>{champion.attack}</span>
                    </div>
                    <div className="flex items-center gap-1 text-red-300">
                      <Heart className="w-4 h-4" />
                      <span>{champion.health}</span>
                    </div>
                    <div className="flex items-center gap-1 text-blue-300">
                      <Zap className="w-4 h-4" />
                      <span className="text-xs">{champion.special}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Side Selection Indicator */}
          {selectedSide === 'pandavas' && (
            <div className="absolute top-4 right-4 bg-yellow-400 text-blue-900 px-3 py-1 rounded-full text-sm font-bold animate-pulse">
              SELECTED
            </div>
          )}
        </div>

        {/* Center Divider */}
        <div className="w-2 bg-gradient-to-b from-yellow-300 via-amber-400 to-yellow-500 shadow-lg relative">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
            <span className="text-amber-900 text-lg">⚔️</span>
          </div>
        </div>

        {/* Kauravas Side */}
        <div 
          className={`flex-1 p-8 cursor-pointer transition-all duration-500 transform hover:scale-105 ${
            selectedSide === 'kauravas' 
              ? 'bg-gradient-to-br from-red-800 to-red-900 shadow-2xl shadow-red-500/50' 
              : 'bg-gradient-to-br from-red-700/80 to-red-800/80 hover:from-red-700 hover:to-red-800'
          }`}
          onClick={() => onSelectSide('kauravas')}
        >
          <div className="text-center mb-8">
            <h2 
              className="text-4xl font-bold text-yellow-300 mb-2"
              style={{ fontFamily: 'serif' }}
            >
              KAURAVAS
            </h2>
            <div className="w-16 h-1 bg-yellow-300 mx-auto rounded-full" />
          </div>

          <div className="space-y-4">
            {kauravasChampions.map((champion, index) => (
              <Card key={index} className="bg-red-900/50 border-2 border-black/50 shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{champion.weapon}</span>
                      <h3 className="font-bold text-yellow-200">{champion.name}</h3>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="flex items-center gap-1 text-yellow-300">
                      <Star className="w-4 h-4" />
                      <span>{champion.attack}</span>
                    </div>
                    <div className="flex items-center gap-1 text-red-300">
                      <Heart className="w-4 h-4" />
                      <span>{champion.health}</span>
                    </div>
                    <div className="flex items-center gap-1 text-red-300">
                      <Zap className="w-4 h-4" />
                      <span className="text-xs">{champion.special}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Side Selection Indicator */}
          {selectedSide === 'kauravas' && (
            <div className="absolute top-4 left-4 bg-yellow-400 text-red-900 px-3 py-1 rounded-full text-sm font-bold animate-pulse">
              SELECTED
            </div>
          )}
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
            <span className="mr-2">✨</span>
            Confirm Army
          </Button>
        </div>
      </div>
    </div>
  );
}