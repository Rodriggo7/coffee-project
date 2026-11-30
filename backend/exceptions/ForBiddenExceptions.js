export class ForBiddenExceptions extends Error {
    constructor(){
        super('Acceso prohibido.');
        this.statusCode = 401;
    }
}