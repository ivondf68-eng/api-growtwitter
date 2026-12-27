import { JwtUserDTO, JwtUserPayload } from '../dtos/jwt.dto';
export declare class JwtService {
    createToken(dados: JwtUserDTO): string;
    validateToken(token: string): JwtUserPayload | null;
    revokeToken(jti: string): void;
}
//# sourceMappingURL=jwt.service.d.ts.map