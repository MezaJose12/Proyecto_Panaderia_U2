import { useId } from "react";
import Icon from "./Icon";
import ScreenReaderText from "./ScreenReaderText";
import styles from "./Catalog.module.css";

// "Nuevo pedido": buscador + categorías.
// Si hay texto en el buscador, en vez de las categorías muestra children (los resultados).
const Catalog = ({ categories, search, onSearch, onSelectCategory, children }) => {
    const isSearching = search.trim() !== "";

    return (
        <section className={styles.catalog}>
            <div className={styles.searchBar} role="search">
                <Icon name="search" />
                <label className={styles.srOnly} htmlFor="search-input">Buscar productos</label>
                <input
                    id="search-input"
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
                    <div className={styles.grid}>
                        {categories.map((category) => (
                            <button key={category.id} type="button" className={styles.tile} onClick={() => onSelectCategory(category.id)}>
                                <img className={styles.image} src={category.imagePath} alt="" />
                                <h3 className={styles.name}>{category.name}</h3>
                                <p className={styles.count}>{category.productCount} productos</p>
                            </button>
                        ))}
                    </div>
                </>
            )}
        </section>
    );
};

export default Catalog;
