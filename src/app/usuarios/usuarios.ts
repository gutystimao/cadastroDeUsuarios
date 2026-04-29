import { Component, Injector } from '@angular/core';
import { UsuariosService } from '../services/usuarios.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-usuarios',
  imports: [FormsModule, CommonModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.scss',
})
export class Usuarios {
  usuario: any = {
    nome: '',
    email: '',
    dataNascimento: '',
    idade: '',
    cidade: '',
    estado: '',
    perfil: [],
    modelodoPerfil: ''

  };
  usuariosLista: any[] = [];

  constructor(DI: Injector, private usuariosService: UsuariosService,) { }

  async ngOnInit(): Promise<void> {
    await this.getUsuarios();
  }

  onCheckboxChange(event: any) {
    const valor = event.target.value;
    console.log(valor)

    if (event.target.checked) {
      this.usuario.perfil.push(valor);
    } else {
      this.usuario.perfil = this.usuario.perfil.filter(
        (item: string) => item !== valor
      );
    }
  }

  async salvarUsuario() {
    // console.log(this.usuario);
    await this.usuariosService.create(this.usuario);
    await this.getUsuarios();
  }

  async getUsuarios() {
    const res = await this.usuariosService.getAll();
    this.usuariosLista = [];
    this.usuariosLista = res.data.data;
    console.log(this.usuariosLista)
    console.log(res)
  }

  async deleteUsuario(id: string) {
    console.log(id)
    await this.usuariosService.delete(id);
    await this.getUsuarios();
  }

  async update(currentUser: any) {
    this.usuario.id = currentUser.id
    this.usuario.nome = currentUser.nome
    this.usuario.email = currentUser.email
    this.usuario.dataNascimento = currentUser.dataNascimento
    this.usuario.idade = currentUser.idade
    this.usuario.cidade = currentUser.cidade
    this.usuario.estado = currentUser.estado
    this.usuario.permissoes = currentUser.permissoes
    this.usuario.ativo = currentUser.ativo

  }
  async atualizarUsuario() {
    await this.usuariosService.update(this.usuario)
    await this.getUsuarios();
  }
}
