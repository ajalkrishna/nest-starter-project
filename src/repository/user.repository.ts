import { prisma } from "../lib/prisma.js";

export class UserRepository {

    async createUser(request) {
        try {
            const user = await prisma.user.create({
                data: request
            });
            console.log("Created user:", user);
            await prisma.$disconnect();
        } catch (error) {
            console.error(error);
            await prisma.$disconnect();
            throw new Error("error.db.connection")
        }
    }

    async getUser(username: string) {
        try {
            const user = await prisma.user.findUnique({
                where: {
                    username
                }
            })
            if (!user) {
                throw new Error("error.user.not.found");
            }
            console.log("query done:");
            await prisma.$disconnect();
            return user;
        } catch (error) {
            console.error(error);
            await prisma.$disconnect();
            if (error.message === "error.user.not.found") {
                throw error;
            }
            throw new Error("error.db.connection")
        }
    }
}