import { Component, EventEmitter, Input, Output } from '@angular/core';
import { env } from '../../../../env/env';
import { IProduct } from '../../../core/model/product.model';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  staticUrl = env.staticUrl;

  @Input() item!: IProduct;
  @Output() edit = new EventEmitter<IProduct>();

  onEdit() {
    this.edit.emit(this.item);
  }
}
