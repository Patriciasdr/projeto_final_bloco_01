import { LivroRepository } from "../repository/LivroRepository";
import { LivroDigital } from "../model/LivroDigital";

export class LivroController implements LivroRepository {

    private listaLivros: Array<LivroDigital> = [];
    private carrinho: Array<LivroDigital> = [];
    private contadorId: number = 0;

    private gerarId(): number {
        return ++this.contadorId;
    }

    
    public cadastrar(titulo: string, autor: string, preco: number, tamanhoMB: number): void {
        const id = this.gerarId();
        const livro = new LivroDigital(id, titulo, autor, preco, tamanhoMB);

        this.listaLivros.push(livro);
        console.log(`Livro "${livro.getTitulo()}" cadastrado com sucesso!`);
    }

    public listarTodos(): void {
        if (this.listaLivros.length === 0) {
            console.log("Nenhum livro cadastrado!");
            return;
        }
        this.listaLivros.forEach(l => l.visualizar());
    }

    public atualizar(id: number, titulo: string, autor: string, preco: number, tamanhoMB: number): void {
        try {
            const livro = this.listaLivros.find(l => l.getId() === id);

            if (!livro) {
                throw new Error(`Livro ID ${id} não encontrado!`);
            }

            livro.setTitulo(titulo);
            livro.setAutor(autor);
            livro.setPreco(preco);
            livro.setTamanhoMB(tamanhoMB);

            console.log(`Livro ID ${id} atualizado com sucesso!`);
        } catch (error) {
            console.log("Erro ao atualizar:", (error as Error).message);
        }
    }

    public deletar(id: number): void {
        try {
            const index = this.listaLivros.findIndex(l => l.getId() === id);
            if (index === -1) throw new Error(`Livro ID ${id} não encontrado!`);

            const livro = this.listaLivros[index]!;
            console.log(`Livro "${livro.getTitulo()}" removido com sucesso!`);

            this.listaLivros.splice(index, 1);
        } catch (error) {
            console.log("Erro ao deletar:", (error as Error).message);
        }
    }

    
    public adicionarAoCarrinho(id: number): void {
        try {
            const livro = this.listaLivros.find(l => l.getId() === id);

            if (!livro) {
                throw new Error(`Livro ID ${id} não encontrado!`);
            }

            this.carrinho.push(livro);
            console.log(`Livro "${livro.getTitulo()}" adicionado ao carrinho!`);
        } catch (error) {
            console.log("Erro ao adicionar ao carrinho:", (error as Error).message);
        }
    }

    public removerDoCarrinho(id: number): void {
        try {
            const index = this.carrinho.findIndex(l => l.getId() === id);
            if (index === -1) throw new Error(`Livro ID ${id} não encontrado no carrinho!`);

            const livro = this.carrinho[index]!;
            console.log(`Livro "${livro.getTitulo()}" removido do carrinho!`);

            this.carrinho.splice(index, 1);
        } catch (error) {
            console.log("Erro ao remover do carrinho:", (error as Error).message);
        }
    }

    public verCarrinho(): void {
        if (this.carrinho.length === 0) {
            console.log("Carrinho vazio!");
            return;
        }
        console.log("\n--- Carrinho ---");
        this.carrinho.forEach(l => l.visualizar());
    }

    public finalizarCompra(): void {
        try {
            if (this.carrinho.length === 0)
                throw new Error("Carrinho vazio! Adicione livros antes de finalizar.");

            const total = this.carrinho.reduce((sum, l) => sum + l.getPreco(), 0);

            console.log(`Compra finalizada! Total: R$${total.toFixed(2)}`);
            this.carrinho = [];
        } catch (error) {
            console.log("Erro ao finalizar compra:", (error as Error).message);
        }
    }
}
