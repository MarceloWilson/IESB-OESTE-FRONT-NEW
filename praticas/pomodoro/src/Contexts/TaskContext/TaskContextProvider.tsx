import { useEffect, useReducer, useRef } from 'react';
import { initialTaskState } from './initialTaskState';
import { taskReducer } from './taskReducer';
import { TaskContext } from './TaskContext';
import { TimerWorkerManager } from '../../Workers/TimerWorkerManager';
import { TaskActionTypes } from './TaskActions';
import { loadBeep } from '../../Utils/loadBeep';

import { formatSecondsToMinutes } from '../../Utils/formatSecondsToMinutes';
import type { TaskStateModel } from '../../Models/TaskStateModel';

type TaskContextProviderProps = {
    children: React.ReactNode;
};

export function TaskContextProvider({ children }: TaskContextProviderProps) {
    const [state, dispatch] = useReducer(
        taskReducer,
        initialTaskState,
        (initialState: TaskStateModel) => {
            try {
                const storedState = localStorage.getItem('state');

                if (!storedState) return initialState;

                const parsedState = JSON.parse(storedState);

                return {
                    ...initialState,
                    ...parsedState,
                    formattedSecondsRemaining: formatSecondsToMinutes(
                        parsedState.secondsRemaining ?? 0,
                    ),
                };
            } catch {
                return initialState;
            }
        },
    );

    const playBeepRef = useRef<ReturnType<typeof loadBeep> | null>(null);

    // ✅ CORREÇÃO AQUI
    const workerRef = useRef(TimerWorkerManager.getInstance());

    useEffect(() => {
        const worker = workerRef.current;

        const handleMessage = (e: MessageEvent<number>) => {
            const countDownSeconds = e.data;

            if (countDownSeconds <= 0) {
                playBeepRef.current?.();
                playBeepRef.current = null;

                dispatch({
                    type: TaskActionTypes.COMPLETE_TASK,
                });

                TimerWorkerManager.terminate();
            } else {
                dispatch({
                    type: TaskActionTypes.COUNT_DOWN,
                    payload: { secondsRemaining: countDownSeconds },
                });
            }
        };

        worker.onmessage = handleMessage;

        return () => {
            worker.onmessage = null;
        };
    }, []);

    useEffect(() => {
        if (!state.activeTask) {
            TimerWorkerManager.terminate();
            return;
        }

        TimerWorkerManager.postMessage(state);
    }, [state]);

    useEffect(() => {
        localStorage.setItem('state', JSON.stringify(state));
    }, [state]);

    useEffect(() => {
        if (!state.activeTask) {
            playBeepRef.current = null;
            return;
        }

        if (playBeepRef.current === null) {
            const play = loadBeep();
            playBeepRef.current = play;

            play();
        }
    }, [state.activeTask]);

    return (
        <TaskContext.Provider value={{ state, dispatch }}>
            {children}
        </TaskContext.Provider>
    );
}