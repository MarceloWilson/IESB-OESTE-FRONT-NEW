import { createContext, useContext } from 'react';
import type { TaskStateModel } from '../../Models/TaskStateModel';
import type { TaskActionModel } from '../../Contexts/TaskContext/TaskActions';

type TaskContextType = {
    state: TaskStateModel;
    dispatch: React.Dispatch<TaskActionModel>;
};

export const TaskContext = createContext({} as TaskContextType);

// 🔥 CRIA E EXPORTA O HOOK
export function useTaskContext() {
    return useContext(TaskContext);
}