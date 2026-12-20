import { useId } from "react";
import Icon from "./Icon";
import ScreenReaderText from "./ScreenReaderText";
import styles from "./Catalog.module.css";

// "Nuevo pedido": buscador + categorías.
// Si hay texto en el buscador, en vez de las categorías muestra children (los resultados).
const Catalog = ({ categories, search, resultCount, onSearch, onSelectCategory, children }) => {
    const searchId = useId();
    const isSearching = search.trim() !== "";

    return (
        <section className={styles.catalog}>
            <div className={styles.searchBar} role="search">
                <Icon name="search" />
                <ScreenReaderText><label htmlFor={searchId}>Buscar productos</label></ScreenReaderText>
                <input
                    id={searchId}
                    className={styles.input}
                    type="search"
                    placeholder="Buscar pan, bebidas, snacks…"
                    value={search}
                    onChange={(e) => onSearch(e.target.value)}
                />
            </div>

            <ScreenReaderText>
                <span role="status">
                    {isSearching && `${resultCount} ${resultCount === 1 ? "resultado" : "resultados"}`}
                </span>
            </ScreenReaderText>

            {isSearching ? children : (
                <>
                    <h2 className={styles.title}>Categorías</h2>
                    <ul className={styles.grid}>
                        {categories.map((category) => (
                            <li key={category.id} className={styles.cell}>
                                <button type="button" className={styles.tile} onClick={() => onSelectCategory(category.id)}>
                                    <img className={styles.image} src={category.imagePath} alt="" />
                                    <span className={styles.name}>{category.name}</span>
                                    <span className={styles.count}>{category.productCount} productos</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </section>
    );
};

export default Catalog;
