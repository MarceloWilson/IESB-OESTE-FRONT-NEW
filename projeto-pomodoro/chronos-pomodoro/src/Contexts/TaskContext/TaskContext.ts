import { createContext } from 'react';
import type { TaskStateModel } from '../../Models/TaskStateModel';
import type { TaskActionModel } from './TaskActions';
import { initialTaskState } from './initialTaskState';

type TaskContextProps = {
  state: TaskStateModel;
  dispatch: React.Dispatch<TaskActionModel>;
};

export const TaskContext = createContext<TaskContextProps>({
  state: initialTaskState,
  dispatch: () => {},
});