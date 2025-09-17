
import { Component , Input , Output,EventEmitter } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-content',
  standalone: true,
  templateUrl: './content.html',
  imports: [CurrencyPipe, RouterLink,CommonModule] // CurrencyPipe added
})
export class ContentComponent {  @Input() product: any = [];
  @Output() OnAddToCart:any = new EventEmitter<any>();


  addToCart(product: any) {
    console.log('Product added to cart from child:', product);
    this.OnAddToCart.emit(product);
  }
  
}
 
