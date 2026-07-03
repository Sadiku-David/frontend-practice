'use client';

import styles from './Sidebar.module.css';

export default function Sidebar() {
    return (
        <aside className={styles.sidebar}>
            <div className={styles.brand}>
                <span className={styles.brandIcon}>🔮</span> Business
            </div>

            <nav className={styles.nav}>
                <button className={`${styles.link} ${styles.active}`}>📊 Analytics</button>
                <button className={styles.link}>📦 Products</button>
                <button className={styles.link}>✉️ Messages</button>
                <button className={styles.link}>👥 Customers</button>
                <hr className={styles.divider} />
                <button className={styles.link}>⚙️ Settings</button>
                <button className={styles.link}>🚪 Sign Out</button>
            </nav>

            {/* Decorative Support Block present in Design Mock */}
            <div className={styles.supportBox}>
                <div className={styles.supportAvatar}>👨‍💻</div>
                <p>Need help feel free to contact</p>
                <button className={styles.supportBtn} onClick={() => alert('Support terminal connecting...')}>
                    Get support
                </button>
            </div>
        </aside>
    );
}