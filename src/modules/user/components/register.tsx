import type React from "react";
import { useState } from "react";
import { RegisterData } from "../models/register.model";
import { validatePassword } from "../utils/validate";
import { useAuth } from "../hooks/useAuth";
import { FormInput } from "./forms/FormInput";

export const Register: React.FC<Partial<RegisterData>> = ({ 
  email = '', 
  username = '', 
  password = '', 
  firstName = '', 
  lastName = '' 
}) => {
  const [form, setForm] = useState({ email, username, password, firstName, lastName });
  const [message, setMessage] = useState('');
  const { register } = useAuth();

  const passwordErrors = validatePassword(form.password);
  const isPasswordValid = passwordErrors.length === 0;

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [field]: e.target.value });
    setMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isPasswordValid) {
      register(form as RegisterData);
      setMessage('Inscription réussie ! Vous pouvez maintenant vous connecter.');
      console.log('L\'inscription a réussi', form);
      
      setForm({ email: '', username: '', password: '', firstName: '', lastName: '' });
    } else {
      setMessage('Le mot de passe ne répond pas aux exigences.');
    }
  };

  return (
    <div>
      <h2>Inscription</h2>
      {message && (
            <p>{message}</p>
      )}
      <form onSubmit={handleSubmit}>
        <FormInput
          id="registerEmail"
          label="Email"
          type="email"
          value={form.email}
          onChange={handleChange("email")}
          placeholder="email@example.com"
          required
        />

        <FormInput
          id="registerUsername"
          label="Username"
          type="text"
          value={form.username}
          onChange={handleChange("username")}
          placeholder="username"
          required
        />

        <FormInput
          id="registerPassword"
          label="Password"
          type="password"
          value={form.password}
          onChange={handleChange("password")}
          placeholder="Minimum 12 caractères"
          required
        />

        <FormInput
          id="registerFirstName"
          label="First Name"
          type="text"
          value={form.firstName}
          onChange={handleChange("firstName")}
          placeholder="Prénom"
          required
        />

        <FormInput
          id="registerLastName"
          label="Last Name"
          type="text"
          value={form.lastName}
          onChange={handleChange("lastName")}
          placeholder="Nom"
          required
        />
        
        <button type="submit" disabled={!isPasswordValid}>Register</button>
      </form>
      
      <h3>Requis du mot de passe</h3>
      {!isPasswordValid && form.password && (
        <div>
          <ul style={{ listStyle: 'none' }}>
            {passwordErrors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};