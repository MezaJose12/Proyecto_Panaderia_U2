import styles from "./OrderList.module.css";

const OrderList = ({ title, emptyText, children }) => {
    const hasOrders = Array.isArray(children) ? children.length > 0 : Boolean(children);
    return (
        <section className={styles.section}>
            <h2 className={styles.title}>{title}</h2>
            {hasOrders ? <div className={styles.list}>{children}</div> : <p className={styles.empty}>{emptyText}</p>}
        </section>
    );
};

export default OrderList;
