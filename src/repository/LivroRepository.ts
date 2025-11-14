import { Livro } from "../model/Livro";

export interface LivroRepository {

    // CRUD de Livros
    cadastrar(livro: Livro): void;
    listarTodos(): void;
    procurarPorId(id: number): void;
    atualizar(livro: Livro): void;
    deletar(id: number): void;

    // Métodos do Carrinho
    adicionarAoCarrinho(id: number): void;
    removerDoCarrinho(id: number): void;
    verCarrinho(): void;
    finalizarCompra(): void;
}
