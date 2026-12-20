import styles from "./Button.module.css";

// variant: primary | secondary | plain | danger | link
// size: lg | md | sm | round      fullWidth: ocupa todo el ancho
// aria-label: cuando el botón se repite, dice de qué elemento es
const Button = ({ children, variant = "primary", size = "lg", fullWidth = false, type = "button", onClick, disabled, "aria-label": ariaLabel }) => {
  const className = [styles.button, styles[variant], styles[size], fullWidth ? styles.fullWidth : ""].join(" ");
  return (
    <button type={type} className={className} onClick={onClick} disabled={disabled} aria-label={ariaLabel}>
      {children}
    </button>
  );
};

export default Button;
