import Button from "./Button";
import OrderStatus from "./OrderStatus";
import formatPrice from "../formatPrice";
import styles from "./OrderItem.module.css";

const OrderItem = ({ order, summary, total, onOpen, onReorder }) => {
    const isFinished = order.status === "retirado" || order.status === "cancelado";
    return (
        <article className={styles.card}>
            <button type="button" className={styles.open} onClick={onOpen} aria-label={`Ver pedido ${order.id}`}>
                <span className={styles.top}>
                    <h3 className={styles.title}>Pedido #{order.id}</h3>
                    <OrderStatus status={order.status} />
                </span>
                <p className={styles.summary}>{summary}</p>
                <p className={styles.date}>{order.date} · {order.time}</p>
            </button>
            <footer className={styles.footer}>
                <strong className={styles.total}>{formatPrice(total)}</strong>
                {isFinished && <Button variant="secondary" size="sm" onClick={onReorder}>Comprar de nuevo</Button>}
            </footer>
        </article>
    );
};

export default OrderItem;
