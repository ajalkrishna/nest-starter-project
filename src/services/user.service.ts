import { LoginRequest } from "../modals/login-request.js";
import { RegistrationRequest } from "../../src/modals/registration-request.js";
import { UserRepository } from "../repository/user.repository.js";
import { PasswordService } from "./password.service.js";
import { Injectable } from "@nestjs/common";
import { TokenService } from "./token-service.js";

@Injectable()
export class UserService {

    constructor(private userRepository: UserRepository, private tokenService: TokenService) { }

    public async createUser(request: RegistrationRequest) {
        await this.userRepository.createUser(request);
    }

    public async authenticateUser(credentials: LoginRequest) {
        const user = await this.userRepository.getUser(credentials['username']);
        console.log(user)
        const isValidPassword = await new PasswordService().validatePasword(credentials['password'], user.password);
        if (isValidPassword) {
            //generate the JWT
            const token = await this.tokenService.generateToken({ sub: user.username, email: user.email });
            // return the token back
            return { token };
        }
        throw new Error("error.invalid.credentials")
    }
}