import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/service/auth-service';
import { CartService } from '../../../core/service/cart-service';
import { ICart, ICartRes } from '../../../core/model/cart.model';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  constructor(
    private authService: AuthService,
    private cartService: CartService,
  ) {}

  name: string | null = null;
  role: string | null = null;

  cart!: ICartRes;

  ngOnInit(): void {
    this.authService.isLogedIn().subscribe((data) => {
      this.name = data;
    });

    this.role = this.authService.isUser();

    this.cartService.getCart().subscribe((data) => {
      this.cart = data;
    });
  }

  logout() {
    this.authService.logout();
  }
}
