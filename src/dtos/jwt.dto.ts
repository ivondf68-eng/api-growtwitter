export interface JwtUserDTO {
    idUser: string;
    nome: string;
}

export interface JwtUserPayload {
    idUser: string;
    nome: string;
    jti: string;
}