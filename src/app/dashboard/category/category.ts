import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CategoryService } from '../../core/service/category-service';
import { ICategory } from '../../core/model/category.model';
import { env } from '../../../env/env';

@Component({
  selector: 'app-category',
  imports: [ReactiveFormsModule],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category {
  constructor(
    private categoryService: CategoryService,
    private cdr: ChangeDetectorRef,
  ) {}

  staticUrl = env.staticUrl;

  category: ICategory[] = [];

  deletedCategory: ICategory[] = [];

  selectedCategory: ICategory | null = null;
  isEditModalOpen = false;

  categoryForm = new FormGroup({
    img: new FormControl(null),
    name: new FormControl(''),
    slug: new FormControl(''),
    isActive: new FormControl(true),
    isDeleted: new FormControl(false),
  });

  ngOnInit(): void {
    this.categoryService.getCategory().subscribe((res) => {
      this.category = res.category;
      this.cdr.detectChanges();
    });

    this.categoryService.getDeletedCategory().subscribe((res) => {
      this.deletedCategory = res.category;
      this.cdr.detectChanges();
    });
  }

  onSubmit() {
    let formData = new FormData();
    formData.append('name', this.categoryForm.value.name!);
    formData.append('slug', this.categoryForm.value.slug!);
    formData.append('img', this.categoryForm.value.img!);
    formData.append('isActive', String(this.categoryForm.value.isActive));
    formData.append('isDeleted', String(this.categoryForm.value.isDeleted));

    return this.categoryService.postCategory(formData).subscribe((data) => {
      this.category = data.category;
      this.categoryForm.reset();
    });
  }

  onFileChange(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.categoryForm.patchValue({
        img: file,
      });
    }
  }

  onDelete(slug: string) {
    const formData = new FormData();

    formData.append('isDeleted', 'true');

    this.categoryService.updateCategory(slug, formData).subscribe((res) => {
      this.category = this.category.filter((item) => item.slug !== slug);

      this.deletedCategory.push(res);
    });
  }

  onUnDelete(slug: string) {
    const formData = new FormData();

    formData.append('isDeleted', 'false');

    this.categoryService.updateCategory(slug, formData).subscribe((res) => {
      this.category = this.deletedCategory.filter((item) => item.slug !== slug);

      this.category.push(res);
    });
  }

  onEdit(item: ICategory) {
    this.selectedCategory = item;
    this.isEditModalOpen = true;

    this.categoryForm.patchValue({
      name: item.name,
      slug: item.slug,
      isActive: item.isActive,
      isDeleted: item.isDeleted,
      img: null,
    });
  }

  closeEditModal() {
    this.isEditModalOpen = false;
    this.selectedCategory = null;
  }

  onUpdate() {
    if (!this.selectedCategory) return;

    const formData = new FormData();

    formData.append('name', this.categoryForm.value.name!);
    formData.append('slug', this.categoryForm.value.slug!);
    formData.append('isActive', String(this.categoryForm.value.isActive));

    formData.append('isDeleted', String(this.categoryForm.value.isDeleted));

    if (this.categoryForm.value.img) {
      formData.append('img', this.categoryForm.value.img);
    }

    this.categoryService.updateCategory(this.selectedCategory.slug, formData).subscribe((res) => {
      const index = this.category.findIndex((item) => item.slug === this.selectedCategory?.slug);

      if (index !== -1) {
        this.category[index] = res;
      }

      this.closeEditModal();
    });
  }
}
