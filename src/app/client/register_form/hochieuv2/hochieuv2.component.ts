import { Component, EventEmitter, OnInit, Output, QueryList, ViewChildren } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DropdownFilterOptions } from 'primeng/dropdown';
import { ApiService } from 'src/app/services/api.service';
import { FileUploadModule } from 'primeng/fileupload';
import { MessageService } from 'primeng/api';
import { DataService } from 'src/app/services/data.service';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-hochieuv2',
  templateUrl: './hochieuv2.component.html',
  styleUrls: ['./hochieuv2.component.scss'],
  providers: [MessageService]
})
export class Hochieuv2Component {
form80: any ;
  date: Date[] | undefined;
  placeholder: String = 'Nhập dữ liệu';
  isNext: boolean = false ;

  selectedFiles: File[] = [];
  fileError: string | undefined;
  isUploading: boolean = false;
  uploadProgress: number = 0;

  // Cấu hình nén ảnh
  readonly MAX_IMAGE_WIDTH = 1920;
  readonly MAX_IMAGE_HEIGHT = 1920;
  readonly IMAGE_QUALITY = 0.7; // 70% quality JPEG
  readonly MAX_FILE_SIZE_MB = 5; // 5MB mỗi file sau khi nén

  tooltipOptions = {
    showDelay: 150,
    autoHide: false,
    tooltipEvent: 'hover',
    tooltipPosition: 'center'
};


  listdenghi : any = [
    {name : 'Cấp hộ chiếu có gắn chíp điện tử'},
    {name : "Cấp hộ chiếu không gắn chíp điện tử"},
  ]

  public hochieu: any ;
  uploadedFiles: any[] = [];




