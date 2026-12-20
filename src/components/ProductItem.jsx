import Button from "./Button";
import formatPrice from "../formatPrice";
import styles from "./ProductItem.module.css";

// Una fila de producto. Se usa en las listas y en el carrito (inCart).
// Botones: "Agregar" si la cantidad es 0, o − cantidad + si ya tiene.
const ProductItem = ({ productItem, quantity, stock, onAdd, onRemove, inCart = false }) => {
    const { product, price } = productItem;

    let availability = `${stock} disponibles`;
    let availabilityClass = styles.stock;
    if (stock === 0) {
        availability = "Agotado";
        availabilityClass = `${styles.stock} ${styles.out}`;
    } else if (stock <= 5) {
        availability = `¡Quedan ${stock}!`;
        availabilityClass = `${styles.stock} ${styles.low}`;
    }

    return (
        <article className={styles.item}>
            <img className={styles.image} src={product.imagePath} alt={product.name} />

            <div className={styles.info}>
                <h3 className={styles.name}>{product.name}</h3>
                {inCart ? (
                    <p className={styles.stock}>{formatPrice(price)} c/u</p>
                ) : (
                    <p className={styles.meta}>
                        <strong>{formatPrice(price)}</strong>
                        <span className={availabilityClass}> · {availability}</span>
                    </p>
                )}
            </div>

            {!inCart && quantity === 0 && stock > 0 && (
                <Button variant="secondary" size="sm" onClick={onAdd}>Agregar</Button>
            )}
            {!inCart && quantity === 0 && stock === 0 && <span className={styles.soldOut}>Agotado</span>}

            {quantity > 0 && (
                <div className={inCart ? `${styles.stepper} ${styles.small}` : styles.stepper} role="group" aria-label={`Cantidad de ${product.name}`}>
                    <button type="button" className={styles.minus} onClick={onRemove} aria-label={`Quitar un ${product.name}`}>−</button>
                    <output className={styles.value}>{quantity}</output>
                    <button type="button" className={styles.plus} onClick={onAdd} aria-label={`Agregar un ${product.name}`}>+</button>
                </div>
            )}

            {inCart && <strong className={styles.subtotal}>{formatPrice(price * quantity)}</strong>}
        </article>
    );
};

export default ProductItem;
