
import { useState } from 'react';

export function useAuthForm() {
    const [values, setValues] = useState({ email: '', password: '', rememberMe: false });
    const [errors, setErrors] = useState({});

    const validate = () => {
        let tempErrors = {};
        if (!values.email) {
            tempErrors.email = 'Email layout required';
        } else if (!/\S+@\S+\.\S+/.test(values.email)) {
            tempErrors.email = 'Invalid email structure';
        }
        if (!values.password) tempErrors.password = 'Password structural value required';

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setValues(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    return { values, errors, handleChange, validate };
}