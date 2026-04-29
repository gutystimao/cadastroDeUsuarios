import { Component, Injector, Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsuariosService } from '../services/usuarios.service';
import { ProductsService } from '../services/products.service';
import { NgxMaskDirective } from 'ngx-mask';
// import { ProductsService } from '../products/products.service';

@Component({
  selector: 'app-products',
  imports: [FormsModule, CommonModule, NgxMaskDirective],
  templateUrl: './products.html',
  styleUrl: './products.scss',

})
export class Products {
  product: any = {
    code: '',
    type: '',
    unitOfMeasure: '',
    description: '',
    price: '',
    warehouse: '',
    stockQuantity: 0,
    batch: '',
    expirationDate: '',
    ativo: true,
    image: ''
  }

  clear() {
  this.product = {
    code: '',
    type: '',
    unitOfMeasure: '',
    description: '',
    price: '',
    warehouse: '',
    stockQuantity: 0,
    batch: '',
    expirationDate: '',
    ativo: true,
    image: ''
  };
}
  
onFileSelected(event: any) {
    const file = event.target.files[0];

    if (file) {
      this.product.image = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.product.imagePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }
   productsList: any[] = [];
    constructor(DI: Injector, private productsService: ProductsService,) { }
  
    async ngOnInit(): Promise<void> {
      await this.getProducts();
}
  onCheckboxChange(event: any) {
    const valor = event.target.value;
    console.log(valor)

    if (event.target.checked) {
      this.product.perfil.push(valor);
    } else {
      this.product.perfil = this.product.perfil.filter(
        (item: string) => item !== valor
      );
    }
  }

  async saveProducts() {

  if (typeof this.product.price === 'string') {
      this.product.price = this.product.price
      .replace('R$ ', '')
      .replace(/\./g, '')
      .replace(',', '.');
}
    console.log(this.product);
    await this.productsService.create(this.product);
    await this.getProducts();
  }

  async getProducts() {
    const res = await this.productsService.getAll();
    this.productsList = [];
    this.productsList = res.data.data;
    console.log(this.productsList)
    console.log(res)
  }

  async deleteProducts(id: string) {
    console.log(id)
    await this.productsService.delete(id);
    await this.getProducts();
  }
}
