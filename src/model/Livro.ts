export abstract class Livro {
    constructor(
        protected id: number,
        protected titulo: string,
        protected autor: string,
        protected preco: number
    ) {}

    // Getters e setters
    public getId(): number { return this.id; }
    public getTitulo(): string { return this.titulo; }
    public setTitulo(titulo: string): void { this.titulo = titulo; }
    public getAutor(): string { return this.autor; }
    public setAutor(autor: string): void { this.autor = autor; }
    public getPreco(): number { return this.preco; }
    public setPreco(preco: number): void { this.preco = preco; }

    // Método abstrato para polimorfismo
    public abstract visualizar(): void;
}
