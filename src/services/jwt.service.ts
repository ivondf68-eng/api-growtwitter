import { sign, verify } from 'jsonwebtoken';
import { JwtUserPayload } from '../dtos/jwt.dto';

export class JwtService {

    public createToken(dados: JwtUserPayload) {
        const token = sign(dados, process.env.SECRET_KEY!, {
            expiresIn: 3600 // 1 hora
        });
        return token;
    }   
    
    public validateToken(token: string): JwtUserPayload | null {
        try {
            const tokenValido = verify(token, process.env.SECRET_KEY!);
            return tokenValido as JwtUserPayload;
        } catch (error) {
            console.log(error);
            return null;
        }
    }
}