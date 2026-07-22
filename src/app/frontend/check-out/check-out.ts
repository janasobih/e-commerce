import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { OrderService } from '../../core/service/order-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CartService } from '../../core/service/cart-service';
import { env } from '../../../env/env';

@Component({
  selector: 'app-check-out',
  imports: [ReactiveFormsModule],
  templateUrl: './check-out.html',
  styleUrl: './check-out.css',
})
export class CheckOut implements OnInit {
  constructor(
    private orderService: OrderService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef,
  ) {}

  cart: any;
  staticUrl = env.staticUrl;

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartService.getCart().subscribe({
      next: (res) => {
        this.cart = res;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  checkoutForm = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]),
    country: new FormControl('', Validators.required),
    city: new FormControl('', Validators.required),
    street: new FormControl('', Validators.required),
  });

  onSubmit() {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    const orderData = {
      shippingAddress: {
        fullName: this.checkoutForm.value.fullName,
        phone: this.checkoutForm.value.phone,
        country: this.checkoutForm.value.country,
        city: this.checkoutForm.value.city,
        street: this.checkoutForm.value.street,
      },
    };

    this.orderService.createOrder(orderData).subscribe({
      next: (res) => {
        console.log(res);
        alert('Order created successfully');
        this.loadCart();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
