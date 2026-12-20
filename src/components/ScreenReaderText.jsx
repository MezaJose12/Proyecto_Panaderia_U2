import styles from "./ScreenReaderText.module.css";

// Texto que no se ve en pantalla, pero sí lo lee el lector de pantalla.
const ScreenReaderText = ({ children }) => {
    return <span className={styles.text}>{children}</span>;
};

export default ScreenReaderText;
