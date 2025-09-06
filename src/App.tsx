import React, { useState } from 'react';
import { StartScreen } from './components/StartScreen';
import { ChooseYourFaction } from './components/ChooseYourFaction';
import { ArmySelection } from './components/ArmySelection';
import { BattleRoyaleGameplay } from './components/BattleRoyaleGameplay';
import { VictoryScreen } from './components/VictoryScreen';

export type GameScreen = 'start' | 'chooseFaction' | 'armySelection' | 'battleRoyale' | 'victory';
export type Faction = 'pandavas' | 'kauravas' | 'yadavas' | 'matsya' | 'kekaya' | 'magadha';

export interface Character {
  id: string;
  name: string;
  attack: number;
  health: number;
  defense: number;
  speed: number;
  specialAbility: string;
  faction: Faction;
}

export interface Army {
  characters: Character[];
  totalHealth: number;
  currentHealth: number;
  faction: Faction;
  isEliminated: boolean;
  isPlayer: boolean;
  eliminationRank?: number;
}

export interface BattleRoyaleState {
  armies: Army[];
  currentRound: number;
  lastStanding?: Faction;
  eliminationOrder: Faction[];
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<GameScreen>('start');
  const [selectedFaction, setSelectedFaction] = useState<Faction>('pandavas');
  const [battleRoyaleState, setBattleRoyaleState] = useState<BattleRoyaleState>({
    armies: [],
    currentRound: 0,
    eliminationOrder: []
  });

  const navigateToScreen = (screen: GameScreen) => {
    setCurrentScreen(screen);
  };

  const selectFaction = (faction: Faction) => {
    setSelectedFaction(faction);
  };

  const initializeBattleRoyale = (playerArmy: Army, allArmies: Army[]) => {
    setBattleRoyaleState({
      armies: allArmies,
      currentRound: 1,
      eliminationOrder: []
    });
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'start':
        return <StartScreen onNavigate={navigateToScreen} />;
      case 'chooseFaction':
        return (
          <ChooseYourFaction
            onNavigate={navigateToScreen}
            selectedFaction={selectedFaction}
            onSelectFaction={selectFaction}
          />
        );
      case 'armySelection':
        return (
          <ArmySelection
            onNavigate={navigateToScreen}
            selectedFaction={selectedFaction}
            onInitializeBattleRoyale={initializeBattleRoyale}
          />
        );
      case 'battleRoyale':
        return (
          <BattleRoyaleGameplay
            onNavigate={navigateToScreen}
            battleRoyaleState={battleRoyaleState}
            setBattleRoyaleState={setBattleRoyaleState}
            selectedFaction={selectedFaction}
          />
        );
      case 'victory':
        return (
          <VictoryScreen 
            onNavigate={navigateToScreen} 
            battleRoyaleState={battleRoyaleState}
          />
        );
      default:
        return <StartScreen onNavigate={navigateToScreen} />;
    }
  };

  return (
    <div className="min-h-screen w-full overflow-hidden">
      {renderCurrentScreen()}
    </div>
  );
}