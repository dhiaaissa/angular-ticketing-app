import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ticket, User, Comment, Category, Department, Tag, Attachment } from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class TicketService {
    private apiUrl = 'https://localhost:44348/api/Tickets';

    constructor(private http: HttpClient) { }

    getTickets(): Observable<Ticket[]> {
        return this.http.get<Ticket[]>(this.apiUrl);
    }

    getTicket(id: string): Observable<Ticket> {
        return this.http.get<Ticket>(`${this.apiUrl}/${id}`);
    }

    createTicket(ticket: Partial<Ticket>): Observable<Ticket> {
        return this.http.post<Ticket>(this.apiUrl, ticket);
    }

    updateTicket(id: string, ticket: Partial<Ticket>): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, ticket);
    }

    deleteTicket(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private apiUrl = 'https://localhost:44348/api/Users';

    constructor(private http: HttpClient) { }

    getUsers(): Observable<User[]> {
        return this.http.get<User[]>(this.apiUrl);
    }

    getUser(id: string): Observable<User> {
        return this.http.get<User>(`${this.apiUrl}/${id}`);
    }

    createUser(user: Partial<User>): Observable<User> {
        return this.http.post<User>(this.apiUrl, user);
    }

    updateUser(id: string, user: Partial<User>): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, user);
    }

    deleteUser(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}

@Injectable({
    providedIn: 'root'
})
export class CommentService {
    private apiUrl = 'https://localhost:44348/api/Comments';

    constructor(private http: HttpClient) { }

    getComments(): Observable<Comment[]> {
        return this.http.get<Comment[]>(this.apiUrl);
    }

    getComment(id: string): Observable<Comment> {
        return this.http.get<Comment>(`${this.apiUrl}/${id}`);
    }

    addComment(comment: Partial<Comment>): Observable<Comment> {
        return this.http.post<Comment>(this.apiUrl, comment);
    }

    editComment(id: string, comment: Partial<Comment>): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, comment);
    }

    deleteComment(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}

@Injectable({
    providedIn: 'root'
})
export class CategoryService {
    private apiUrl = 'https://localhost:44348/api/Categories';
    constructor(private http: HttpClient) { }
    getCategories(): Observable<Category[]> {
        return this.http.get<Category[]>(this.apiUrl);
    }
}

@Injectable({
    providedIn: 'root'
})
export class DepartmentService {
    private apiUrl = 'https://localhost:44348/api/Departments';
    constructor(private http: HttpClient) { }
    getDepartments(): Observable<Department[]> {
        return this.http.get<Department[]>(this.apiUrl);
    }
}
