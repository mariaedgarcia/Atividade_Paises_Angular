export interface Pais {
    id: Number;
    nome: {
        abreviado: string;
        completo: string;
    };
    sigla: string;
    regiao: {
        id: Number;
        nome: string;
    };
}
