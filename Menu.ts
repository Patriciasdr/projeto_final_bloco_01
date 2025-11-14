import readlinesync = require("readline-sync");

export function main() {

    let livros: any[] = [];
    let carrinho: any[] = [];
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

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 0) {
            console.log("\nObrigado por visitar nosso E-commerce de livros!");
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\n\nCadastrar livro\n\n");
                
                break;
            case 2:
                console.log("\n\nListar livros\n\n");
                
                break;
            case 3:
                console.log("\n\nAtualizar livro\n\n");
                
                break;
            case 4:
                console.log("\n\nRemover livro\n\n");
                
                break;
            case 5:
                console.log("\n\nAdicionar livro ao carrinho\n\n");
                
                break;
            case 6:
                console.log("\n\nRemover livro do carrinho\n\n");
                
                break;
            case 7:
                console.log("\n\nVer carrinho\n\n");
                
                break;
            case 8:
                console.log("\n\nFinalizar compra\n\n");
                
                break;
            default:
                console.log("\nOpção Inválida!\n");
                break;
        }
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
