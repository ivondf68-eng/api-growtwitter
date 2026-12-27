"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = exports.AuthMiddleware = void 0;
const error_handler_1 = require("../config/error.handler");
const jwt_service_1 = require("../services/jwt.service");
class AuthMiddleware {
    async loginMiddleware(req, res, next) {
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
            const payload = new jwt_service_1.JwtService().validateToken(authorization);
            // retornar erro 401 se token inválido
            if (payload === null) {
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
        }
        catch (error) {
            return (0, error_handler_1.handleError)(error, res);
        }
    }
}
exports.AuthMiddleware = AuthMiddleware;
exports.authMiddleware = new AuthMiddleware();
//# sourceMappingURL=auth.middlewares.js.map