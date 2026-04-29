import { Component, Injector } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ClientesService } from '../services/clientes.service';

@Component({
  selector: 'app-clientes',
  imports: [FormsModule, CommonModule],
  templateUrl: './clientes.html',
  styleUrl: './clientes.scss',
})
export class Clientes {
  clientes: any = {
    razaoSocial: '',
    nomeFantasia: '',
    email: '',
    cnpj: '',
    logradouro: '',
    numero: '',
    bairro: '',
    cidade: '',
    uf: '',
    cep: '',
    valorCredito:'',
    quantidadeFuncionarios:'',
    dataCliente: '',
    ativo: "",
    dataCadastro: '',
    status: ''
  }
  clientesLista: any[] = [];

  constructor(DI: Injector, private clientesService: ClientesService,) { }

  async ngOnInit(): Promise<void> {
    await this.getClientes();
  }

  onCheckboxChange(event: any) {
    const valor = event.target.value;
    console.log(valor)

    if (event.target.checked) {
      this.clientes.perfil.push(valor);
    } else {
      this.clientes.perfil = this.clientes.perfil.filter(
        (item: string) => item !== valor
      );
    }
  }

  async salvarCliente() {
    const hoje = new Date();
    const dataFormatada = hoje.toISOString().split('T')[0];

    this.clientes.status = "ativo"
    this.clientes.ativo = this.clientes.ativo == "true";
    this.clientes.dataCadastro = dataFormatada;
    console.log(this.clientes);
    await this.clientesService.create(this.clientes);
    await this.getClientes();
  }

  async getClientes() {
    const res = await this.clientesService.getAll();
    this.clientesLista = [];
    this.clientesLista = res.data.data;
    console.log(this.clientesLista)
    console.log(res)
  }

  async deleteCLientes(id: string) {
    console.log(id)
    await this.clientesService.delete(id);
    await this.getClientes();
  }

  async update(currentUser: any) {
    this.clientes.id = currentUser.id
    this.clientes.razaoSocial = currentUser.razaoSocial
    this.clientes.nomeFantasia = currentUser.nomeFantasia
    this.clientes.email = currentUser.email
    this.clientes.cnpj = currentUser.cnpj
    this.clientes.logradouro = currentUser.logradouro
    this.clientes.numero = currentUser.numero
    this.clientes.bairro = currentUser.bairro
    this.clientes.cidade = currentUser.cidade
    this.clientes.cidade = currentUser.cidade
    this.clientes.uf = currentUser.uf
    this.clientes.cep = currentUser.cep
    this.clientes.valorCredito = currentUser.valorCredito
    this.clientes.quantidadeFuncionarios = currentUser.quantidadeFuncionarios
    this.clientes.dataCliente = currentUser.dataCliente
    this.clientes.ativo = currentUser.ativo
    this.clientes.dataCadastro = currentUser.dataCadastro
    this.clientes.status = currentUser.status
  }
  async atualizarClientes() {
    await this.clientesService.update(this.clientes)
    await this.getClientes();
  }
}
