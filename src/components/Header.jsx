import Icon from "./Icon";
import styles from "./Header.module.css";

// Barra roja de arriba. Si recibe onBack, agrega debajo la fila "← título".
const Header = ({ userName, onLogout, title, onBack }) => {
    return (
        <header className={styles.wrapper}>
            <div className={styles.header}>
                <div className={styles.logo}>
                    <img src="./images/logo.png" alt="" />
                </div>
                <div className={styles.text}>
                    <h1 className={styles.title}>El Sabor del Valle</h1>
                    <p className={styles.subtitle}>{userName} · Cliente</p>
                </div>
                <button type="button" className={styles.iconButton} onClick={onLogout} aria-label="Cerrar sesión">
                    <Icon name="logout" size={22} />
                </button>
            </div>

            {onBack && (
                <div className={styles.subHeader}>
                    <button type="button" className={styles.back} onClick={onBack} aria-label="Volver">
                        <Icon name="back" size={22} />
                    </button>
                    <h2 className={styles.screenTitle}>{title}</h2>
                </div>
            )}
        </header>
    );
};

export default Header;
