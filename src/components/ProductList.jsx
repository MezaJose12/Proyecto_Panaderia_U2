import styles from "./ProductList.module.css";

// title es opcional: si la pantalla ya muestra el título arriba (en Header), se pasa solo label (para lectores de pantalla)
const ProductList = ({ title, label, description, children }) => {
    return (
        <section className={styles.section} aria-label={title || label}>
            {title && (
                <header className={styles.heading}>
                    <h2 className={styles.title}>{title}</h2>
                    {description && <p className={styles.description}>{description}</p>}
                </header>
            )}
            <div className={styles.list}>{children}</div>
        </section>
    );
};

export default ProductList;
