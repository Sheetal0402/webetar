import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: string;
  name: string;
  email: string;
  profilePic: string;
}

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private currentUserSubject = new BehaviorSubject<User | null>(null);

  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
  public currentUser$ = this.currentUserSubject.asObservable();

  // Mock user data
  private mockUser: User = {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    profilePic: 'assets/mock-profile.jpg'
  };

  constructor() {
    // Check if user was previously logged in (mock localStorage check)
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (isLoggedIn) {
      this.isAuthenticatedSubject.next(true);
      this.currentUserSubject.next(this.mockUser);
    }
  }

  login(email: string, password: string): Observable<boolean> {
    return new Observable(observer => {
      // Mock login - always succeeds after 1 second
      setTimeout(() => {
        this.isAuthenticatedSubject.next(true);
        this.currentUserSubject.next(this.mockUser);
        localStorage.setItem('isLoggedIn', 'true');
        observer.next(true);
        observer.complete();
      }, 1000);
    });
  }

  loginAsGuest(): void {
    const guestUser: User = {
      ...this.mockUser,
      name: 'Guest User',
      email: 'guest@example.com'
    };
    this.isAuthenticatedSubject.next(true);
    this.currentUserSubject.next(guestUser);
    localStorage.setItem('isLoggedIn', 'true');
  }

  logout(): void {
    this.isAuthenticatedSubject.next(false);
    this.currentUserSubject.next(null);
    localStorage.removeItem('isLoggedIn');
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }
}
