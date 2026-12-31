
import { prisma } from "../config/prisma.config";
import { ChaveCompostaFollowDTO, CreateFollowDTO } from "../dtos/follow.dto";
import { ChaveCompostaLikeDTO, CreateLikeDTO } from "../dtos/like.dto";
import { CreateTweetDTO, UpdateTweetDTO } from "../dtos/tweet.dto";
import { CreateUserDTO, UpdateUserDTO } from "../dtos/user.dto";

class GrowTwitterRepository {
    public async createUser(data: CreateUserDTO){
        return await prisma.user.create({
            data
        })
    }

    public async listUsers(){
        return await prisma.user.findMany();
    }

    public async findUserById(idUser: string, idUserLogged?: string){
        return await prisma.user.findUnique({
            where: {
                idUser
            },
            include: {
                tweets: {
                    where: {
                        idTweetPai: null
                    },
                    include: {
                        user: {
                            select: {
                                idUser: true,
                                nome: true,
                                img: true
                            }
                        },
                        likes: {
                            where: idUserLogged ? { idUser: idUserLogged } : {}
                        },
                        _count: {
                            select: {
                                likes: true,
                                replies: true
                            }
                        },
                        replies: {
                            include: {
                                user: {
                                    select: {
                                        idUser: true,
                                        nome: true,
                                        img: true
                                    }
                                },
                                likes: {
                                    where: idUserLogged ? { idUser: idUserLogged } : {}
                                },
                                _count: {
                                    select: {
                                        likes: true,
                                        replies: true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
    }

    public async updateUser(idUser: string, data: UpdateUserDTO){
        return await prisma.user.update({
            where: {
                idUser
            },
            data
        })
    }

    public async deleteUser(idUser: string){
        return await prisma.user.delete({
            where: {
                idUser
            }
        })
    }

    public async findUserByEmail(email: string){
        return await prisma.user.findUnique({
            where: {
                email
            }
        });
    }

    public async createTweet(data: CreateTweetDTO) {
        return await prisma.tweet.create({
            data
        });
    }

    public async listTweets() {
        return await prisma.tweet.findMany({
            where: {
                idTweetPai: null
            },
            include: {
                replies: true
            }
        });
    }

    public async findTweetById(idTweet: string) {
        return await prisma.tweet.findUnique({
            where: {
                idTweet
            }
        });
    }

    public async updateTweet(idTweet: string, data: UpdateTweetDTO) {
        return await prisma.tweet.update({
            where: {
                idTweet
            },
            data
        });
    }

    public async deleteTweet(idTweet: string) {
        return await prisma.tweet.delete({
            where: {
                idTweet
            }
        });
    }

    public async createLike(data: CreateLikeDTO){
        return await prisma.like.create({
            data
        });
    }

    public async findLike(data: ChaveCompostaLikeDTO) {
        return await prisma.like.findUnique({
            where: {
                idUser_idTweet: data
            }
        });
    }

    public async deleteLike(data: ChaveCompostaLikeDTO) {
        return await prisma.like.delete({
            where: {
                idUser_idTweet: data
            }
        })
    }

    public async createFollow(data: CreateFollowDTO) {
        return await prisma.follow.create({
            data
        });
    }

    public async findFollow(data: ChaveCompostaFollowDTO) {
        return await prisma.follow.findUnique({
            where: {
                idSeguidor_idSeguido: data
            }
        });
    }

    public async deleteFollow(data: ChaveCompostaFollowDTO) {
        return await prisma.follow.delete({
            where: {
                idSeguidor_idSeguido: data
            }
        });
    }

    public async findRepliesByTweetId(idTweetPai: string) {
        return await prisma.tweet.findMany({
            where: {
                idTweetPai
            },
            orderBy: {
                dtCriacao: 'asc'
            }
        });
    }

    public async listFeed(idUser: string) {
        const following = await prisma.follow.findMany({
            where: {
                idSeguidor: idUser
            },
            select: {
                idSeguido: true
            }
        })

        return await prisma.tweet.findMany({
            where: {
                idTweetPai: null,
                idUser: {
                    in: [idUser, ...following.map(follow => follow.idSeguido)]
                }
            },
            include: {
                user: {
                    select: {
                        idUser: true,
                        nome: true,
                        img: true
                    }
                },
                likes: {
                    where: {
                        idUser
                    },
                    select: {
                        idUser: true
                    }
                },
                _count: {
                    select: {
                        likes: true,
                        replies: true
                    }
                },
                replies: {
                    include: {
                        user: {
                            select: {
                                idUser: true,
                                nome: true,
                                img: true
                            }
                        },
                        likes: {
                            where: {
                                idUser
                            },
                            select: {
                                idUser: true
                            }
                        },
                        _count: {
                            select: {
                                likes: true,
                                replies: true
                            }
                        }
                    },
                    orderBy: {
                        dtCriacao: "asc"
                    }
                }
            },
            orderBy: {
                dtCriacao: 'desc'
            }
        })
    }
}
    
export const repository = new GrowTwitterRepository();
