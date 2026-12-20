import Icon from "./Icon";
import ScreenReaderText from "./ScreenReaderText";
import styles from "./BottomNav.module.css";

// items: [{ id, label, icon, count, countLabel }]
const BottomNav = ({ items, activeId, onSelect }) => {
    return (
        <nav className={styles.nav} aria-label="Navegación principal">
            <ul className={styles.list}>
                {items.map((item) => {
                    const isActive = item.id === activeId;
                    return (
                        <li key={item.id} className={styles.item}>
                            <button
                                type="button"
                                className={isActive ? `${styles.button} ${styles.active}` : styles.button}
                                onClick={() => onSelect(item.id)}
                                aria-current={isActive ? "page" : undefined}
                            >
                                <span className={styles.pill}><Icon name={item.icon} /></span>
                                <span className={styles.label}>{item.label}</span>
                                {item.count > 0 && (
                                    <span className={styles.badge}>
                                        {item.count}
                                        <ScreenReaderText> {item.countLabel}</ScreenReaderText>
                                    </span>
                                )}
                            </button>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
};

export default BottomNav;
