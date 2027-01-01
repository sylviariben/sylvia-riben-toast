import React from 'react';

import Button from '../Button';
import Toast from '../Toast';
import ToastShelf from '../ToastShelf';

import styles from './ToastPlayground.module.css';

const VARIANT_OPTIONS = ['notice', 'warning', 'success', 'error'];

function ToastPlayground() {
    const [message, setMessage] = React.useState('');
    const [variant, setVariant] = React.useState(VARIANT_OPTIONS[0]);
    //const [isRendered, setIsRendered] = React.useState(false);
    const [toasts, setToasts] = React.useState([
        {
            id: crypto.randomUUID(),
            message: '1',
            variant: 'error'
        },
        {
            id: crypto.randomUUID(),
            message: '3',
            variant: 'notice'
        },
    ]);

    function deleteMe(id) {
        const newToasts = toasts.filter(toast => {
            return toast.id !== id;
        });
        setToasts(newToasts);
    }

    function createToast(event) {
        event.preventDefault();
        const newToasts = [
            ...toasts,
            {
                id: crypto.randomUUID(),
                message,
                variant,
            }
        ];
        setToasts(newToasts);
        setMessage('');
        setVariant(VARIANT_OPTIONS[0]);
    }

    return (
        <div className={styles.wrapper}>
            <header>
                <img alt="Cute toast mascot" src="/toast.png" />
                <h1>Toast Playground</h1>
            </header>

            <ToastShelf toasts={toasts} deleteMe={deleteMe} />

            <form className={styles.controlsWrapper} onSubmit={createToast}>
                <div className={styles.row}>
                    <label
                        htmlFor="message"
                        className={styles.label}
                        style={{ alignSelf: 'baseline' }}
                    >
                        Message
                    </label>
                    <div className={styles.inputWrapper}>
                        <textarea
                            id="message"
                            className={styles.messageInput}
                            value={message}
                            onChange={(event) => setMessage(event.target.value)} />
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.label}>Variant</div>
                    <div
                        className={`${styles.inputWrapper} ${styles.radioWrapper}`}
                    >
                        {VARIANT_OPTIONS.map((option) => ( 
                            <label key={option} htmlFor={`variant-${option}`}>
                                <input
                                    id={`variant-${option}`}
                                    type="radio"
                                    name="variant"
                                    value={option}
                                    checked={variant === option}
                                    onChange={(event) => {
                                        setVariant(event.target.value) //could also use option
                                    }} 
                                />
                                {option}
                            </label>
                        ))}
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.label} />
                    <div
                        className={`${styles.inputWrapper} ${styles.radioWrapper}`}
                    >
                        <Button onClick={createToast} >
                            Pop Toast!
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default ToastPlayground;