  constructor(
    private fb: FormBuilder ,
    public api : ApiService ,
    private mess : MessageService,
    private data : DataService,
    private title : Title
  ) {

      this.hochieu = this.fb.group({
            firstname : new FormControl('' , Validators.required ) ,
            lastname : new FormControl('' , Validators.required ) ,
            gender : new FormControl('Nam') ,
            date: new FormControl('' , Validators.required),
            date_address : new FormControl(''),
            cmnd : new FormControl('' ) ,
            cmnd_day : new FormControl(''),
            nation : new FormControl('' ) ,
            religion : new FormControl('' ) ,
            phone : new FormControl(''  , Validators.required) ,
            address_foreign : new FormControl(''),
            address_vn : new FormControl(''),
            job : new FormControl(''),
            address_organ : new FormControl(''),
            name_dad : new FormControl(''),
            date_dad : new FormControl('' ),
            date_mother : new FormControl('' ),
            name_mother : new FormControl(''),
            name_chong_vo : new FormControl('' ),
            date_cv : new FormControl('' ),
            passport : new FormControl(''),
            day_pp : new FormControl(''),
            de_nghi : new FormControl('Cấp hộ chiếu có gắn chíp điện tử' , Validators.required),
            address_single : new FormControl('New South Wales' , Validators.required),
            day_address_single : new FormControl('' ),
            date_ngay_now : new FormControl(''),
            date_thang_now : new FormControl(''),
            date_nam_now : new FormControl(''),
          });

      this.title.setTitle('Tờ khai hộ chiếu');
  }


  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
  }

  onSelect(event: any) {
    this.selectedFiles = event.currentFiles;
  }


  onUpload(event: any) {
    for(let file of event.files) {
        this.uploadedFiles.push(file);
    }

    this.mess.add({severity: 'info', summary: 'File Uploaded', detail: ''});
}


  // =============================================
  // NÉN ẢNH TRƯỚC KHI UPLOAD
  // =============================================

  /**
   * Kiểm tra file có phải là ảnh không
   */
  isImageFile(file: File): boolean {
    return file.type.startsWith('image/');
  }

  /**
   * Nén 1 ảnh bằng Canvas API
   * - Resize về max 1920x1920
   * - Chuyển sang JPEG chất lượng 70%
   * - Giảm ~80-90% kích thước
   */
  compressImage(file: File): Promise<File> {
    return new Promise((resolve, reject) => {
      // Nếu file đã nhỏ hơn 500KB thì không cần nén
      if (file.size < 500 * 1024) {
        resolve(file);
        return;
      }

      const reader = new FileReader();
      reader.onload = (event: any) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Tính toán kích thước mới, giữ tỷ lệ
          if (width > this.MAX_IMAGE_WIDTH || height > this.MAX_IMAGE_HEIGHT) {
            const ratio = Math.min(
              this.MAX_IMAGE_WIDTH / width,
              this.MAX_IMAGE_HEIGHT / height
            );
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(file); // Fallback: trả file gốc nếu lỗi
            return;
          }

          // Vẽ ảnh lên canvas với kích thước mới
          ctx.drawImage(img, 0, 0, width, height);

          // Chuyển canvas thành blob JPEG
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                resolve(file);
                return;
              }

              // Tạo File mới từ blob đã nén
              const compressedFileName = file.name.replace(
                /\.(png|bmp|tiff|gif|webp)$/i,
                '.jpg'
              );
              const compressedFile = new File(
                [blob],
                compressedFileName.endsWith('.jpg') || compressedFileName.endsWith('.jpeg')
                  ? compressedFileName
                  : file.name.replace(/\.[^.]+$/, '.jpg'),
                {
                  type: 'image/jpeg',
                  lastModified: Date.now(),
                }
              );

              console.log(
                `📸 Nén ảnh: ${file.name} | ${(file.size / 1024 / 1024).toFixed(2)}MB → ${(compressedFile.size / 1024 / 1024).toFixed(2)}MB (giảm ${Math.round((1 - compressedFile.size / file.size) * 100)}%)`
              );

              resolve(compressedFile);
            },
            'image/jpeg',
            this.IMAGE_QUALITY
          );
        };
        img.onerror = () => resolve(file); // Fallback nếu ảnh lỗi
        img.src = event.target.result;
      };
      reader.onerror = () => resolve(file); // Fallback nếu đọc lỗi
      reader.readAsDataURL(file);
    });
  }

  /**
   * Nén tất cả ảnh trong danh sách file
   * File không phải ảnh (PDF, docx, etc.) giữ nguyên
   */
  async compressAllFiles(files: File[]): Promise<File[]> {
    const compressedFiles: File[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      this.uploadProgress = Math.round(((i) / files.length) * 30); // 0-30% cho quá trình nén

      if (this.isImageFile(file)) {
        try {
          const compressed = await this.compressImage(file);
          compressedFiles.push(compressed);
        } catch (error) {
          console.warn(`⚠️ Không thể nén ${file.name}, giữ file gốc`, error);
          compressedFiles.push(file);
        }
      } else {
        // File không phải ảnh → giữ nguyên
        compressedFiles.push(file);
      }
    }

    return compressedFiles;
  }



  customFilterFunction(event: KeyboardEvent, options: DropdownFilterOptions) {
      options.filter(event);
  }

  nextStep(section: string) {
    const sectionGroup = this.form80.get(section) as FormGroup;
    if (sectionGroup && sectionGroup.valid) {
      // Sau đó gọi emit để chuyển sang bước tiếp theo
      this.isNext = true ;
    } else {
      this.isNext = false ;
      this.markSectionAsTouched(sectionGroup);
    }
  }

  markSectionAsTouched(sectionGroup: FormGroup) {
    Object.keys(sectionGroup.controls).forEach(controlName => {
      const control = sectionGroup.get( [controlName] );
      if (control instanceof FormControl) {
        control.markAsTouched();
      } else if (control instanceof FormGroup) {
        this.markSectionAsTouched(control);
      }
    });
  }

  getErrorMessage(controlName: string): string {
    const control = this.hochieu.get(controlName);
    if (control && control.touched) {
      if (control.hasError('required')) {
        return 'Vui lòng không để trống';
      }
      if (control.hasError('email')) {
        return 'Please enter a valid email address.';
      }
      if (control.hasError('minlength')) {
        const minLength = control.errors?.['minlength'].requiredLength;
        return `Minimum length is ${minLength} characters.`;
      }
      if (control.hasError('maxlength')) {
        const maxLength = control.errors?.['maxlength'].requiredLength;
        return `Maximum length is ${maxLength} characters.`;
      }
      if (control.hasError('pattern')) {
        return 'Invalid format.';
      }
    }
    return '';
  }

  toDateFormat(value : any) {
    if (!value) return '';
    
    let date: Date;
    
    // Nếu value đã là Date object
    if (value instanceof Date) {
      date = value;
    } else if (typeof value === 'string') {
      // Nếu là string, parse theo format dd/mm/yyyy hoặc ISO string
      if (value.includes('/')) {
        // Format dd/mm/yyyy
        const parts = value.split('/');
        if (parts.length === 3) {
          const day = parseInt(parts[0], 10);
          const month = parseInt(parts[1], 10) - 1; // Month is 0-indexed
          const year = parseInt(parts[2], 10);
          date = new Date(year, month, day);
        } else {
          date = new Date(value);
        }
      } else {
        // ISO string hoặc format khác
        date = new Date(value);
      }
    } else {
      date = new Date(value);
    }
    
    if (isNaN(date.getTime())) return value.toString(); // nếu không hợp lệ thì trả lại nguyên
    
    // Sử dụng local date (không phải UTC) để tránh bị thụt ngày
    // PrimeNG calendar trả về Date object với local time, nên dùng getDate() thay vì getUTCDate()
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }

  formatDateToVN(dateInput: string | Date): string {
    const date = new Date(dateInput);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Tháng bắt đầu từ 0
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  } 

  formatDateToVietnamese(dateStr: string): string {
    const [day, month, year] = dateStr.split('/');
    return `${day} tháng ${month} năm ${year}`;
  }


  showWarn() {
    this.mess.add({ severity: 'error', summary: 'Error' , detail: 'Không đủ thông tin, vui lòng kiểm tra lại' , key: 'br', life: 3000 });
  }


