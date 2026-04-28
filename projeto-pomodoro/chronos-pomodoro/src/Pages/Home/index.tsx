import { Container } from '../../Components/Container';
import { CountDown } from '../../Components/Coutdown';
import { MainForm } from '../../Components/MainForm';
import { MainTemplate } from '../../Templates/MainTemplate';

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