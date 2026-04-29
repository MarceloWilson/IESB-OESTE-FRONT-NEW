import { Container } from '../../Components/Container';
import { CountDown } from '../../Components/Coutdown';
import { MainForm } from '../../Components/MainForm/index';
import { MainTemplate } from '../../Templates/MainTemplate/index';

export function Home() {
    return (
        <MainTemplate>
            <Container>
                <CountDown />
            </Container>

            <Container>
                <MainForm />
            </Container>
        </MainTemplate>
    );
}