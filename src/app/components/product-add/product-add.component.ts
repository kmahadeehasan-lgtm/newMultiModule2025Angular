import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from 'src/app/models/model';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-add',
  templateUrl: './product-add.component.html',
  styleUrls: ['./product-add.component.scss']
})
export class ProductAddComponent implements OnInit {
  product!: FormGroup;
  id: any | null = null;


  constructor(private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private acRouter: ActivatedRoute

  ) { }

  ngOnInit(): void {
    this.id = this.acRouter.snapshot.paramMap.get('id');
    
    this.product = this.fb.group({
      // id: [, [Validators.required]],
      name: ['', [Validators.required]],
      price: [, [Validators.required]],
      category: ['', [Validators.required]],
      image: ['', [Validators.required]]
    });

    if (this.id) {
      // const oldProduct = this.productService.getProductById(parseInt(this.id));
      this.productService.getProductById(this.id).subscribe((value) => {
        
        // this.product.value.id = value.id;
        this.product.patchValue(value);
      });
    }
  }

  save() {
    console.log(this.product.value);
    // this.productService.addProducts(this.product.value);
    if(this.id){
      this.productService.updateProduct(this.id,this.product.value).subscribe();
    } else {
      this.productService.addProduct(this.product.value).subscribe();
    }
    this.router.navigate(['/products/list']);
  }
  
}
