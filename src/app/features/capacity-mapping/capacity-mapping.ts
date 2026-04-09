import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

interface CapacityMapping {
  id: number;
  empireId: string;
  name: string;
  description: string;
  originalCapability?: string;
  recommendedCapability?: string;
}

@Component({
  selector: 'app-capacity-mapping',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './capacity-mapping.html',
  styleUrl: './capacity-mapping.css'
})
export class CapacityMappingComponent implements OnInit {
  items: CapacityMapping[] = [];
  searchText = '';
  private apiUrl = 'https://localhost:44384/api/capacity-mapping';

  constructor(private http: HttpClient, private toastr: ToastrService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    let params = new HttpParams();
    if (this.searchText) {
      params = params.set('search', this.searchText);
    }

    this.http.get<CapacityMapping[]>(this.apiUrl, { params }).subscribe({
      next: (res) => {
        this.items = res;
      },
      error: () => {
        this.toastr.error('Failed to load capacity mapping');
      }
    });
  }
}