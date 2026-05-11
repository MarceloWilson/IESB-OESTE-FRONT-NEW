import { useEffect } from 'react';
import { Container } from '../../Components/Container';
import { GenericHtml } from '../../Components/GenericHtml';
import { Heading } from '../../Components/Heading';
import { RouterLink } from '../../Components/RouterLink';
import { MainTemplate } from '../../Templates/MainTemplate';

export function AboutPomodoro() {
  useEffect(() => {
    document.title = 'Entenda a Técnica Pomodoro - Chronos Pomodoro';
  }, []);

  return (
    <MainTemplate>
      <Container>
        <GenericHtml>
          <Heading>A Técnica Pomodoro 🍅</Heading>
          {/* ...restante do conteúdo permanece igual... */}
        </GenericHtml>
      </Container>
    </MainTemplate>
  );
}