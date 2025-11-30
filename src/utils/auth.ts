import { User } from '../types';
import { storage } from './storage';

export const auth = {
  login: (email: string, _password: string): User | null => {
    // Fake auth - just check if user exists or create one
    let user = storage.getUser();
    
    if (!user || user.email !== email) {
      // Create new user with free plan
      user = {
        id: `user_${Date.now()}`,
        email,
        plan: 'free',
        createdAt: new Date().toISOString(),
      };
      storage.setUser(user);
    }
    
    return user;
  },

  signup: (email: string, _password: string): User => {
    const user: User = {
      id: `user_${Date.now()}`,
      email,
      plan: 'free',
      createdAt: new Date().toISOString(),
    };
    storage.setUser(user);
    return user;
  },

  logout: (): void => {
    storage.clearUser();
  },

  getCurrentUser: (): User | null => {
    return storage.getUser();
  },

  updatePlan: (plan: User['plan']): void => {
    const user = storage.getUser();
    if (user) {
      user.plan = plan;
      storage.setUser(user);
    }
  },
};

