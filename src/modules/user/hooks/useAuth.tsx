import { createContext, useContext, useState, ReactNode } from "react";
import { LoginData } from "../models/login.model";
import { RegisterData } from "../models/register.model";
import { UserData } from "../models/profile.model";

interface AuthContextType {
  currentUser: UserData | null;
  isAuthenticated: boolean;
  register: (data: RegisterData) => void;
  login: (data: LoginData) => boolean;
  logout: () => void;
  updateProfile: (data: Partial<UserData>) => boolean; 
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [users, setUsers] = useState<Array<{ email: string; password: string; user: UserData }>>([]);
  const [idNumber, setIdNumber] = useState(0);

  const register = (data: RegisterData) => {
    const newUser: UserData = {
      id: idNumber,
      email: data.email,
      username: data.username,
      firstName: data.firstName,
      lastName: data.lastName,
    };
    setIdNumber(idNumber + 1);
    setUsers((prevUsers) => [...prevUsers, { email: data.email, password: data.password, user: newUser }]);
  };

  const login = (data: LoginData): boolean => {
    const found = users.find((u) => u.email === data.email && u.password === data.password);
    
    if (found) {
      setCurrentUser(found.user);
      setIsAuthenticated(true);
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  const updateProfile = (data: Partial<UserData>): boolean => {
    if (!currentUser || !isAuthenticated) {
      return false;
    }

    const updatedUser: UserData = {
      ...currentUser,
      ...data,
      id: currentUser.id,
    };

    setUsers((prevUsers) =>
      prevUsers.map((u) =>
        u.user.id === currentUser.id
          ? { ...u, user: updatedUser }
          : u
      )
    );

    setCurrentUser(updatedUser);
    return true;
  };

  return (
    <AuthContext.Provider value={{ currentUser, isAuthenticated, register, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}