export class InvalidArgumentException extends Error {
    constructor(msg){
        super(msg || 'Argumentos Inválidos.');
        this.statusCode = 400;
    }
}