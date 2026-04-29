import { TaskContextProvider } from './Contexts/TaskContext/TaskContextProvider';
import { MessagesContainer } from './Components/MessagesContainer';
import { MainRouter } from './Components/MainRouter';
import './styles/theme.css';
import './styles/global.css';

export function App() {
    return (
        <TaskContextProvider>
            <MessagesContainer>
                <MainRouter />
            </MessagesContainer>
        </TaskContextProvider>
    );
}