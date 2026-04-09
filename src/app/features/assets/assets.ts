import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

interface Asset {
  id: number;
  empireId: string;
  name: string;
  description: string;
  status: string;
  capability?: string;
  portfolio: string;
}

@Component({
  selector: 'app-assets',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './assets.html',
  styleUrl: './assets.css'
})
export class AssetsComponent implements OnInit {
  assets: Asset[] = [];
  searchText = '';

  private apiUrl = 'https://localhost:44384/api/assets';

  constructor(private http: HttpClient, private toastr: ToastrService) {}

  ngOnInit(): void {
    this.loadAssets();
  }

  loadAssets(): void {
    let params = new HttpParams();

    if (this.searchText) {
      params = params.set('search', this.searchText);
    }

    this.http.get<Asset[]>(this.apiUrl, { params }).subscribe({
      next: (res) => {
        this.assets = res;
      },
      error: () => {
        this.toastr.error('Failed to load assets');
      }
    });
  }

  filter(): void {
    this.loadAssets();
  }

  viewAsset(asset: Asset): void {
    alert(
      `Empire Id: ${asset.empireId}\nName: ${asset.name}\nDescription: ${asset.description}\nStatus: ${asset.status}\nCapability: ${asset.capability || '-'}\nPortfolio: ${asset.portfolio}`
    );
  }
}