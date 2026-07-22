import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ProductService } from '../../../core/service/product-service';
import { IProduct } from '../../../core/model/product.model';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CategoryService } from '../../../core/service/category-service';
import { SubCategoryService } from '../../../core/service/sub-category-service';
import { ICategory } from '../../../core/model/category.model';
import { ISubCategory } from '../../../core/model/subCatecory.model';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  constructor(private productService: ProductService) {}

  product: IProduct[] = [];

  @Input() item: IProduct | null = null;
  @Input() category!: ICategory[];
  @Input() subCategory!: ISubCategory[];

  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  productForm = new FormGroup({
    img: new FormControl(null),
    name: new FormControl(''),
    slug: new FormControl(''),
    desc: new FormControl(''),
    price: new FormControl(''),
    stock: new FormControl(''),
    category: new FormControl(''),
    subcategory: new FormControl(''),
    isActive: new FormControl(true),
    isDeleted: new FormControl(false),
    isBestSeller: new FormControl(false),
    isNewArrival: new FormControl(false),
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
      this.productForm.patchValue({
        img: file,
      });
    }
  }

  closeForm() {
    this.close.emit();
  }

  onAdd() {
    let formData = new FormData();
    formData.append('name', this.productForm.value.name!);
    formData.append('slug', this.productForm.value.slug!);
    formData.append('desc', this.productForm.value.desc!);
    formData.append('price', this.productForm.value.price!);
    formData.append('stock', this.productForm.value.stock!);
    formData.append('category', this.productForm.value.category!);
    formData.append('subcategory', this.productForm.value.subcategory!);
    formData.append('isActive', String(this.productForm.value.isActive));
    formData.append('isDeleted', String(this.productForm.value.isDeleted));
    formData.append('isBestSeller', String(this.productForm.value.isBestSeller));
    formData.append('isNewArrival', String(this.productForm.value.isNewArrival));
    if (this.productForm.value.img) {
      formData.append('img', this.productForm.value.img);
    }

    this.productService.postProduct(formData).subscribe((res) => {
      this.product = res.product;
      this.productForm.reset();
      this.saved.emit();
    });
  }

  onUpdate() {
    if (!this.item) return;

    const formData = new FormData();

    formData.append('name', this.productForm.value.name!);
    formData.append('slug', this.productForm.value.slug!);
    formData.append('desc', this.productForm.value.desc!);
    formData.append('price', this.productForm.value.price!);
    formData.append('stock', this.productForm.value.stock!);
    formData.append('category', String(this.productForm.value.category));
    formData.append('subCategory', String(this.productForm.value.subcategory));
    formData.append('isActive', String(this.productForm.value.isActive));
    formData.append('isBestSeller', String(this.productForm.value.isBestSeller));
    formData.append('isNewArrival', String(this.productForm.value.isNewArrival));
    formData.append('isDeleted', String(this.productForm.value.isDeleted));
    if (this.productForm.value.img) {
      formData.append('img', this.productForm.value.img);
    }

    this.productService.updateProduct(this.item.slug, formData).subscribe((res) => {
      this.closeForm();
    });
  }

  fillForm() {
    if (this.item) {
      this.productForm.patchValue({
        name: this.item.name,
        slug: this.item.slug,
        desc: this.item.desc,
        stock: String(this.item.stock),
        price: String(this.item.price),
        category: this.item.category.slug,
        subcategory: this.item.subcategory.slug,
        isActive: this.item.isActive,
        isDeleted: this.item.isDeleted,
        isNewArrival: this.item.isNewArrival,
        isBestSeller: this.item.isBestSeller,
        img: null,
      });
    } else {
      this.productForm.reset({
        name: '',
        slug: '',
        desc: '',
        stock: '',
        price: '',
        category: '',
        subcategory: '',
        isActive: true,
        isNewArrival: true,
        isBestSeller: true,
        isDeleted: false,
        img: null,
      });
    }
  }

  ngOnInit(): void {
    this.fillForm();
  }
}
