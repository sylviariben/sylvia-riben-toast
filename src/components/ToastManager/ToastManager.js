import React from 'react';
import useKeydown from '../../hooks/use-keydown';

export const ToastContext = React.createContext();

function ToastManager({ children }) {
    const [toasts, setToasts] = React.useState([
        {
            id: crypto.randomUUID(),
            message: '1',
            variant: 'error',
        },
        {
            id: crypto.randomUUID(),
            message: '3',
            variant: 'notice',
        },
    ]);

    const handleEscape = React.useCallback(() => {
        setToasts([]);
    }, []);

    useKeydown('Escape', handleEscape);

    function createToast(message, variant) {
        const newToast = [
            ...toasts,
            {
                id: crypto.randomUUID(),
                message,
                variant,
            },
        ];
        setToasts(newToast);
    }

    function deleteToast(id) {
        const newToasts = toasts.filter((toast) => {
            return toast.id !== id;
        });
        setToasts(newToasts);
    }

    return (
        <ToastContext.Provider value={{ toasts, createToast, deleteToast }}>
            {children}
        </ToastContext.Provider>
    );
}

export default ToastManager;
