'use client';

import { useTheme } from '@/context/ThemeContext';
import styles from './Header.module.css';

export default function Header() {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className={styles.header}>
            <h2>Analytics</h2>
            <div className={styles.controls}>
                <button className={styles.toggleBtn} onClick={toggleTheme}>
                    {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
                </button>
                <span>DAVID SADIKU</span>
            </div>
        </header>
    );
}