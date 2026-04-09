import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment/environment';
import { User, UserCreateUpdate } from '../models/user.model/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private baseUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  getUsers(privilege = '', search = ''): Observable<User[]> {
    let params = new HttpParams();
    if (privilege) params = params.set('privilege', privilege);
    if (search) params = params.set('search', search);

    return this.http.get<User[]>(this.baseUrl, { params });
  }

  createUser(payload: UserCreateUpdate): Observable<User> {
    return this.http.post<User>(this.baseUrl, payload);
  }

  updateUser(id: number, payload: UserCreateUpdate): Observable<User> {
    return this.http.put<User>(`${this.baseUrl}/${id}`, payload);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}