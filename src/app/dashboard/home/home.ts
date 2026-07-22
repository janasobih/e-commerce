import { SubCategory } from './../sub-category/sub-category';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProductService } from '../../core/service/product-service';
import { UserService } from '../../core/service/user-service';
import { CategoryService } from '../../core/service/category-service';
import { SubCategoryService } from '../../core/service/sub-category-service';
import { ISubCategory } from '../../core/model/subCatecory.model';
import { ICategory } from '../../core/model/category.model';
import { IUser } from '../../core/model/user.model';
import { AuthService } from '../../core/service/auth-service';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  constructor(
    private prodService: ProductService,
    private userService: UserService,
    private categoryService: CategoryService,
    private subCategoryService: SubCategoryService,
    private authService: AuthService,

    private cdr: ChangeDetectorRef,
  ) {}

  name: string | null = null;

  category: ICategory[] = [];
  deletedCategory: ICategory[] = [];

  subCategory: ISubCategory[] = [];
  deletedSubCategory: ISubCategory[] = [];

  ngOnInit(): void {
    this.authService.isLogedIn().subscribe((data) => {
      this.name = data;
    });

    this.categoryService.getCategory().subscribe((res) => {
      this.category = res.category;
      this.cdr.detectChanges();
    });

    this.categoryService.getDeletedCategory().subscribe((res) => {
      this.deletedCategory = res.category;
      this.cdr.detectChanges();
    });

    this.subCategoryService.getSubCategory().subscribe((res) => {
      this.subCategory = res.subCategory;
      this.cdr.detectChanges();
    });

    this.subCategoryService.getDeletedSubCategory().subscribe((res) => {
      this.deletedSubCategory = res.subCategory;
      this.cdr.detectChanges();
    });
  }

  logout() {
    this.authService.logout();
  }
}
