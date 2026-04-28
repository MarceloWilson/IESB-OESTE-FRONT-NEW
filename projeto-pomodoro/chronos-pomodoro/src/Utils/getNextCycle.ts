import type { TaskModel } from '../Models/TaskModel';

// Retorna o tipo do próximo ciclo baseado no número do ciclo
export function getNextCycleType(currentCycle: number): TaskModel['type'] {
  if (currentCycle % 8 === 0) return 'longBreakTime';
  if (currentCycle % 2 === 0) return 'shortBreakTime';
  return 'workTime';
}

// Calcula o próximo ciclo corretamente (1 → 8 e reinicia)
export function getNextCycle(currentCycle: number) {
  return currentCycle === 0 || currentCycle === 8
    ? 1
    : currentCycle + 1;
}