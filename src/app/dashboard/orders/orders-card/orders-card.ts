import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IOrder } from '../../../core/model/order.model';
import { DatePipe, SlicePipe } from '@angular/common';

@Component({
  selector: 'app-orders-card',
  imports: [DatePipe, SlicePipe],
  templateUrl: './orders-card.html',
  styleUrl: './orders-card.css',
})
export class OrdersCard {
  @Input({ required: true }) order!: IOrder;

  @Input() staticUrl = '';

  @Input() showButtons = true;

  @Output() statusChange = new EventEmitter<string>();

  changeStatus(status: string) {
    this.statusChange.emit(status);
  }
}
