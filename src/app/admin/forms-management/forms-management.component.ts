import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-forms-management',
  templateUrl: './forms-management.component.html',
  styleUrls: ['./forms-management.component.scss']
})
export class FormsManagementComponent implements OnInit {
  isLoading = true;
  forms: any[] = [];
  searchText = '';
  filterType = '';
  filterStatus = '';
  unseenCount = 0;
  searchTimeout: any;

  pagination = {
    total: 0,
    page: 1,
    limit: 20,
    totalPages: 0
  };

  formTypes = [
    { code: 'ho_chieu', label: 'Hộ chiếu' },
    { code: 'ho_chieu_duoi_14', label: 'Hộ chiếu < 14' },
    { code: 'ly_lich_tu_phap', label: 'Lý lịch tư pháp' },
    { code: 'quoc_tich_viet_nam', label: 'Quốc tịch VN' },
    { code: 'xac_nhan_thong_tin_cu_tru', label: 'Xác nhận cư trú' },
    { code: 'mien_thi_thuc', label: 'Miễn thị thực' },
    { code: 'khai_sinh_tre_nuoc_ngoai', label: 'Khai sinh' },
    { code: 'form80', label: 'Form 80' },
    { code: 'form888', label: 'Form 888' },
    { code: 'genuinestudent', label: 'Genuine Student' },
    { code: 'formvisa600', label: 'Visa 600' },
    { code: 'formgiayuyquyen', label: 'Giấy ủy quyền' },
    { code: 'formmoiquanhevochong', label: 'Vợ chồng' },
    { code: 'hotichkhaisinh', label: 'Hộ tịch khai sinh' },
    { code: 'free', label: 'Free' },
    { code: 'tours', label: 'Tours' },
    { code: 'saigon247', label: 'Saigon 247' },
  ];

  private labelMap: { [key: string]: string } = {};

  constructor(private api: ApiService, private router: Router) {
    this.formTypes.forEach(t => this.labelMap[t.code] = t.label);
  }

  async ngOnInit() {
    await this.loadForms();
    await this.loadUnseenCount();
  }

  async loadForms() {
    this.isLoading = true;
    try {
      let url = `/searchforms?page=${this.pagination.page}&limit=${this.pagination.limit}`;
      if (this.searchText) url += `&search=${encodeURIComponent(this.searchText)}`;
      if (this.filterType) url += `&posision=${this.filterType}`;
      if (this.filterStatus !== '') url += `&seen=${this.filterStatus}`;

      (await this.api.get(url)).subscribe((res: any) => {
        if (res.status === 200) {
          this.forms = res.data;
          this.pagination = res.pagination;
        }
        this.isLoading = false;
      });
    } catch (e) {
      this.isLoading = false;
    }
  }

  async loadUnseenCount() {
    try {
      (await this.api.get('/soluongcanxuly')).subscribe((v: any) => {
        this.unseenCount = v;
      });
    } catch (e) {}
  }

  onSearch() {
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.pagination.page = 1;
      this.loadForms();
    }, 400);
  }

  onFilter() {
    this.pagination.page = 1;
    this.loadForms();
  }

  goToPage(page: number) {
    if (page < 1 || page > this.pagination.totalPages) return;
    this.pagination.page = page;
    this.loadForms();
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const total = this.pagination.totalPages;
    const current = this.pagination.page;
    const start = Math.max(1, current - 2);
    const end = Math.min(total, current + 2);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }

  getLabel(code: string): string {
    return this.labelMap[code] || code;
  }

  viewDetail(id: string) {
    this.router.navigate(['/admin/forms', id]);
  }

  async toggleSeen(form: any) {
    try {
      const body = {
        id: form._id,
        name: form.name,
        title: form.title,
        content: form.content,
        posision: form.posision,
        seen: !form.seen
      };
      (await this.api.post('/handleupdate', body)).subscribe((res: any) => {
        if (res.status === 200) {
          form.seen = !form.seen;
          this.loadUnseenCount();
        }
      });
    } catch (e) {}
  }

  deleteForm(form: any) {
    Swal.fire({
      title: 'Xóa form này?',
      text: `${form.name || 'Form'} - ${this.getLabel(form.posision)}`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#E53935',
      cancelButtonColor: '#607D8B',
      confirmButtonText: 'Xóa',
      cancelButtonText: 'Hủy'
    }).then(async (result) => {
      if (result.isConfirmed) {
        (await this.api.get('/delform/' + form._id)).subscribe((res: any) => {
          if (res.status === 200) {
            Swal.fire({ title: 'Đã xóa!', icon: 'success', timer: 1500, showConfirmButton: false });
            this.loadForms();
            this.loadUnseenCount();
          }
        });
      }
    });
  }
}
