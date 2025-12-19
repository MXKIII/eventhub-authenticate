import { RegisterData } from './register.model';
export interface UserData extends Omit<RegisterData, 'password'> {
  id: number;
}