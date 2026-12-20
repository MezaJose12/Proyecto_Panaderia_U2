import { useId } from "react";
import styles from "./ProductList.module.css";

// Contenedor reutilizable: title + children (los ProductItem).
// title es opcional: si la pantalla ya muestra el título arriba (en Header), se pasa solo label (para lectores de pantalla)
const ProductList = ({ title, label, description, emptyText, children }) => {
    const titleId = useId();
    return (
        <section className={styles.section} aria-labelledby={title ? titleId : undefined} aria-label={title ? undefined : label}>
            {title && (
                <header className={styles.heading}>
                    <h2 id={titleId} className={styles.title}>{title}</h2>
                    {description && <p className={styles.description}>{description}</p>}
                </header>
            )}
            {children.length > 0
                ? <ul className={styles.list}>{children}</ul>
                : <p className={styles.empty}>{emptyText}</p>}
        </section>
    );
};

export default ProductList;
