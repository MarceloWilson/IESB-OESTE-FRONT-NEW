import { TrashIcon } from 'lucide-react';
import { Container } from '../../Components/Container';
import { DefaultButton } from '../../Components/DefaultButton';
import { Heading } from '../../Components/Heading';
import { MainTemplate } from '../../Templates/MainTemplate';

import styles from './styles.module.css';
import { useTaskContext } from '../../Contexts/TaskContext/TaskContext';

export function History() {
    const { state } = useTaskContext();
    /** Mais recente primeiro (última criada no topo). */
    const tasksNewestFirst = [...state.tasks].reverse();

    return (
        <MainTemplate>
            <Container>
                <Heading>
                    <span>History</span>
                    <span className={styles.buttonContainer}>
                        <DefaultButton
                            icon={<TrashIcon />}
                            color='red'
                            aria-label='Apagar todo o histórico'
                            title='Apagar histórico'
                        />
                    </span>
                </Heading>
            </Container>

            <Container>
                <div className={styles.responsiveTable}>
                    <table>
                        <thead>
                            <tr>
                                <th>Tarefa</th>
                                <th>Duração</th>
                                <th>Data</th>
                                <th>Status</th>
                                <th>Tipo</th>
                            </tr>
                        </thead>

                        <tbody>
                            {tasksNewestFirst.map(task => {
                                return (
                                    <tr key={task.id}>
                                        <td>{task.name}</td>
                                        <td>{task.duration}min</td>
                                        <td>{new Date(task.startDate).toISOString()}</td>
                                        <td>{task.interruptDate}</td>
                                        <td>{task.type}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </Container>
        </MainTemplate>
    );
}