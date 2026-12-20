import Button from "./Button";
import formatPrice from "../formatPrice";
import styles from "./Cart.module.css";

// Carrito: recibe los productos como children. Si está vacío muestra un aviso.
const Cart = ({ isEmpty, total, onCheckout, onKeepShopping, children }) => {
    if (isEmpty) {
        return (
            <section className={styles.empty}>
                <p className={styles.emptyText}>Tu pedido está vacío.</p>
                <Button size="md" onClick={onKeepShopping}>Ver productos</Button>
            </section>
        );
    }

    return (
        <section className={styles.cart} aria-label="Tu pedido">
            <div className={styles.items}>{children}</div>
            <p className={styles.total}>
                <span>Total a pagar</span>
                <span className={styles.amount}>{formatPrice(total)}</span>
            </p>
            <Button fullWidth onClick={onCheckout}>Elegir forma de pago</Button>
            <Button variant="secondary" fullWidth onClick={onKeepShopping}>Seguir agregando</Button>
        </section>
    );
};

export default Cart;
