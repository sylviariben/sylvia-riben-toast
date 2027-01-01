import React from 'react';
import {
    AlertOctagon,
    AlertTriangle,
    CheckCircle,
    Info,
    X,
} from 'react-feather';

import { ToastContext } from '../ToastManager';
import VisuallyHidden from '../VisuallyHidden';

import styles from './Toast.module.css';

const ICONS_BY_VARIANT = {
    notice: Info,
    warning: AlertTriangle,
    success: CheckCircle,
    error: AlertOctagon,
};

function Toast({ variant, id, children }) {
    const { deleteToast } = React.useContext(ToastContext);
    const Icon = ICONS_BY_VARIANT[variant];
    console.log(React.useContext(ToastContext));
    return (
        <div className={`${styles.toast} ${styles[variant]}`}>
            <div className={styles.iconContainer}>
                <Icon size={24} />
            </div>
            <p className={styles.content}>
                <VisuallyHidden>{variant} - </VisuallyHidden> {/* this will say error or success etc */}
                {children}
            </p>
            <button
                className={styles.closeButton}
                onClick={() => deleteToast(id)}
                aria-label="Dismiss message"
                aria-live="off"
            >
                <X size={24} />
            </button>
        </div>
    );
}

export default Toast;
