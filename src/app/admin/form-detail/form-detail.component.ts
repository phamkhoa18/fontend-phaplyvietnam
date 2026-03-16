import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-form-detail',
  templateUrl: './form-detail.component.html',
  styleUrls: ['./form-detail.component.scss']
})
export class FormDetailComponent implements OnInit {
  isLoading = true;
  form: any = null;
  formLabel = '';
  apiUrl = environment.apiUrl;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: ApiService
  ) {}

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      await this.loadForm(id);
    } else {
      this.isLoading = false;
    }
  }

  async loadForm(id: string) {
    try {
      (await this.api.get('/getform/' + id)).subscribe((res: any) => {
        if (res.status === 200) {
          this.form = res.data;
          this.formLabel = res.label;
        }
        this.isLoading = false;
      });
    } catch (e) {
      this.isLoading = false;
    }
  }

  async toggleSeen() {
    if (!this.form) return;
    try {
      const body = {
        id: this.form._id,
        name: this.form.name,
        title: this.form.title,
        content: this.form.content,
        posision: this.form.posision,
        seen: !this.form.seen
      };
      (await this.api.post('/handleupdate', body)).subscribe((res: any) => {
        if (res.status === 200) {
          this.form.seen = !this.form.seen;
        }
      });
    } catch (e) {}
  }

  isObject(item: any): boolean {
    return item !== null && typeof item === 'object' && !Array.isArray(item);
  }

  getKeys(obj: any): string[] {
    return Object.keys(obj);
  }

  goBack() {
    this.router.navigate(['/admin/forms']);
  }
}
