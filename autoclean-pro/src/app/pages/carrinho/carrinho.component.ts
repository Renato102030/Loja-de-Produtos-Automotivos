import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { CartItem } from '../../models/cart.model';

@Component({
  selector: 'app-carrinho',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './carrinho.component.html',
  styleUrls: ['./carrinho.component.scss']
})
export class CarrinhoComponent implements OnInit {
  cartItems: CartItem[] = [];
  total: number = 0;

  constructor(
    public cartService: CartService,
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.cartItems.subscribe(items => {
      this.cartItems = items;
      this.total = this.cartService.getTotal();
    });
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity < 1) {
      this.removeItem(productId);
      return;
    }
    this.cartService.updateQuantity(productId, quantity);
  }

  removeItem(productId: string): void {
    if (confirm('Deseja remover este item do carrinho?')) {
      this.cartService.removeFromCart(productId);
    }
  }

  clearCart(): void {
    if (confirm('Deseja limpar todo o carrinho?')) {
      this.cartService.clearCart();
    }
  }

  finalizePurchase(): void {
    if (!this.authService.isLoggedIn) {
      alert('Você precisa fazer login para finalizar a compra.');
      this.router.navigate(['/login']);
      return;
    }

    if (this.cartItems.length === 0) {
      alert('Seu carrinho está vazio.');
      return;
    }

    const order = this.cartService.createOrder();
    if (order) {
      alert(`Pedido #${order.id} realizado com sucesso! Total: R$ ${order.total.toFixed(2)}`);
      this.router.navigate(['/dashboard']);
    }
  }
}
