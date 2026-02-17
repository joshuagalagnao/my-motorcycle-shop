import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  @Output() cartUpdated = new EventEmitter<any>();

  cartCount = 0;
  totalPrice = 0;
  selectedCategory = 'All';

  products = [
  {
    name: 'Sport Bike',
    price: 250000,
    category: 'Bike',
    available: true,
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    name: 'Cruiser Bike',
    price: 300000,
    category: 'Bike',
    available: true,
    image: 'https://media.istockphoto.com/id/2198202140/photo/a-black-retro-motorcycle-stands-on-a-stand-black-motorbike.webp?a=1&b=1&s=612x612&w=0&k=20&c=05xD7pPOspEU0q1UC0cCrRKB4WGuwmnXrpMrMnR6dkY='
  },
  {
    name: 'Helmet',
    price: 3500,
    category: 'Accessories',
    available: false,
    image: 'https://images.unsplash.com/photo-1494030575520-dd03dd6aeb04?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aGVsbWV0fGVufDB8fDB8fHww'
  }
];

  addToCart(product: any) {
    if (!product.available) {
      alert("Item out of stock!");
      return;
    }

    alert(product.name + " added to cart!");

    this.cartCount++;
    this.totalPrice += product.price;

    this.cartUpdated.emit({
      count: this.cartCount,
      total: this.totalPrice
    });
  }

  filterCategory(category: string) {
    this.selectedCategory = category;
  }
}