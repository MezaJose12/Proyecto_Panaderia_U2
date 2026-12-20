import Button from "./Button";
import Icon from "./Icon";
import OrderStatus from "./OrderStatus";
import formatPrice from "../formatPrice";
import styles from "./OrderDetail.module.css";

const STEPS = [
    { status: "recibido", label: "Recibido" },
    { status: "preparando", label: "En preparación" },
    { status: "listo", label: "Listo para retirar" },
    { status: "retirado", label: "Retirado" },
];

// Un pedido. Dos modos:
//  - justPlaced: pantalla "¡Pedido enviado!" (recién confirmado)
//  - normal: detalle con su avance (línea de tiempo) y acciones
const OrderDetail = ({ order, lines, total, paymentText, justPlaced = false, onViewStatus, onBackToOrders, onCancel, onReorder }) => {
    const current = STEPS.findIndex((step) => step.status === order.status);
    const isFinished = order.status === "retirado" || order.status === "cancelado";

    const summary = (
        <table className={styles.summary}>
            <tbody>
                {lines.map((line) => (
                    <tr key={line.id}>
                        <td>{line.quantity} × {line.name}</td>
                        <td className={styles.amount}>{formatPrice(line.subtotal)}</td>
                    </tr>
                ))}
            </tbody>
            <tfoot>
                <tr className={styles.totalRow}>
                    <th scope="row">Total</th>
                    <td className={styles.amount}>{formatPrice(total)}</td>
                </tr>
            </tfoot>
        </table>
    );

    if (justPlaced) {
        return (
            <section className={styles.detail} aria-labelledby="confirmation-title">
                <div className={styles.hero}>
                    <span className={styles.check}><Icon name="check" size={36} /></span>
                    <h2 id="confirmation-title" className={styles.heroTitle}>¡Pedido enviado!</h2>
                    <p className={styles.heroNumber}>Pedido #{order.id}</p>
                    <p className={styles.heroText}>{paymentText}</p>
                </div>
                {summary}
                <Button fullWidth onClick={onViewStatus}>Ver estado del pedido</Button>
                <Button variant="secondary" fullWidth onClick={onBackToOrders}>Volver a mis pedidos</Button>
            </section>
        );
    }

    return (
        <section className={styles.detail} aria-label={`Pedido #${order.id}`}>
            <div className={styles.top}>
                <p className={styles.date}>{order.date} · {order.time}</p>
                <OrderStatus status={order.status} />
            </div>

            {order.status === "cancelado" ? (
                <p className={styles.cancelled} role="alert">Este pedido fue cancelado. No se te cobró nada.</p>
            ) : (
                <ol className={styles.timeline} aria-label="Avance del pedido">
                    {STEPS.map((step, index) => {
                        let className = styles.step;
                        if (index <= current) className += ` ${styles.done}`;
                        if (index === current) className += ` ${styles.current}`;
                        return (
                            <li key={step.status} className={className} aria-current={index === current ? "step" : undefined}>
                                {step.label}
                            </li>
                        );
                    })}
                </ol>
            )}

            {order.status === "listo" && (
                <p className={styles.ready}>Tu pedido te espera en la panadería: Calle ABC, frente a la CatBase.</p>
            )}

            {summary}
            <p className={styles.payment}>Pago: {paymentText}</p>

            {order.status === "recibido" && <Button variant="danger" fullWidth onClick={onCancel}>Cancelar pedido</Button>}
            {isFinished && <Button fullWidth onClick={onReorder}>Comprar de nuevo</Button>}
        </section>
    );
};

export default OrderDetail;
