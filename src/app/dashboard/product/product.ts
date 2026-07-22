import { IProduct } from './../../core/model/product.model';
import { ChangeDetectorRef, Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ProductForm } from './product-form/product-form';
import { env } from '../../../env/env';
import { ProductCard } from './product-card/product-card';
import { ProductService } from '../../core/service/product-service';
import { CategoryService } from '../../core/service/category-service';
import { SubCategoryService } from '../../core/service/sub-category-service';
import { ICategory } from '../../core/model/category.model';
import { ISubCategory } from '../../core/model/subCatecory.model';

@Component({
  selector: 'app-product',
  imports: [ReactiveFormsModule, ProductForm, ProductCard],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private subCategoryService: SubCategoryService,
    private cdr: ChangeDetectorRef,
  ) {}
  staticUrl = env.staticUrl;

  products: IProduct[] = [];
  deletedProducts: IProduct[] = [];
  category!: ICategory[];
  subCategory!: ISubCategory[];
  selectedProduct: IProduct | null = null;
  isFormOpen = false;

  onEdit(item: IProduct) {
    this.selectedProduct = item;
    this.isFormOpen = true;
  }

  openForm() {
    this.isFormOpen = true;
    this.selectedProduct = null;
  }

  closeForm() {
    this.isFormOpen = false;
    this.selectedProduct = null;
  }

  ngOnInit(): void {
    this.productService.getAllProduct().subscribe((res) => {
      this.products = res.product;
      this.cdr.detectChanges();
    });

    this.productService.getDeletedProduct().subscribe((res) => {
      this.deletedProducts = res.product;
      this.cdr.detectChanges();
    });

    this.categoryService.getCategory().subscribe((res) => {
      this.category = res.category;
      this.cdr.detectChanges();
    });

    this.subCategoryService.getSubCategory().subscribe((res) => {
      this.subCategory = res.subCategory;
      this.cdr.detectChanges();
    });
  }
}
