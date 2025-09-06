import React from 'react';
import { Button } from './ui/button';
import { Sword, BookOpen, X } from 'lucide-react';
import { GameScreen } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface StartScreenProps {
  onNavigate: (screen: GameScreen) => void;
}

export function StartScreen({ onNavigate }: StartScreenProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1734536619200-7f560cf187d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlcGljJTIwYmF0dGxlZmllbGQlMjB3YXIlMjBzdW5zZXR8ZW58MXx8fHwxNzU3MTAzMzkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Epic battlefield at sunset"
          className="w-full h-full object-cover"
        />
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-orange-900/40 via-red-900/60 to-amber-900/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
        {/* Title */}
        <div className="text-center mb-16">
          <h1 
            className="text-8xl md:text-9xl font-bold text-transparent bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 bg-clip-text mb-4 drop-shadow-2xl"
            style={{
              fontFamily: 'serif',
              textShadow: '0 0 30px rgba(255, 215, 0, 0.5)'
            }}
          >
            Kalki : The Warrior
          </h1>
          <p 
            className="text-2xl md:text-3xl italic text-amber-200 drop-shadow-lg"
            style={{ fontFamily: 'serif' }}
          >
            Battle Royal of Bharata
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-6 items-center">
          <Button
            onClick={() => onNavigate('chooseFaction')}
            className="bg-gradient-to-r from-red-900 to-red-800 hover:from-red-800 hover:to-red-700 border-2 border-yellow-400 text-yellow-100 px-8 py-4 text-xl min-w-[280px] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            style={{ fontFamily: 'serif' }}
          >
            <Sword className="mr-3 h-6 w-6" />
            Enter Battle Royal ⚔️
          </Button>

          <Button
            onClick={() => {/* Could open a Gita wisdom modal */}}
            className="bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-800 hover:to-blue-700 border-2 border-yellow-400 text-yellow-100 px-8 py-4 text-xl min-w-[280px] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            style={{ fontFamily: 'serif' }}
          >
            <BookOpen className="mr-3 h-6 w-6" />
            Wisdom of Gita 📖
          </Button>

          <Button
            onClick={() => {/* Could close the app */}}
            className="bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 border-2 border-red-400 text-red-100 px-8 py-4 text-xl min-w-[280px] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            style={{ fontFamily: 'serif' }}
          >
            <X className="mr-3 h-6 w-6" />
            Exit Game
          </Button>
        </div>

        {/* Warrior Silhouettes at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent">
          <div className="absolute bottom-4 left-0 right-0 flex justify-center items-end space-x-8">
            {/* Warrior silhouettes using CSS shapes */}
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="relative"
                style={{
                  width: `${40 + (i % 3) * 10}px`,
                  height: `${60 + (i % 2) * 20}px`,
                  backgroundColor: 'rgba(0, 0, 0, 0.8)',
                  borderRadius: '20px 20px 0 0',
                  transform: `skew(${(i % 3 - 1) * 5}deg)`,
                }}
              >
                {/* Weapon silhouette */}
                <div
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                  style={{
                    width: '3px',
                    height: '25px',
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    borderRadius: '2px',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}