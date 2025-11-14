import { Livro } from "./Livro";

export class LivroDigital extends Livro {
    constructor(id: number, titulo: string, autor: string, preco: number, private tamanhoMB: number) {
        super(id, titulo, autor, preco);
    }

    public getTamanhoMB(): number { return this.tamanhoMB; }
    public setTamanhoMB(tamanhoMB: number): void { this.tamanhoMB = tamanhoMB; }

    public visualizar(): void {
        console.log(`${this.getId()} - ${this.getTitulo()} - ${this.getAutor()} - R$${this.getPreco()} - Tamanho: ${this.tamanhoMB}MB`);
    }
}
