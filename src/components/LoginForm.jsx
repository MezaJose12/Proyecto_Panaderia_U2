import { useId, useState } from "react";
import Button from "./Button";
import styles from "./LoginForm.module.css";

const LoginForm = ({ initialUser = "", onLogin, onForgotPassword, onRegister }) => {
    const titleId = useId();
    const [user, setUser] = useState(initialUser);
    const [password, setPassword] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        onLogin(user);
    };

    return (
        <section className={styles.login} aria-labelledby={titleId}>
            <img className={styles.logo} src="./images/logo.png" alt="Logo de la panadería: oso panadero" />
            <h1 id={titleId} className={styles.brand}>Panadería</h1>
            <p className={styles.tagline}>El Sabor del Valle</p>

            <form className={styles.form} onSubmit={handleSubmit}>
                <label className={styles.field}>
                    Usuario o correo
                    <input className={styles.input} value={user} onChange={(e) => setUser(e.target.value)} autoComplete="username" required />
                </label>
                <label className={styles.field}>
                    Contraseña
                    <input className={styles.input} type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
                </label>
                <Button type="submit" fullWidth>Ingresar</Button>
            </form>

            <div className={styles.links}>
                <Button variant="link" onClick={onForgotPassword}>¿Olvidaste tu contraseña?</Button>
                <Button variant="link" onClick={onRegister}>Registrarse</Button>
            </div>
            <p className={styles.version}>V1.1.0</p>
        </section>
    );
};

export default LoginForm;
