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

    // 🔥 MÉTODO TIPADO PARA ENVIAR MENSAGEM AO WORKER
    static postMessage(message: TaskStateModel) {
        const worker = TimerWorkerManager.getInstance();
        worker.postMessage(message);
    }

    static terminate() {
        if (TimerWorkerManager.instance) {
            TimerWorkerManager.instance.terminate();
            TimerWorkerManager.instance = null;
        }
    }
}