import { useState, useEffect } from 'react';
import { shuffle } from '../utils/shuffle';
import { buildRound } from '../utils/bracket';
import { saveState, loadState, clearState } from '../utils/storage';

const INITIAL_STATE = {
  screen: 'setup',
  title: '',
  rounds: [],
  currentRoundIndex: 0,
  currentMatchIndex: 0,
  winner: null,
};

export function useTournament() {
  const [state, setState] = useState(() => loadState() ?? INITIAL_STATE);

  useEffect(() => {
    saveState(state);
  }, [state]);

  function startTournament(title, items) {
    const shuffled = shuffle(items);
    const firstRound = buildRound(shuffled);
    setState({
      screen: 'tournament',
      title,
      rounds: [firstRound],
      currentRoundIndex: 0,
      currentMatchIndex: 0,
      winner: null,
    });
  }

  function pickWinner(winner) {
    setState(prev => {
      const rounds = prev.rounds.map(r => ({ ...r, matches: r.matches.map(m => ({ ...m })) }));
      const round = rounds[prev.currentRoundIndex];
      round.matches[prev.currentMatchIndex] = {
        ...round.matches[prev.currentMatchIndex],
        winner,
      };

      const isLastMatch = prev.currentMatchIndex === round.matches.length - 1;

      if (!isLastMatch) {
        return { ...prev, rounds, currentMatchIndex: prev.currentMatchIndex + 1 };
      }

      // 라운드 종료 - 승자 모음
      const winners = round.matches.map((m, i) =>
        i === prev.currentMatchIndex ? winner : m.winner
      );

      // 결승 종료
      if (winners.length === 1) {
        return { ...prev, rounds, screen: 'result', winner: winners[0] };
      }

      // 다음 라운드 생성
      const nextRound = buildRound(winners);
      return {
        ...prev,
        rounds: [...rounds, nextRound],
        currentRoundIndex: prev.currentRoundIndex + 1,
        currentMatchIndex: 0,
      };
    });
  }

  function restart() {
    clearState();
    setState(INITIAL_STATE);
  }

  const currentRound = state.rounds[state.currentRoundIndex] ?? null;
  const currentMatch = currentRound?.matches[state.currentMatchIndex] ?? null;

  return {
    state,
    currentRound,
    currentMatch,
    startTournament,
    pickWinner,
    restart,
  };
}
