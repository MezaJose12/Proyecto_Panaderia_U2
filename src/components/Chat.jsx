import { useId, useState } from "react";
import Icon from "./Icon";
import ScreenReaderText from "./ScreenReaderText";
import styles from "./Chat.module.css";

const Chat = ({ title, messages, onSend }) => {
    const titleId = useId();
    const inputId = useId();
    const [text, setText] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!text.trim()) return;
        onSend(text.trim());
        setText("");
    };

    return (
        <section className={styles.chat} aria-labelledby={titleId}>
            <header className={styles.header}>
                <h2 id={titleId} className={styles.title}>{title}</h2>
                <p className={styles.subtitle}>Te respondemos en horario de atención.</p>
            </header>

            <ol className={styles.messages} aria-live="polite">
                {messages.map((message) => (
                    <li key={message.id} className={message.fromCustomer ? `${styles.row} ${styles.mine}` : styles.row}>
                        <div className={styles.bubble}>
                            <ScreenReaderText>{message.fromCustomer ? "Tú: " : "Panadería: "}</ScreenReaderText>
                            <p>{message.text}</p>
                            <time className={styles.time}>{message.time}</time>
                        </div>
                    </li>
                ))}
            </ol>

            <form className={styles.form} onSubmit={handleSubmit}>
                <ScreenReaderText><label htmlFor={inputId}>Escribe un mensaje</label></ScreenReaderText>
                <input
                    id={inputId}
                    className={styles.input}
                    placeholder="Escribe un mensaje"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button type="submit" className={styles.send} aria-label="Enviar mensaje">
                    <Icon name="send" />
                </button>
            </form>
        </section>
    );
};

export default Chat;
