import { Component } from '@angular/core';
import { OrderForm } from '../../components/orders/order-form/order-form';

@Component({
  selector: 'app-order',
  imports: [OrderForm],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order {

}
