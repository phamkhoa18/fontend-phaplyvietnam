import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  isLoading = true;
  stats: any = null;
  slbv: any = 0;

  private labelMap: { [key: string]: string } = {
    'ho_chieu': 'Hộ chiếu',
    'ho_chieu_duoi_14': 'Hộ chiếu < 14',
    'ly_lich_tu_phap': 'Lý lịch tư pháp',
    'quoc_tich_viet_nam': 'Quốc tịch VN',
    'xac_nhan_thong_tin_cu_tru': 'Xác nhận cư trú',
    'mien_thi_thuc': 'Miễn thị thực',
    'khai_sinh_tre_nuoc_ngoai': 'Khai sinh',
    'form80': 'Form 80',
    'form888': 'Form 888',
    'genuinestudent': 'Genuine Student',
    'formvisa600': 'Visa 600',
    'formgiayuyquyen': 'Giấy ủy quyền',
    'formmoiquanhevochong': 'Vợ chồng',
  };

  constructor(private api: ApiService) {}

  async ngOnInit() {
    await this.loadData();
  }

  async loadData() {
    try {
      (await this.api.get('/form-stats')).subscribe((res: any) => {
        if (res.status === 200) {
          this.stats = res.data;
        }
        this.isLoading = false;
      });

      (await this.api.get('/soluongbaiviet')).subscribe((v: any) => {
        this.slbv = v;
      });
    } catch (e) {
      this.isLoading = false;
    }
  }

  getLabel(code: string): string {
    return this.labelMap[code] || code;
  }

  getPercentage(count: number): number {
    if (!this.stats?.totalForms || this.stats.totalForms === 0) return 0;
    return Math.min((count / this.stats.totalForms) * 100, 100);
  }
}
