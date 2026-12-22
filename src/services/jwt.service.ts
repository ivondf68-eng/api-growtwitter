import { sign, verify } from 'jsonwebtoken';
import { JwtUserDTO, JwtUserPayload } from '../dtos/jwt.dto';
import { randomUUID } from "crypto";

const revokedTokens = new Set<string>();

export class JwtService {

    public createToken(dados: JwtUserDTO) {
        const token = sign({
            ...dados,
            jti: randomUUID()
        }, process.env.SECRET_KEY!, {
            expiresIn: 3600
        });

        return token;
    }  
    
    public validateToken(token: string): JwtUserPayload | null {
        try {
            const tokenValido = verify(token, process.env.SECRET_KEY!);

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

            return tokenValido as JwtUserPayload;
        } catch (error) {
            console.log(error);
            return null;
        }
    }

    public revokeToken(jti: string): void {
        revokedTokens.add(jti);
    }
}