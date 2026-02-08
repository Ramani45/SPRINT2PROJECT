import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { MallUser } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private baseUrl = 'http://localhost:8085/api/users';

  // For Login State
  private currentUserSubject = new BehaviorSubject<MallUser | null>(
    JSON.parse(localStorage.getItem('currentUser') || 'null')
  );
  public currentUser$ = this.currentUserSubject.asObservable();

  // For Editing State
  private editUserSource = new BehaviorSubject<MallUser | null>(null);
  public userToEdit$ = this.editUserSource.asObservable();

  constructor(private http: HttpClient) {}

  // ALL THESE METHODS MUST EXIST:
  login(credentials: any): Observable<MallUser> {
    return this.http.post<MallUser>(`${this.baseUrl}/login`, credentials).pipe(
      tap(user => {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUserSubject.next(user);
      })
    );
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  getUsers(): Observable<MallUser[]> {
    return this.http.get<MallUser[]>(`${this.baseUrl}/all`);
  }

  register(user: MallUser): Observable<MallUser> {
    return this.http.post<MallUser>(`${this.baseUrl}/register`, user);
  }

  updateUser(id: number, user: MallUser): Observable<MallUser> {
    return this.http.put<MallUser>(`${this.baseUrl}/${id}`, user);
  }

  deleteUsers(ids: number[]): Observable<any> {
    return this.http.request('delete', `${this.baseUrl}/bulk-delete`, { body: ids });
  }

  setEditUser(user: MallUser | null) {
    this.editUserSource.next(user);
  }
}