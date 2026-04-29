import { Injectable, Injector } from '@angular/core';
import axios, { Axios } from 'axios';

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {


  async getAll() {
    return await axios.get('http://localhost:5178/api/v1/usuarios');
  }

  async getById(id: string) {
    const res = await axios.get('http://localhost:5178/api/v1/usuarios', {});
    return res;
  }

  async create(body: any = {}) {
    const res = await axios.post('http://localhost:5178/api/v1/usuarios', body, {});
    return res ? res.data : null;
  }

  async update(body: any = {}) {
    const res = await axios.put('http://localhost:5178/api/v1/usuarios', body, {});
    return res ? res.data : null;
  }

  async delete(id: string) {
    const res = await axios.delete(`http://localhost:5178/api/v1/usuarios/${id}`, {});
    return res ? res.data : null;
  }
}
