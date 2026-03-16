import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
  pageTitle = 'Dashboard';
  unseenCount = 0;

  private routeTitles: { [key: string]: string } = {
    'home': 'Dashboard',
    'forms': 'Quản lý Form',
    'menu': 'Quản lý Menu',
    'category': 'Danh mục',
    'news': 'Tin tức',
    'typesnews': 'Loại tin tức',
    'sliders': 'Slider',
    'pdfs': 'Quản lý PDF',
    'partner': 'Đối tác',
    'settings': 'Cài đặt chung',
    'email-config': 'Cấu hình Email',
  };

  constructor(private router: Router, private api: ApiService) {}

  ngOnInit(): void {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      const url = event.urlAfterRedirects || event.url;
      const segment = url.split('/').pop()?.split('?')[0] || 'home';
      this.pageTitle = this.routeTitles[segment] || 'Quản trị';
    });

    this.loadUnseenCount();
  }

  async loadUnseenCount() {
    try {
      (await this.api.get('/soluongcanxuly')).subscribe((v: any) => {
        this.unseenCount = v;
      });
    } catch (e) {}
  }

  logout() {
    sessionStorage.removeItem('user');
    this.router.navigate(['/auth']);
  }
}
