import { Component, OnInit, ViewChild } from '@angular/core';
import { Iproduct } from '../../models/product';
import { ProductService } from '../services/product.service';
import { NgForm } from '@angular/forms';
import { SnackBarService } from '../services/snackbar.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {
  prodArr !: Iproduct[];

  @ViewChild('prodForm') prodForm !: NgForm

  constructor(
    private _productService: ProductService,
    private _snackbar: SnackBarService
  ) { }

  ngOnInit(): void {
    this.getProducts()
  }

  getProducts() {
    this._productService.fetchProducts()
      .subscribe({
        next: resp => {
          this.prodArr = resp;
          console.log(resp);

        },
        error: err => {
          console.log(err);
        }
      })
  }

  onSubmitProd() {
    if (this.prodForm.valid) {
      let newProd: Iproduct = { ... this.prodForm.value, prodStatus: 'Delivered' , prodID: Date.now().toString() }
      this._productService.addProduct(newProd)
        .subscribe({
          next: resp => {
            this._snackbar.openSnackbar(resp.msg);
            this.prodForm.resetForm();
          },
          error: err => {
            this._snackbar.openSnackbar(err.msg);
          }
        })
    }
  }


}
