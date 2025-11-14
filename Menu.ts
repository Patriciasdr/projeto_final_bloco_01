import readlinesync = require("readline-sync");
import { LivroController } from "./src/controller/LivroController";



export function main() {
    const controller = new LivroController();
    let opcao: number;

    while (true) {
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                 E-COMMERCE DE LIVROS               ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar livro                      ");
        console.log("            2 - Listar livros                        ");
        console.log("            3 - Atualizar livro                      ");
        console.log("            4 - Remover livro                        ");
        console.log("            5 - Adicionar ao carrinho                ");
        console.log("            6 - Remover do carrinho                  ");
        console.log("            7 - Ver carrinho                         ");
        console.log("            8 - Finalizar compra                     ");
        console.log("            0 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");

        opcao = readlinesync.questionInt("Entre com a opção desejada: ");

        if (opcao === 0) {
            console.log("\nObrigado por visitar nosso E-commerce de livros!");
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1: // Cadastrar
                console.log("\nCadastrar livro\n");
    
                const titulo = readlinesync.question("Título: ");
                const autor = readlinesync.question("Autor: ");
                const preco = readlinesync.questionFloat("Preço: R$");
                const tamanhoMB = readlinesync.questionFloat("Tamanho em MB: ");
                controller.cadastrar(titulo, autor, preco, tamanhoMB);
                break;

            case 2: // Listar
                console.log("\nListar livros\n");
                controller.listarTodos();
                break;

            case 3: // Atualizar
                console.log("\nAtualizar livro\n");
                const idAtualizar = readlinesync.questionInt("ID do livro a atualizar: ");
                const novoTitulo = readlinesync.question("Novo título: ");
                const novoAutor = readlinesync.question("Novo autor: ");
                const novoPreco = readlinesync.questionFloat("Novo preço: R$");
                const novoTamanho = readlinesync.questionFloat("Novo tamanho em MB: ");
                controller.atualizar(idAtualizar, novoTitulo, novoAutor, novoPreco, novoTamanho);
                break;

            case 4: // Remover
                console.log("\nRemover livro\n");
                const idRemover = readlinesync.questionInt("ID do livro a remover: ");
                controller.deletar(idRemover);
                break;

            case 5: // Adicionar ao carrinho
                console.log("\nAdicionar livro ao carrinho\n");
                const idCarrinhoAdd = readlinesync.questionInt("ID do livro: ");
                controller.adicionarAoCarrinho(idCarrinhoAdd);
                break;

            case 6: // Remover do carrinho
                console.log("\nRemover livro do carrinho\n");
                const idCarrinhoRemove = readlinesync.questionInt("ID do livro: ");
                controller.removerDoCarrinho(idCarrinhoRemove);
                break;

            case 7: // Ver carrinho
                console.log("\nVer carrinho\n");
                controller.verCarrinho();
                break;

            case 8: // Finalizar compra
                console.log("\nFinalizar compra\n");
                controller.finalizarCompra();
                break;

            default:
                console.log("\nOpção Inválida!\n");
                break;
        }

        console.log("\n"); // Espaço entre operações
    }
}

export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Patricia Souza da Rosa");
    console.log("E-mail: patriciasdrtech@gmail.com");
    console.log("GitHub: github.com/Patriciasdr");
    console.log("*****************************************************");
}

main();
