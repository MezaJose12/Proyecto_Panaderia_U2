import Button from "./Button";
import formatPrice from "../formatPrice";
import styles from "./ProductItem.module.css";

// Una fila de producto. Se usa en las listas y en el carrito (inCart).
// Botones: "Agregar" si la cantidad es 0, o − cantidad + si ya tiene.
const ProductItem = ({ productItem, quantity, stock, onAdd, onRemove, inCart = false }) => {
    const { product, price } = productItem;

    const isAdded = quantity > 0;
    const isSoldOut = stock === 0 && !isAdded;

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

            {isSoldOut ? <span className={styles.soldOut}>Agotado</span> : (
                <div
                    className={[isAdded ? styles.stepper : "", inCart ? styles.small : ""].join(" ")}
                    role="group"
                    aria-label={`Cantidad de ${product.name}`}
                >
                    {isAdded && (
                        <>
                            <Button variant="plain" size="round" onClick={onRemove} aria-label={`Quitar ${product.name}`}>−</Button>
                            <output className={styles.value}>{quantity}</output>
                        </>
                    )}
                    {/* Es el mismo botón antes y después de agregar: así no se pierde el foco del teclado */}
                    <Button
                        variant={isAdded ? "primary" : "secondary"}
                        size={isAdded ? "round" : "sm"}
                        onClick={onAdd}
                        aria-label={`Agregar ${product.name}`}
                    >
                        {isAdded ? "+" : "Agregar"}
                    </Button>
                </div>
            )}

            {inCart && <strong className={styles.subtotal}>{formatPrice(price * quantity)}</strong>}
        </article>
    );
};

export default ProductItem;
