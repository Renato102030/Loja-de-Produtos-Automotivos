import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { Order, ORDER_STATUS } from '../../models/cart.model';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  userOrders: Order[] = [];
  orderStatus = ORDER_STATUS;

  constructor(
    private authService: AuthService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.currentUserValue;
    this.loadUserOrders();
  }

  loadUserOrders(): void {
    if (this.currentUser) {
      const allOrders = this.cartService.getOrders();
      this.userOrders = allOrders
        .filter(order => order.userId === this.currentUser!.id)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  }

  getStatusLabel(status: string): string {
    const statusObj = this.orderStatus.find(s => s.value === status);
    return statusObj ? statusObj.label : status;
  }

  getStatusClass(status: string): string {
    const classes: { [key: string]: string } = {
      'em_separacao': 'status-pending',
      'enviado': 'status-shipped',
      'entregue': 'status-delivered',
      'cancelado': 'status-cancelled'
    };
    return classes[status] || '';
  }

  getTotalSpent(): number {
    return this.userOrders
      .filter(order => order.status !== 'cancelado')
      .reduce((total, order) => total + order.total, 0);
  }
}
