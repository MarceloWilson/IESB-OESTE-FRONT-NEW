import { HistoryIcon, HouseIcon, SettingsIcon, SunIcon } from 'lucide-react';
import styles from './styles.module.css';
import { useEffect, useState } from 'react';

type AvailableThemes = 'dark' | 'light';

export function Menu() {
    const [theme, setTheme] = useState<AvailableThemes>('dark');

    function handleThemeChange(
        event: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    ) {
        event.preventDefault();

        setTheme((prevTheme) =>
            prevTheme === 'dark' ? 'light' : 'dark'
        );
    }

    // ✅ Aqui é onde o CSS conecta com o React
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    return (
        <nav className={styles.menu}>
            <h1>{theme}</h1>

            <a className={styles.menuLink} href='#'>
                <HouseIcon />
            </a>

            <a className={styles.menuLink} href='#'>
                <HistoryIcon />
            </a>

            <a className={styles.menuLink} href='#'>
                <SettingsIcon />
            </a>

            <a
                className={styles.menuLink}
                href='#'
                onClick={handleThemeChange}
            >
                <SunIcon />
            </a>
        </nav>
    );
}