import styles from './Card.module.css';


export default function Card({ title, value, change, isPositive, icon }) {
    return (

        <div className={styles.card}>
            <div className={styles.topRow}>
                <span>{title}</span>
                <span>{icon}</span>
            </div>
            <div className={styles.value}>{value}</div>
            {change && (
                <div className={`${styles.change} ${isPositive ? styles.pos : styles.neg}`}>
                    {isPositive ? "▲" : "▼"} {change} <span className={styles.subtext}>since last month</span>
                </div>
            )}
        </div>
    )
}


