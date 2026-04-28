import { useRef } from 'react';

import type { TaskModel } from '../../Models/TaskModel';
import { useTaskContext } from '../../Contexts/TaskContext/useTaskContext';
import { TaskActionTypes } from '../../Contexts/TaskContext/TaskActions';

import { getNextCycle } from '../../Utils/getNextCycle';
import { getNextCycleType } from '../../Utils/getNextCycle';

import { Tips } from '../Tips';
import { TimerWorkerManager } from '../../Workers/TimerWorkerManager';

import { PlayCircleIcon, StopCircleIcon } from 'lucide-react';

export function MainForm() {
  const { state, dispatch } = useTaskContext();
  const taskNameInput = useRef<HTMLInputElement>(null);

  function handleCreateNewTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (taskNameInput.current === null) return;

    const taskName = taskNameInput.current.value.trim();

    if (!taskName) {
      alert('Digite o nome da tarefa');
      return;
    }

    const nextCycle = getNextCycle(state.currentCycle);
    const nextCycleType = getNextCycleType(nextCycle);

    const newTask: TaskModel = {
      id: Date.now().toString(),
      name: taskName,
      startDate: Date.now(),
      completeDate: null,
      interruptDate: null,
      duration: state.config[nextCycleType],
      type: nextCycleType,
    };

    dispatch({ type: TaskActionTypes.START_TASK, payload: newTask });

    const timerWorkerManager = TimerWorkerManager.getInstance();

    timerWorkerManager.postMessage(state);

    timerWorkerManager.onmessage(event => {
      console.log('PRINCIPAL recebeu:', event.data);
    });
  }

  function handleInterruptTask() {
    if (!state.activeTask) return;

    dispatch({ type: TaskActionTypes.INTERRUPT_TASK });
  }

  return (
    <form onSubmit={handleCreateNewTask}>
      <div className="formRow">
        <input
          ref={taskNameInput}
          placeholder="Digite o nome da tarefa"
          disabled={!!state.activeTask}
        />
      </div>

      <div className="formRow">
        <Tips />
      </div>

      <div className="formRow">
        {!state.activeTask && (
          <button type="submit">
            <PlayCircleIcon />
          </button>
        )}

        {!!state.activeTask && (
          <button type="button" onClick={handleInterruptTask}>
            <StopCircleIcon />
          </button>
        )}
      </div>
    </form>
  );
}