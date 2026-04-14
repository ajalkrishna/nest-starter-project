import { Injectable } from "@nestjs/common";
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class TokenService {
    private jwtService: JwtService = new JwtService();
    constructor() { }

    public async generateToken(payload: Record<string, string>) {
        try {
            const token = await this.jwtService.signAsync(payload,{secret:"qwerty12345", expiresIn:'60s'});
            return token
        } catch (error) {
            console.log(error)
            throw new Error("error.token.generation.failed")
        }
    }

    public validateToken(token: string) {

    }
}