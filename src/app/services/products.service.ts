import { Injectable, Injector } from '@angular/core';
import axios, { Axios } from 'axios';

@Injectable({
    providedIn: 'root',
})
export class ProductsService {
    async getAll() {
        return await axios.get('http://localhost:5178/api/v1/products');
    }
    async getById(id: string) {
        const res = await axios.get(`http://localhost:5178/api/v1/products/${id}`, {});
        return res;
    }
    async create(body: any = {}) {
        const res = await axios.post('http://localhost:5178/api/v1/products', body, {});
        console.log(res)
        return res ? res.data : null;
    }
    async update(body: any = {}) {
        const res = await axios.put('http://localhost:5178/api/v1/products', body, {});
        return res ? res.data : null;
    }
    async delete(id: string) {
        const res = await axios.delete(`http://localhost:5178/api/v1/products/${id}`, {});
        return res ? res.data : null;
    }
}