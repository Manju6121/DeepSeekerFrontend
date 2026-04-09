import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../app/environments/environment/environment';
import { Asset, CapacityMapping, EnrichDescription } from '../models/assest.model/assest.model';

@Injectable({
  providedIn: 'root'
})
export class AssetService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAssets(search = '', status = '', portfolio = ''): Observable<Asset[]> {
    let params = new HttpParams();
    if (search) params = params.set('search', search);
    if (status) params = params.set('status', status);
    if (portfolio) params = params.set('portfolio', portfolio);

    return this.http.get<Asset[]>(`${this.baseUrl}/assets`, { params });
  }

  getEnrichDescriptions(search = ''): Observable<EnrichDescription[]> {
    const params = search ? new HttpParams().set('search', search) : undefined;
    return this.http.get<EnrichDescription[]>(`${this.baseUrl}/enrich-description`, { params });
  }

  getCapacityMappings(search = ''): Observable<CapacityMapping[]> {
    const params = search ? new HttpParams().set('search', search) : undefined;
    return this.http.get<CapacityMapping[]>(`${this.baseUrl}/capacity-mapping`, { params });
  }
}