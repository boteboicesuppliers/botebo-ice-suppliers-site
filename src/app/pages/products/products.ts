import { Component } from '@angular/core';
import { ProductList } from '../../components/products/product-list/product-list';

@Component({
  selector: 'app-products',
  imports: [ProductList],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {

}
