import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

interface EnrichDescription {
  id: number;
  empireId: string;
  name: string;
  originalDescription: string;
  recommendedDescription?: string;
  status: string;
}

@Component({
  selector: 'app-enrich-description',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './enrich-description.html',
  styleUrl: './enrich-description.css'
})
export class EnrichDescriptionComponent implements OnInit {
  items: EnrichDescription[] = [];
  searchText = '';
  private apiUrl = 'https://localhost:44384/api/enrich-description';

  constructor(private http: HttpClient, private toastr: ToastrService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    let params = new HttpParams();
    if (this.searchText) {
      params = params.set('search', this.searchText);
    }

    this.http.get<EnrichDescription[]>(this.apiUrl, { params }).subscribe({
      next: (res) => {
        this.items = res;
      },
      error: () => {
        this.toastr.error('Failed to load enrich description');
      }
    });
  }
}