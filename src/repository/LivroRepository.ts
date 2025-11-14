import { Livro } from "../model/Livro";

export interface LivroRepository {

    cadastrar(titulo: string, autor: string, preco: number, tamanhoMB: number): void;
    listarTodos(): void;
    atualizar(id: number, titulo: string, autor: string, preco: number, tamanhoMB: number): void;
    deletar(id: number): void;

    adicionarAoCarrinho(id: number): void;
    removerDoCarrinho(id: number): void;
    verCarrinho(): void;
    finalizarCompra(): void;
}
