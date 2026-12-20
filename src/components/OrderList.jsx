import { useId } from "react";
import styles from "./OrderList.module.css";

// Contenedor reutilizable: title + children. useId evita que se repita el id al usarlo dos veces.
const OrderList = ({ title, emptyText, children }) => {
    const titleId = useId();
    const hasOrders = Array.isArray(children) ? children.length > 0 : Boolean(children);
    return (
        <section className={styles.section} aria-labelledby={titleId}>
            <h2 id={titleId} className={styles.title}>{title}</h2>
            {hasOrders ? <ul className={styles.list}>{children}</ul> : <p className={styles.empty}>{emptyText}</p>}
        </section>
    );
};

export default OrderList;
