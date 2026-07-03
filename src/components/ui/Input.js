import styles from "./Input.module.css";

export default function Input({ label, type = "text", error, icon, ...props }) {

    return (
        <div className={styles.wrapper}>
            {label && <label className={styles.label}>{label}</label>}
            <div className={`${styles.inputContainer} ${error ? styles.inputerror : ""}`}>
                {icon && <span className={styles.icon}>{icon}</span>}
                <input
                    className={`${styles.input}`}
                    type={type}
                    {...props}
                />
            </div>
            {error && <span className={styles.errorMessage}>{error}</span>}


        </div>
    )
}