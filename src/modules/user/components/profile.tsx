import type React from 'react';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { UserData } from '../models/profile.model';
import { FormInput } from './forms/FormInput';

export const Profile: React.FC = () => {
  const { currentUser, isAuthenticated, logout, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<UserData>>({});
  const [message, setMessage] = useState('');

  if (!isAuthenticated || !currentUser) {
    return (
      <div>
        <h2>Profile</h2>
        <p>Please login to view your profile</p>
      </div>
    );
  }

  const handleEdit = () => {
    setIsEditing(true);
    setEditForm({
      email: currentUser.email,
      username: currentUser.username,
      firstName: currentUser.firstName,
      lastName: currentUser.lastName,
    });
    setMessage('');
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm({});
    setMessage('');
  };

  const handleChange = (field: keyof UserData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditForm({ ...editForm, [field]: e.target.value });
    setMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const success = updateProfile(editForm);
    
    if (success) {
      setMessage('Profil mis à jour avec succès !');
      setIsEditing(false);
      setTimeout(() => setMessage(''), 3000);
    } else {
      setMessage('Échec de la mise à jour du profil');
    }
  };

  return (
    <div>
      <h2>Profile</h2>
      
      {message && (
        <p>{message}</p>
      )}

      {!isEditing ? (
        <div>
          <div>
            <p><strong>ID:</strong> {currentUser.id}</p>
            <p><strong>Email:</strong> {currentUser.email}</p>
            <p><strong>Username:</strong> {currentUser.username}</p>
            <p><strong>First Name:</strong> {currentUser.firstName}</p>
            <p><strong>Last Name:</strong> {currentUser.lastName}</p>
          </div>
          
          <div>
            <button onClick={handleEdit} data-testid="edit-button">
              Edit Profile
            </button>
            <button onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <FormInput
            id="profileEmail"
            label="Email"
            type="email"
            value={editForm.email || ''}
            onChange={handleChange("email")}
            placeholder="email@example.com"
            required
          />

          <FormInput
            id="profileUsername"
            label="Username"
            type="text"
            value={editForm.username || ''}
            onChange={handleChange("username")}
            placeholder="username"
            required
          />

          <FormInput
            id="profileFirstName"
            label="First Name"
            type="text"
            value={editForm.firstName || ''}
            onChange={handleChange("firstName")}
            placeholder="Prénom"
            required
          />

          <FormInput
            id="profileLastName"
            label="Last Name"
            type="text"
            value={editForm.lastName || ''}
            onChange={handleChange("lastName")}
            placeholder="Nom"
            required
          />

          <button type="submit" data-testid="save-button">
            Save Changes
          </button>
          <button type="button" onClick={handleCancel} data-testid="cancel-button">
            Cancel
          </button>
        </form>
      )}
    </div>
  );
};