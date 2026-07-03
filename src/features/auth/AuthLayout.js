import styles from './AuthLayout.module.css';

export default function AuthLayout({ children }) {
    return (
        <div className={styles.splitWrapper}>
            <div className={styles.leftPanel}>{children}</div>
            <div className={styles.rightPanel}>
                <div className={styles.marketingContent}>
                    <h2>Connect with every application.</h2>
                    <p>Everything you need in an easily customizable dashboard.</p>
                </div>
            </div>
        </div>
    );
}