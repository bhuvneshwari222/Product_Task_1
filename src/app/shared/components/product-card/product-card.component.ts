import { Component, Input, OnInit } from '@angular/core';
import { Iproduct, ProdStatus } from '../../models/product';
import { ProductService } from '../services/product.service';
import { SnackBarService } from '../services/snackbar.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {
  @Input() getProdObj !: Iproduct;
  prodStatus = ProdStatus;
  
  constructor(
    private _prodService : ProductService,
    private _snackbar : SnackBarService
  ) { }

  ngOnInit(): void {
  }

  updateStatus(selectedProdStatus : ProdStatus){
    let updatedProd : Iproduct = {...this.getProdObj, prodStatus : selectedProdStatus}
     this._prodService.updateProduct(updatedProd)
     .subscribe({
      next: resp =>{
        this._snackbar.openSnackbar(resp.msg);
      },
      error: err =>{
        this._snackbar.openSnackbar(err.msg);
      }
     })
  }

}
