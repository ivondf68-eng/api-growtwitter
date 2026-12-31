import { repository } from "../database/prisma.database";
import { LoginDTO } from "../dtos/login.dto";
import { CreateUserDTO, UpdateUserDTO } from "../dtos/user.dto";
import { JwtService } from "./jwt.service";


class UserService{
    public async create(data: CreateUserDTO){
        const user = await repository.findUserByEmail(data.email);

        if(user){
            return{
                code: 400,
                message: "O e-mail já está cadastrado"
            }
        }

        const newUser = await repository.createUser(data);

        return{
            code: 201,
            message: "Usuário cadastrado com sucesso",
            data: newUser
        }
    }

    public async list(){
        const users = await repository.listUsers();

        if(!users.length){
            return {
                code: 200,
                message: "Nenhum usuário cadastrado"
            }
        }

        return{
            code: 200,
            message: "Usuários listados com sucesso",
            data: users
        }
    }

    public async findById(idUser: string, idUserLogged: string){
        const user = await repository.findUserById(idUser, idUserLogged);

        if(!user){
            return {
                code: 404,
                message: "Usuário não existe"
            }
        }

        const { email, senha, ...userData } = user;

        const isFollowing = await (async() => {
            if(idUser !== idUserLogged){
                const follow = await repository.findFollow({idSeguidor: idUserLogged, idSeguido: idUser});
                if(follow){
                    return true;
                }
                return false;
            }
            else{
                return false;
            }
        })();

        return{
            code: 200,
            message: "Usuário encontrado",
            data: {
                ...userData,
                isFollowing
            }
        }
    }

    public async updateUser(idUser: string, data: UpdateUserDTO){
        const user = await repository.findUserById(idUser);

        if(!user){
            return {
                code: 404,
                message: "Usuário não encontrado"
            }
        }

        const updatedUser = await repository.updateUser(idUser, data);

        return {
            code: 200,
            message: "Usuário atualizado com sucesso",
            data: updatedUser
        }
    }

    public async deleteUser(idUser: string){
        const user = await repository.findUserById(idUser);

        if(!user){
            return {
                code: 404,
                message: "Usuário não encontrado"
            }
        }

        const deletedUser = await repository.deleteUser(idUser);

        return {
            code: 200,
            message: "Usuário deletado com sucesso",
            data: deletedUser
        }
    }

    public async login(data: LoginDTO) {
        const user = await repository.findUserByEmail(data.email);

        if (!user) {
            return {
                code: 404,
                message: "Usuário não encontrado"
            };
        }

        if (user.senha !== data.senha) {
            return {
                code: 400,
                message: "Senha incorreta"
            };
        }

        const token = new JwtService().createToken({ 
            idUser: user.idUser, 
            nome: user.nome 
        });

        return {
            code: 200,
            message: "Login realizado com sucesso.",
            data: token,
            user: {
                idUser: user.idUser,
                nome: user.nome,
                img: user.img
            }
        };
    }
}

export const userService = new UserService();