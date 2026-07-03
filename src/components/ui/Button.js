// import styles from "./Button.module.css";

// export default function Button({ children, onClick, type = "button", variant = "primary", disabled = false, fullWidth = false }) {

//     const baseStyles = styles[variant] || styles.primary;
//     return (
//         <button
//             type={type}
//             onClick={onClick}
//             disabled={disabled}
//             className={`${styles.button} ${baseStyles} ${fullWidth ? styles.fullWidth : ""}`}
//         >
//             {children}
//         </button>
//     )
// }


import styles from './Button.module.css';

export default function Button({ children, variant = 'primary', ...props }) {
    const btnClass = variant === 'secondary' ? styles.secondary : styles.primary;
    return (
        <button className={`${styles.btn} ${btnClass}`} {...props}>
            {children}
        </button>
    );
}