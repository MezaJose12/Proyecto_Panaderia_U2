import { useState } from "react";
import Icon from "./Icon";
import styles from "./Chat.module.css";

const Chat = ({ messages, onSend }) => {
    const [text, setText] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!text.trim()) return;
        onSend(text.trim());
        setText("");
    };

    return (
        <section className={styles.chat} aria-labelledby="chat-title">
            <header className={styles.header}>
                <h2 id="chat-title" className={styles.title}>Panadería El Sabor del Valle</h2>
                <p className={styles.subtitle}>Te respondemos en horario de atención.</p>
            </header>

            <ol className={styles.messages}>
                {messages.map((message) => (
                    <li key={message.id} className={message.fromCustomer ? `${styles.row} ${styles.mine}` : styles.row}>
                        <div className={styles.bubble}>
                            <span className={styles.srOnly}>{message.fromCustomer ? "Tú: " : "Panadería: "}</span>
                            <p>{message.text}</p>
                            <time className={styles.time}>{message.time}</time>
                        </div>
                    </li>
                ))}
            </ol>

            <form className={styles.form} onSubmit={handleSubmit}>
                <label className={styles.srOnly} htmlFor="chat-input">Escribe un mensaje</label>
                <input
                    id="chat-input"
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
