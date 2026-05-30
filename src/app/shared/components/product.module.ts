import { NgModule } from "@angular/core";
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { MatDividerModule } from "@angular/material/divider";
import { ProductDashboardComponent } from "./product-dashboard/product-dashboard.component";
import { ProductCardComponent } from "./product-card/product-card.component";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

@NgModule({
    declarations: [
        ProductDashboardComponent,
        ProductCardComponent
    ],
    imports: [
        CommonModule,
        MatCardModule,
        MatButtonModule,
        MatSnackBarModule,
        FormsModule,
        MatDividerModule
    ],
    exports: [
        ProductDashboardComponent,
    ]
})
export class ProductsModule { }