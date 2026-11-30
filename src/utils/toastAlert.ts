import { toast, Bounce } from "react-toastify";
import type { ToastOptions } from "react-toastify";
type ToastData = {
    msg?: string;
    type?: 'success' | 'info' | 'warning' | 'error';
} & ToastOptions;

export default ({
    msg = 'Wow, so easy!',
    type,
    transition = Bounce,
    ...options
}: ToastData) => {

    if (type) {
        return toast[type](msg, {
            ...options,
            transition
        });
    }

    return toast(msg, {
        ...options,
        transition
    });
};
