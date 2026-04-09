import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

interface ReportSummary {
  totalAssets: number;
  totalUsers: number;
  adminCount: number;
  privilegedUserCount: number;
  reportViewerCount: number;
  roleSettingCount: number;
  operationalAssets: number;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class ReportsComponent implements OnInit {
  summary?: ReportSummary;
  private apiUrl = 'https://localhost:44384/api/reports/summary';

  constructor(private http: HttpClient, private toastr: ToastrService) {}

  ngOnInit(): void {
    this.http.get<ReportSummary>(this.apiUrl).subscribe({
      next: (res) => {
        this.summary = res;
      },
      error: () => {
        this.toastr.error('Failed to load reports');
      }
    });
  }
}