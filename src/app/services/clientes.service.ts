import { Injectable, Injector } from '@angular/core';
import axios, { Axios } from 'axios';

@Injectable({
    providedIn: 'root',
})
export class ClientesService {
    async getAll() {
        return await axios.get('http://localhost:5178/api/v1/clientes');
    }
    async getById(id: string) {
        const res = await axios.get(`http://localhost:5178/api/v1/clientes/${id}`, {});
        return res;
    }
    async create(body: any = {}) {
        const res = await axios.post('http://localhost:5178/api/v1/clientes', body, {});
        console.log(res)
        return res ? res.data : null;
    }
    async update(body: any = {}) {
        const res = await axios.put('http://localhost:5178/api/v1/clientes', body, {});
        return res ? res.data : null;
    }
    async delete(id: string) {
        const res = await axios.delete(`http://localhost:5178/api/v1/clientes/${id}`, {});
        return res ? res.data : null;
    }
}