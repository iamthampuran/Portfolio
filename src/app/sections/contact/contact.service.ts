import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

interface SendEmailRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private apiUrl = `${environment.apiUrl}/api/SendEmail`;

  constructor(private http: HttpClient) {}

  sendEmail(request: SendEmailRequest): Observable<any> {
    return this.http.post<any>(this.apiUrl, request, { responseType: 'text' as any });
  }
}
