import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthserviceService } from './authservice.service';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class ApiService {

  URL: string = environment.apiUrl;

  constructor(private http: HttpClient, private authservice: AuthserviceService) { }

  private getAuthHeaders(): HttpHeaders {
    const nonce = this.authservice.generateNonce();
    const stime = this.authservice.getCurrentStime();
    const signature = this.authservice.createSignature(nonce, stime, environment.signatureKey);
    return new HttpHeaders({
      'X-Nonce': nonce,
      'X-Stime': stime.toString(),
      'X-Signature': signature.toString()
    });
  }

  async post(path: any, body: any) {
    const headers = this.getAuthHeaders();
    return await this.http.post(`${this.URL}${path}`, body, { headers });
  }

  async get(path: any) {
    const headers = this.getAuthHeaders();
    return await this.http.get(`${this.URL}${path}`, { headers });
  }

  async getdown(path: any) {
    const headers = this.getAuthHeaders();
    return await this.http.get(`${this.URL}${path}`, { headers, responseType: 'blob' });
  }

}

