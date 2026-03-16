import { Component } from '@angular/core';

@Component({
  selector: 'app-email-config',
  templateUrl: './email-config.component.html',
  styleUrls: ['./email-config.component.scss']
})
export class EmailConfigComponent {
  emailUser = 'thongtinkhachhangphaply@gmail.com';
  emailPass = 'fffo qfrd zmqo hoev';
  showPass = false;
}
