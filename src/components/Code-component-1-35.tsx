import React, { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { GameScreen } from '../App';
import { Crown, Sparkles, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface VictoryScreenProps {
  onNavigate: (screen: GameScreen) => void;
}

const victoryLessons = [
  "True leadership means courage with compassion.",
  "Victory is not just defeating the enemy, but upholding dharma.",
  "A warrior's greatest strength lies in righteousness.",
  "Wisdom and action must go hand in hand.",
  "The highest victory is conquering oneself."
];

export function VictoryScreen({ onNavigate }: VictoryScreenProps) {
  const [showFireworks, setShowFireworks] = useState(true);
  const [currentLesson] = useState(victoryLessons[Math.floor(Math.random() * victoryLessons.length)]);

  useEffect(() => {
    // Stop fireworks after 5 seconds
    const timer = setTimeout(() => {
      setShowFireworks(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Victory Background */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1650669486257-0a7d88b1449f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBzdW5yaXNlJTIwdmljdG9yeXxlbnwxfHx8fDE3NTcxMDMzOTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Golden sunrise victory"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-200/60 via-orange-200/40 to-amber-300/60" />
      </div>

      {/* Animated Fireworks/Confetti */}
      {showFireworks && (
        <div className="absolute inset-0 z-10 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: '2s'
              }}
            >
              <div className="w-2 h-2 bg-yellow-400 rounded-full shadow-lg" />
            </div>
          ))}
          
          {/* Floating flower petals */}
          {[...Array(15)].map((_, i) => (
            <div
              key={`petal-${i}`}
              className="absolute text-2xl animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 50}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: '3s'
              }}
            >
              🌸
            </div>
          ))}
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen p-8">
        {/* Victory Title */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Crown className="w-16 h-16 text-yellow-500 animate-pulse" />
            <h1 
              className="text-8xl font-bold text-transparent bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-600 bg-clip-text drop-shadow-2xl"
              style={{
                fontFamily: 'serif',
                textShadow: '0 0 40px rgba(255, 215, 0, 0.8)',
                animation: 'glow 2s ease-in-out infinite alternate'
              }}
            >
              VICTORY!
            </h1>
            <Crown className="w-16 h-16 text-yellow-500 animate-pulse" />
          </div>
          
          {/* Victory subtitle */}
          <p className="text-3xl text-amber-800 font-semibold animate-fade-in">
            Dharma has triumphed!
          </p>
        </div>

        {/* Lesson Card */}
        <Card className="bg-gradient-to-br from-white/95 to-yellow-50/95 border-2 border-yellow-400 shadow-2xl max-w-2xl mx-auto mb-12 backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="w-8 h-8 text-yellow-600" />
              <h2 className="text-2xl font-bold text-amber-900">Unlocked Lesson</h2>
              <Sparkles className="w-8 h-8 text-yellow-600" />
            </div>
            
            <div className="bg-gradient-to-r from-amber-100 to-yellow-100 rounded-lg p-6 shadow-inner">
              <p className="text-xl text-amber-900 italic leading-relaxed">
                "{currentLesson}"
              </p>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-amber-700">
              <div className="w-12 h-1 bg-amber-400 rounded-full" />
              <span className="text-2xl">🕉️</span>
              <div className="w-12 h-1 bg-amber-400 rounded-full" />
            </div>
          </CardContent>
        </Card>

        {/* Achievement Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 w-full max-w-4xl">
          <Card className="bg-gradient-to-br from-green-100 to-green-200 border-green-400 shadow-lg">
            <CardContent className="p-4 text-center">
              <div className="text-3xl mb-2">⚔️</div>
              <h3 className="font-bold text-green-800">Battles Won</h3>
              <p className="text-2xl font-bold text-green-700">1</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-100 to-blue-200 border-blue-400 shadow-lg">
            <CardContent className="p-4 text-center">
              <div className="text-3xl mb-2">📚</div>
              <h3 className="font-bold text-blue-800">Wisdom Gained</h3>
              <p className="text-2xl font-bold text-blue-700">∞</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-100 to-purple-200 border-purple-400 shadow-lg">
            <CardContent className="p-4 text-center">
              <div className="text-3xl mb-2">🏆</div>
              <h3 className="font-bold text-purple-800">Dharma Score</h3>
              <p className="text-2xl font-bold text-purple-700">MAX</p>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <Button
            onClick={() => onNavigate('chooseSide')}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white px-8 py-4 text-lg shadow-xl transform hover:scale-105 transition-all duration-300"
            style={{ fontFamily: 'serif' }}
          >
            <ArrowRight className="mr-2 h-5 w-5" />
            Next Battle →
          </Button>

          <Button
            onClick={() => onNavigate('start')}
            variant="outline"
            className="bg-white/80 border-amber-400 text-amber-900 hover:bg-amber-50 px-8 py-4 text-lg shadow-lg"
            style={{ fontFamily: 'serif' }}
          >
            Return to Menu
          </Button>
        </div>

        {/* Sacred Symbol */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="text-6xl opacity-30 animate-spin-slow">
            🕉️
          </div>
        </div>
      </div>

      {/* Custom CSS for glow animation */}
      <style>{`
        @keyframes glow {
          from {
            text-shadow: 0 0 20px rgba(255, 215, 0, 0.5), 0 0 30px rgba(255, 215, 0, 0.5), 0 0 40px rgba(255, 215, 0, 0.5);
          }
          to {
            text-shadow: 0 0 30px rgba(255, 215, 0, 0.8), 0 0 40px rgba(255, 215, 0, 0.8), 0 0 50px rgba(255, 215, 0, 0.8);
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animate-spin-slow {
          animation: spin 20s linear infinite;
        }
      `}</style>
    </div>
  );
}