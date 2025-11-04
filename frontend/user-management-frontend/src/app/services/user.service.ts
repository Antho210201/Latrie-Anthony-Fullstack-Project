import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { User } from "../models/user";

@Injectable({ providedIn: "root"})
export class UserService {

    private apiUrl = "http://localhost:8080/api/users";

    constructor(private http: HttpClient) {}

    getAll(): Observable<User[]> {
        return this.http.get<User[]>(this.apiUrl);
    }

    getById(id: number): Observable<User>{
        return this.http.get<User>(`${this.apiUrl}/${id}`);
    }

    save(user: User): Observable<User> {
        return user.id ? this.http.put<User>(`${this.apiUrl}/${user.id}`,user) : this.http.post<User>(this.apiUrl,user);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}