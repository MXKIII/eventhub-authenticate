import type React from "react";
import { useState } from "react";
import { LoginData } from "../models/login.model";
import { useAuth } from "../hooks/useAuth";
import { FormInput } from "./forms/FormInput";

export const Login: React.FC = () => {
    const [form, setForm] = useState<LoginData>({ email: '', password: '' });
    const [message, setMessage] = useState('');
    const { login, isAuthenticated, currentUser } = useAuth();

    const handleChange = (field: keyof LoginData) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [field]: e.target.value });
        setMessage('');
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const success = login(form);
        
        if (success) {
            setMessage('Connexion réussie');
            console.log('Connexion réussie', form);
        } else {
            setMessage('Email ou mot de passe invalide. Vérifier vos informations ou inscrivez vous.');
            console.log('Échec de la connexion');
        }
    };

    return (
        <div>
            <h2>Connexion</h2>
            {message && (
                <p>{message}</p>
            )}
            <form onSubmit={handleSubmit}>
                <FormInput
                    id="loginEmail"
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={handleChange("email")}
                    placeholder="email@example.com"
                    required
                />

                <FormInput
                    id="loginPassword"
                    label="Password"
                    type="password"
                    value={form.password}
                    onChange={handleChange("password")}
                    placeholder="Password"
                    required
                />
                
                <button type="submit">Login</button>
            </form>
        </div>
    );
};