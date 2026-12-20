import Button from "./Button";
import styles from "./NotificationList.module.css";

const NotificationList = ({ notifications, onOpen, onMarkAllRead }) => {
    const hasUnread = notifications.some((n) => !n.isRead);
    return (
        <section className={styles.section} aria-labelledby="notifications-title">
            <div className={styles.top}>
                <h2 id="notifications-title" className={styles.title}>Notificaciones</h2>
                {hasUnread && <Button variant="link" onClick={onMarkAllRead}>Marcar todo como leído</Button>}
            </div>
            {notifications.map((notification) => (
                <button
                    key={notification.id}
                    type="button"
                    className={notification.isRead ? styles.item : `${styles.item} ${styles.unread}`}
                    onClick={() => onOpen(notification)}
                >
                    <span className={styles.dot} aria-label={notification.isRead ? undefined : "No leída"} />
                    <span className={styles.body}>
                        <strong className={styles.itemTitle}>{notification.title}</strong>
                        <span className={styles.message}>{notification.message}</span>
                    </span>
                    <time className={styles.time}>{notification.time}</time>
                </button>
            ))}
        </section>
    );
};

export default NotificationList;
