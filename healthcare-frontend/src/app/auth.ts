import { Injectable } from '@angular/core';

export interface User {
  id: number;
  email: string;
  name: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private currentUser: User | null = null;

  login(email: string, password: string): Promise<User> {
    // Mock login
    return new Promise((resolve, reject) => {
      if (email === 'admin@example.com' && password === 'password') {
        this.currentUser = { id: 1, email, name: 'Admin User' };
        resolve(this.currentUser);
      } else {
        reject('Invalid credentials');
      }
    });
  }

  logout() {
    this.currentUser = null;
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }
}
