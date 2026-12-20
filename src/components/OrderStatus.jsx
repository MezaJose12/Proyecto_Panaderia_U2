import styles from "./OrderStatus.module.css";

const STATUS_LABELS = {
    recibido: "Recibido",
    preparando: "En preparación",
    listo: "Listo para retirar",
    retirado: "Retirado",
    cancelado: "Cancelado",
};

const OrderStatus = ({ status }) => {
    return <span className={`${styles.status} ${styles[status]}`}>{STATUS_LABELS[status]}</span>;
};

export default OrderStatus;
