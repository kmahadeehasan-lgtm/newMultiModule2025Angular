import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from 'src/app/models/model';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.scss']
})
export class ProductDetailsComponent implements OnInit {

  id: any | null = null;
  product!: Product | undefined;
  constructor(private route: ActivatedRoute, private productService: ProductService ){}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if(this.id)  {
      this.productService.getProductById(this.id).subscribe((value) => {this.product = value});
    }
  }


 

}
