"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JwtService = void 0;
const jsonwebtoken_1 = require("jsonwebtoken");
const crypto_1 = require("crypto");
const revokedTokens = new Set();
class JwtService {
    createToken(dados) {
        const token = (0, jsonwebtoken_1.sign)({
            ...dados,
            jti: (0, crypto_1.randomUUID)()
        }, process.env.SECRET_KEY, {
            expiresIn: 3600
        });
        return token;
    }
    validateToken(token) {
        try {
            const tokenValido = (0, jsonwebtoken_1.verify)(token, process.env.SECRET_KEY);
            if (typeof tokenValido === "string") {
                return null;
            }
            if (!tokenValido.jti || !tokenValido.idUser || !tokenValido.nome) {
                return null;
            }
            // verificar se o token foi revogado
            if (revokedTokens.has(tokenValido.jti)) {
                return null;
            }
            return tokenValido;
        }
        catch (error) {
            console.log(error);
            return null;
        }
    }
    revokeToken(jti) {
        revokedTokens.add(jti);
    }
}
exports.JwtService = JwtService;
//# sourceMappingURL=jwt.service.js.map