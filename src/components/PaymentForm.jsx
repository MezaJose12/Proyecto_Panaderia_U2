import Button from "./Button";
import formatPrice from "../formatPrice";
import styles from "./PaymentForm.module.css";

// Forma de pago: opciones (radios) + datos del banco si elige transferencia.
const PaymentForm = ({ options, selectedId, onSelect, bankAccount, itemCount, total, onConfirm }) => {
    const handleSubmit = (event) => {
        event.preventDefault();
        onConfirm();
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <fieldset className={styles.fieldset}>
                <legend className={styles.legend}>¿Cómo quieres pagar?</legend>
                {options.map((option) => {
                    const isSelected = option.id === selectedId;
                    return (
                        <label key={option.id} className={isSelected ? `${styles.option} ${styles.selected}` : styles.option}>
                            <input
                                className={styles.radio}
                                type="radio"
                                name="payment"
                                value={option.id}
                                checked={isSelected}
                                onChange={() => onSelect(option.id)}
                            />
                            <span className={styles.optionText}>
                                <strong className={styles.optionName}>{option.name}</strong>
                                <span className={styles.optionDescription}>{option.description}</span>
                            </span>
                        </label>
                    );
                })}
            </fieldset>

            {selectedId === "transferencia" && (
                <div className={styles.bank}>
                    <p className={styles.bankName}>{bankAccount.bank} · {bankAccount.type}</p>
                    <p>N.º {bankAccount.number}</p>
                    <p>Titular: {bankAccount.holder}</p>
                    <p className={styles.bankNote}>Transfiere el total y confirma tu pedido. Te avisaremos cuando veamos el pago.</p>
                </div>
            )}

            <p className={styles.total}>
                <span>{itemCount} {itemCount === 1 ? "producto" : "productos"}</span>
                <strong>{formatPrice(total)}</strong>
            </p>
            <Button type="submit" fullWidth>Confirmar pedido</Button>
        </form>
    );
};

export default PaymentForm;
