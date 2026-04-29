import { Container } from '../../Components/Container';
import { Footer } from '../../Components/Footer';
import { Logo } from '../../Components/Logo';
import { Menu } from '../../Components/Menu';

type MainTemplateProps = {
    children: React.ReactNode; // Tipagem para aceitar elementos React dentro da tag
};

export function MainTemplate({ children }: MainTemplateProps) {
    return (
        <>
            <Container>
                <Logo />
            </Container>

            <Container>
                <Menu />
            </Container>

            {/* Aqui é onde o conteúdo específico de cada página será injetado */}
            {children}

            <Container>
                <Footer />
            </Container>
        </>
    );
}