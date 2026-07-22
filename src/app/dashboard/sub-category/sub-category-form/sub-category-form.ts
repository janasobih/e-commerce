import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SubCategoryService } from '../../../core/service/sub-category-service';
import { ISubCategory } from '../../../core/model/subCatecory.model';
import { CategoryService } from '../../../core/service/category-service';
import { ICategory } from '../../../core/model/category.model';

@Component({
  selector: 'app-sub-category-form',
  imports: [ReactiveFormsModule],
  templateUrl: './sub-category-form.html',
  styleUrl: './sub-category-form.css',
})
export class SubCategoryForm {
  constructor(
    private subCategoryService: SubCategoryService,
    private categoryService: CategoryService,
    private cdr: ChangeDetectorRef,
  ) {}

  @Input() item!: ISubCategory | null;

  @Output() close = new EventEmitter<void>();

  @Output() saved = new EventEmitter<void>();

  subCategory: ISubCategory[] = [];
  category!: ICategory[];

  subCategoryForm = new FormGroup({
    img: new FormControl(null),
    name: new FormControl(''),
    slug: new FormControl(''),
    category: new FormControl(''),
    isActive: new FormControl(true),
    isDeleted: new FormControl(false),
  });

  onSubmit() {
    if (this.item) {
      this.onUpdate();
    } else {
      this.onAdd();
    }
  }

  onFileChange(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.subCategoryForm.patchValue({
        img: file,
      });
    }
  }

  ngOnInit(): void {
    this.categoryService.getCategory().subscribe((res) => {
      this.category = res.category;
      this.fillForm();

      this.cdr.detectChanges();
    });
  }

  closeForm() {
    this.close.emit();
  }

  fillForm() {
    if (this.item) {
      console.log(this.item?.category);
      this.subCategoryForm.patchValue({
        name: this.item.name,
        slug: this.item.slug,
        category: this.item.category.slug,
        isActive: this.item.isActive,
        isDeleted: this.item.isDeleted,
        img: null,
      });
    } else {
      this.subCategoryForm.reset({
        name: '',
        slug: '',
        category: '',
        isActive: true,
        isDeleted: false,
        img: null,
      });
    }
  }

  onAdd() {
    let formData = new FormData();
    formData.append('name', this.subCategoryForm.value.name!);
    formData.append('slug', this.subCategoryForm.value.slug!);
    formData.append('img', this.subCategoryForm.value.img!);
    formData.append('category', String(this.subCategoryForm.value.category));
    formData.append('isActive', String(this.subCategoryForm.value.isActive));
    formData.append('isDeleted', String(this.subCategoryForm.value.isDeleted));

    return this.subCategoryService.postSubCategory(formData).subscribe((data) => {
      this.subCategory = data.subCategory;
      this.subCategoryForm.reset();
    });
  }

  onUpdate() {
    if (!this.item) return;

    const formData = new FormData();

    formData.append('name', this.subCategoryForm.value.name!);
    formData.append('slug', this.subCategoryForm.value.slug!);
    formData.append('category', String(this.subCategoryForm.value.category));
    formData.append('isActive', String(this.subCategoryForm.value.isActive));
    formData.append('isDeleted', String(this.subCategoryForm.value.isDeleted));
    if (this.subCategoryForm.value.img) {
      formData.append('img', this.subCategoryForm.value.img);
    }

    this.subCategoryService.updateSubCategory(this.item.slug, formData).subscribe((res) => {
      this.closeForm();
    });
  }
}
