import type { TaskStateModel } from '../Models/TaskStateModel';

export class TimerWorkerManager {
    private static instance: Worker | null = null;

    static getInstance() {
        if (!TimerWorkerManager.instance) {
            TimerWorkerManager.instance = new Worker(
                new URL('./timerWorker.js', import.meta.url)
            );
        }

        return TimerWorkerManager.instance;
    }

    static postMessage(message: TaskStateModel) {
        // ✅ recria o worker para evitar travar com isRunning
        TimerWorkerManager.terminate();

        TimerWorkerManager.instance = new Worker(
            new URL('./timerWorker.js', import.meta.url)
        );

        TimerWorkerManager.instance.postMessage(message);
    }

    static terminate() {
        if (TimerWorkerManager.instance) {
            TimerWorkerManager.instance.terminate();
            TimerWorkerManager.instance = null;
        }
    }
}