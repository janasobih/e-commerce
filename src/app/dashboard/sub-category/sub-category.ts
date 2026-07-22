import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SubCategoryService } from '../../core/service/sub-category-service';
import { env } from '../../../env/env';
import { ISubCategory } from '../../core/model/subCatecory.model';
import { ReactiveFormsModule } from '@angular/forms';
import { SubCategoryCard } from './sub-category-card/sub-category-card';
import { SubCategoryForm } from './sub-category-form/sub-category-form';

@Component({
  selector: 'app-sub-category',
  imports: [ReactiveFormsModule, SubCategoryCard, SubCategoryForm],
  templateUrl: './sub-category.html',
  styleUrl: './sub-category.css',
})
export class SubCategory implements OnInit {
  constructor(
    private subCategoryService: SubCategoryService,
    private cdr: ChangeDetectorRef,
  ) {}

  staticUrl = env.staticUrl;

  subCategory: ISubCategory[] = [];

  deletedSubCategory: ISubCategory[] = [];

  selectedSubCategory: ISubCategory | null = null;

  isFormOpen = false;

  ngOnInit(): void {
    this.subCategoryService.getSubCategory().subscribe((res) => {
      this.subCategory = res.subCategory;
      this.cdr.detectChanges();
    });

    this.subCategoryService.getDeletedSubCategory().subscribe((res) => {
      this.deletedSubCategory = res.subCategory;
      this.cdr.detectChanges();
    });
  }

  onEdit(item: ISubCategory) {
    this.selectedSubCategory = item;
    this.isFormOpen = true;
  }

  openForm() {
    this.isFormOpen = true;
    this.selectedSubCategory = null;
  }

  closeForm() {
    this.isFormOpen = false;
    this.selectedSubCategory = null;
  }
}
