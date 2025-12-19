import { render, screen, fireEvent } from '@testing-library/react';
import { Profile } from '../components/profile';
import { AuthProvider } from '../hooks/useAuth';
import { RegisterData } from '../models/register.model';

const renderWithAuth = (isAuthenticated: boolean = false, userData?: RegisterData) => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => {
    return <AuthProvider>{children}</AuthProvider>;
  };

  const result = render(<Profile />, { wrapper: Wrapper });

  if (isAuthenticated && userData) {
   
  }

  return result;
};

describe('Profile Component', () => {
  it('should display "Please login" message when user is not authenticated', () => {
    renderWithAuth();
    expect(screen.getByText('Please login to view your profile')).toBeInTheDocument();
  });

  it('should not display user information when not authenticated', () => {
    renderWithAuth();
    expect(screen.queryByTestId('profile-email')).not.toBeInTheDocument();
    expect(screen.queryByTestId('profile-username')).not.toBeInTheDocument();
  });

  it('should not display logout button when not authenticated', () => {
    renderWithAuth();
    expect(screen.queryByRole('button', { name: /logout/i })).not.toBeInTheDocument();
  });
});

