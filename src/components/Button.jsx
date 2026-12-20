import styles from "./Button.module.css";

// variant: primary | secondary | danger | link
// size: lg | md | sm      fullWidth: ocupa todo el ancho
const Button = ({ children, variant = "primary", size = "lg", fullWidth = false, type = "button", onClick, disabled }) => {
  const className = [styles.button, styles[variant], styles[size], fullWidth ? styles.fullWidth : ""].join(" ");
  return (
    <button type={type} className={className} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;
