'use client';

import { useRouter } from 'next/navigation';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAuthForm } from './useAuthForm';
import styles from './LoginForm.module.css';

export default function LoginForm() {
    const router = useRouter();
    const { values, errors, handleChange, validate } = useAuthForm();

    const handleLoginSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            alert(`🎉 Login Successful!\nWelcome back, ${values.email}`);
            router.push('/dashboard');
        }
    };

    return (
        <div className={styles.formContainer}>
            <div className={styles.header}>
                <h2>Log in to your Account</h2>
                <p>Welcome back! Select method to log in:</p>
            </div>
            <div className={styles.oauthRow}>
                <Button variant="secondary" onClick={() => alert('SSO Init')}>Google</Button>
                <Button variant="secondary" onClick={() => alert('SSO Init')}>Facebook</Button>
            </div>
            <form onSubmit={handleLoginSubmit}>
                <Input label="Email" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} icon="✉️" />
                <Input label="Password" name="password" type="password" value={values.password} onChange={handleChange} error={errors.password} icon="🔒" />
                <Button type="submit">Log in</Button>
            </form>
        </div>
    );
}