import { useId } from "react";
import Button from "./Button";
import ScreenReaderText from "./ScreenReaderText";
import styles from "./NotificationList.module.css";

const NotificationList = ({ notifications, onOpen, onMarkAllRead }) => {
    const titleId = useId();
    const hasUnread = notifications.some((n) => !n.isRead);
    return (
        <section className={styles.section} aria-labelledby={titleId}>
            <div className={styles.top}>
                <h2 id={titleId} className={styles.title}>Notificaciones</h2>
                {hasUnread && <Button variant="link" onClick={onMarkAllRead}>Marcar todo como leído</Button>}
            </div>
            <ul className={styles.list}>
                {notifications.map((notification) => (
                    <li key={notification.id}>
                        <button
                            type="button"
                            className={notification.isRead ? styles.item : `${styles.item} ${styles.unread}`}
                            onClick={() => onOpen(notification)}
                        >
                            <span className={styles.dot} />
                            <span className={styles.body}>
                                {!notification.isRead && <ScreenReaderText>No leída: </ScreenReaderText>}
                                <strong className={styles.itemTitle}>{notification.title}</strong>
                                <span className={styles.message}>{notification.message}</span>
                            </span>
                            <time className={styles.time}>{notification.time}</time>
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default NotificationList;