// Trả về chỉ năm từ chuỗi "dd/mm/yyyy"
extractYear(dateString: string): number | null {
  if (!dateString) return null;
  const parts = dateString.split('/');
  return parts.length === 3 ? parseInt(parts[2], 10) : null;
}

  /**
   * Gửi FormData với retry logic (thử lại tối đa 3 lần)
   */
  async submitWithRetry(formData: FormData, maxRetries: number = 3): Promise<any> {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`🔄 Đang gửi... (lần ${attempt}/${maxRetries})`);
        this.uploadProgress = 30 + Math.round((attempt / maxRetries) * 60); // 30-90%

        const result = await new Promise<any>((resolve, reject) => {
          this.api.post('/addform', formData).then(obs => {
            obs.subscribe({
              next: (v: any) => resolve(v),
              error: (err: any) => reject(err)
            });
          });
        });

        this.uploadProgress = 100;
        return result;
      } catch (error: any) {
        console.error(`❌ Lần ${attempt} thất bại:`, error);

        if (attempt === maxRetries) {
          throw error; // Hết số lần thử
        }

        // Chờ trước khi thử lại (exponential backoff)
        const waitTime = Math.pow(2, attempt) * 1000; // 2s, 4s, 8s
        console.log(`⏳ Chờ ${waitTime / 1000}s rồi thử lại...`);
        await new Promise(resolve => setTimeout(resolve, waitTime));
      }
    }
  }

  async submit() {
    if (this.hochieu.valid) {
      // Ngăn double-click
      if (this.isUploading) return;
      this.isUploading = true;
      this.uploadProgress = 0;

      try {
        var contentObject: any = this.hochieu.value;
            var fullname : any ;
            if (this.hochieu.value.firstname && this.hochieu.value.lastname) {
              fullname = this.hochieu.value.firstname.concat(this.hochieu.value.lastname);
              // Use the fullname variable as needed
            } else {
              fullname = this.hochieu.value.lastname ;
            }
            
            if(this.hochieu.value.cmnd != '') {
                const trimarray = this.hochieu.value.cmnd ;
                const arraycmnd = trimarray.split('');
                contentObject.cmnd = arraycmnd;
            }


            const date = new Date(Date.now()) ;

            this.hochieu.value.date_ngay_now = date.getDate().toString() ;
            this.hochieu.value.date_nam_now = date.getFullYear().toString() ;
            this.hochieu.value.date_thang_now = (date.getMonth() + 1).toString() ;

            const validDates = [
              'date' ,
              'cmnd_day',
              'day_pp',
              'day_address_single',
          ];

          const formattedValues = { ...this.hochieu.value };

          for (const field of validDates) {
            if (formattedValues[field]) {
                formattedValues[field] = this.toDateFormat(formattedValues[field]);
            }
          }

          // Xử lý các trường năm sinh (date_dad, date_mother, date_cv) - chúng là number input
          // Chuyển đổi sang string nếu có giá trị
          if (formattedValues.date_dad !== null && formattedValues.date_dad !== undefined && formattedValues.date_dad !== '') {
            formattedValues.date_dad = formattedValues.date_dad.toString();
          }
          if (formattedValues.date_mother !== null && formattedValues.date_mother !== undefined && formattedValues.date_mother !== '') {
            formattedValues.date_mother = formattedValues.date_mother.toString();
          }
          if (formattedValues.date_cv !== null && formattedValues.date_cv !== undefined && formattedValues.date_cv !== '') {
            formattedValues.date_cv = formattedValues.date_cv.toString();
          }

           if (formattedValues.date) {
            const objectVN = this.formatDateToVietnamese(formattedValues.date);
            formattedValues.date = objectVN; // Gán vào trường mới, tránh ghi đè nếu cần giữ lại
          }

          const arraycontent = [];
          arraycontent.push(formattedValues);

            const data = new FormData() ;
            data.append('name' , fullname) ;
            data.append('title' , 'Đăng ký hộ chiếu') ;
            data.append('content' , JSON.stringify(arraycontent));
            data.append('posision' , "ho_chieu");

            // ⚡ NÉN ẢNH TRƯỚC KHI APPEND VÀO FormData
            if (this.selectedFiles.length > 0) {
              console.log('🔄 Đang nén ảnh trước khi upload...');
              const compressedFiles = await this.compressAllFiles(this.selectedFiles);

              // Log tổng dung lượng trước và sau nén
              const originalSize = this.selectedFiles.reduce((sum, f) => sum + f.size, 0);
              const compressedSize = compressedFiles.reduce((sum, f) => sum + f.size, 0);
              console.log(
                `📊 Tổng: ${(originalSize / 1024 / 1024).toFixed(2)}MB → ${(compressedSize / 1024 / 1024).toFixed(2)}MB (giảm ${Math.round((1 - compressedSize / originalSize) * 100)}%)`
              );

              for (const image of compressedFiles) {
                data.append('images', image);
              }
            }

            // 🔄 Gửi với retry logic
            const v = await this.submitWithRetry(data);

            if (v.status == 200) {
              this.data.notification('Thông tin gửi lên đã thành công', 'Cảm ơn bạn , chúng tôi sẽ hỗ trợ bạn nhanh nhất !', 'success', v.filename, 'output_docx');
              console.log(v.filename);
              this.resetForm();
              this.selectedFiles = [];
              this.uploadedFiles = [];
            } else {
              this.data.notification('Thông tin gửi lên đã thất bại', 'Bạn hãy kiểm tra lại xem mạng có ổn định chưa !', 'error', '', '');
            }

      } catch (error: any) {
        console.error('❌ Upload thất bại hoàn toàn:', error);

        // Hiển thị thông báo lỗi chi tiết
        let errorMessage = 'Bạn hãy kiểm tra lại xem mạng có ổn định chưa !';
        if (error?.status === 413) {
          errorMessage = 'File quá lớn. Vui lòng chọn file nhỏ hơn hoặc ít file hơn.';
        } else if (error?.status === 0) {
          errorMessage = 'Không thể kết nối tới server. Vui lòng kiểm tra mạng.';
        }

        this.data.notification(
          'Thông tin gửi lên đã thất bại',
          errorMessage,
          'error', '', ''
        );
      } finally {
        this.isUploading = false;
        this.uploadProgress = 0;
      }
    }
     else {
      this.showWarn() ;
      this.hochieu.markAllAsTouched();
    }
  }

  resetForm(): void {
    this.hochieu.reset();
    this.selectedFiles = [];
    this.uploadedFiles = [];
  }
}

