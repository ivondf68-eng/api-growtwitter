import { Request, Response, NextFunction } from "express"
import { handleError } from "../config/error.handler";
import { JwtService } from "../services/jwt.service";

export class AuthMiddleware {
    public async loginMiddleware (req: Request, res: Response, next: NextFunction) {
        try {

            // receber o token da requisição
            const { authorization } = req.headers;
            
            if (!authorization) {
                return res.status(401).send({
                    ok: false,
                    message: "Token não informado"
                });
            }

            // decodificar e validar o token
            const payload = new JwtService().validateToken(authorization);

            // retornar erro 401 se token inválido
            if(payload === null){
                return res.status(401).send({
                    ok: false,
                    message: "O token informado é inválido"
                });
            }

            // idUser => ID informado na rota
            // payload.idUser => ID do usuário logado
            
            res.locals.idUser = payload.idUser;
            res.locals.jti = payload.jti;

            next();
            
        } catch (error) {
            return handleError(error, res);
        }
    }

}

export const authMiddleware = new AuthMiddleware();