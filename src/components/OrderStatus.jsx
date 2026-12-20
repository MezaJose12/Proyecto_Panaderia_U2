import { statusLabels } from "../data/orderStatuses";
import styles from "./OrderStatus.module.css";

const OrderStatus = ({ status }) => {
    return <span className={`${styles.status} ${styles[status]}`}>{statusLabels[status]}</span>;
};

export default OrderStatus;
