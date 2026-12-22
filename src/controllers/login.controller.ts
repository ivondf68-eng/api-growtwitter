import { Request, Response } from "express";
import { handleError } from "../config/error.handler";
import { userService } from "../services/user.service";
import { JwtService } from "../services/jwt.service";


class LoginController {
    public async login(req: Request, res: Response) {
        try {
            const data = req.body;

            const result = await userService.login(data);

            return res.status(result.code).send(result);
        
        } catch(error){
            return handleError(error, res);
        }

    }

    public async logout(req: Request, res: Response) {
        try {
            const { jti } = res.locals;

            new JwtService().revokeToken(jti);
            const login = req.headers["login"] as string;

            return res.status(200).send({
                code: 200,
                message: "Logout realizado com sucesso."
            });

        } catch (error) {
            return handleError(error, res);
        }
    }
}

export const loginController = new LoginController();