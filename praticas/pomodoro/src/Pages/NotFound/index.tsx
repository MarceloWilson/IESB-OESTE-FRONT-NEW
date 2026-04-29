import { Container } from '../../Components/Container';
import { GenericHtml } from '../../Components/GenericHtml';
import { Heading } from '../../Components/Heading';
import { RouterLink } from '../../Components/RouterLink';
import { MainTemplate } from '../../Templates/MainTemplate';

export function NotFound() {
    return (
        <MainTemplate>
            <Container>
                <GenericHtml>
                    <Heading>404 - Página não encontrada 🚀</Heading>
                    <p>
                        Opa! Parece que a página que você está tentando acessar não existe.
                        Talvez ela tenha tirado férias, resolvido explorar o universo ou se
                        perdido em algum lugar entre dois buracos negros. 🌌
                    </p>
                    <p>
                        Mas calma, você não está perdido no espaço (ainda). Dá pra voltar em
                        segurança para a <RouterLink href='/'>página principal</RouterLink>{' '}
                        ou <RouterLink href='/history/'>para o histórico</RouterLink> — ou
                        pode ficar por aqui e fingir que achou uma página secreta que só os
                        exploradores mais legais conseguem acessar. 🧭✨
                    </p>
                </GenericHtml>
            </Container>
        </MainTemplate>
    );
}