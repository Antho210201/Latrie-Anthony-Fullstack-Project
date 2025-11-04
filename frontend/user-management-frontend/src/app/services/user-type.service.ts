import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { UserType } from "../models/user-type";

@Injectable({ providedIn: "root"})
export class UserTypeService{
   
    private apiUrl = "http://localhost:8080/api/user-types";

    constructor(private http: HttpClient){}

    getAll(): Observable<UserType[]> {
        return this.http.get<UserType[]>(this.apiUrl);
    }

    getById(id: number): Observable<UserType> {
        return this.http.get<UserType>(`${this.apiUrl}/${id}`);
    }

    save(type: UserType): Observable<UserType> {
        return type.id ? this.http.put<UserType>(`${this.apiUrl}/${type.id}`,type) : this.http.post<UserType>(this.apiUrl, type);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
    
}