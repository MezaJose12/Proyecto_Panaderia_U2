import formatPrice from "../formatPrice";
import styles from "./CartBar.module.css";

// Barra "Ver pedido". El contenedor aria-live está siempre, así el lector de pantalla
// anuncia el cambio desde el primer producto que se agrega.
const CartBar = ({ itemCount, total, onOpenCart }) => {
    return (
        <div aria-live="polite">
            {itemCount > 0 && (
                <div className={styles.bar}>
                    <button type="button" className={styles.button} onClick={onOpenCart}>
                        <span>Ver pedido · {itemCount} {itemCount === 1 ? "producto" : "productos"}</span>
                        <span>{formatPrice(total)}</span>
                    </button>
                </div>
            )}
        </div>
    );
};

export default CartBar;
