import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { env } from '../../../../env/env';
import { ISubCategory } from '../../../core/model/subCatecory.model';
import { ICategory } from '../../../core/model/category.model';
import { CategoryService } from '../../../core/service/category-service';

@Component({
  selector: 'app-sub-category-card',
  imports: [],
  templateUrl: './sub-category-card.html',
  styleUrl: './sub-category-card.css',
})
export class SubCategoryCard {
  constructor(
    private categoryService: CategoryService,
    private cdr: ChangeDetectorRef,
  ) {}

  staticUrl = env.staticUrl;

  @Input() item!: ISubCategory;
  @Output() edit = new EventEmitter<ISubCategory>();

  onEdit() {
    this.edit.emit(this.item);
  }

  category!: ICategory[];

  ngOnInit(): void {
    this.categoryService.getCategory().subscribe((res) => {
      this.category = res.category;

      this.cdr.detectChanges();
    });
  }
}
