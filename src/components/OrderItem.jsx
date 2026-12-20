import Button from "./Button";
import OrderStatus from "./OrderStatus";
import formatPrice from "../formatPrice";
import styles from "./OrderItem.module.css";

const OrderItem = ({ order, summary, total, onOpen, onReorder }) => {
    const isFinished = order.status === "retirado" || order.status === "cancelado";
    return (
        <li className={styles.card}>
            <div className={styles.body}>
                <div className={styles.top}>
                    <h3 className={styles.title}>
                        <button type="button" className={styles.open} onClick={onOpen}>Pedido #{order.id}</button>
                    </h3>
                    <OrderStatus status={order.status} />
                </div>
                <p className={styles.summary}>{summary}</p>
                <p className={styles.date}>{order.date} · {order.time}</p>
            </div>
            <div className={styles.footer}>
                <strong className={styles.total}>{formatPrice(total)}</strong>
                {isFinished && (
                    <Button variant="secondary" size="sm" onClick={onReorder} aria-label={`Comprar de nuevo el pedido #${order.id}`}>
                        Comprar de nuevo
                    </Button>
                )}
            </div>
        </li>
    );
};

export default OrderItem;
