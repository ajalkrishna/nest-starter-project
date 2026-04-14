import { ILoginRequest, IRegistrationRequest } from "../modals/common-interfaces.js";
import { PasswordService } from "./password.service.js";
import { RegistrationRequest } from "../modals/registration-request.js";
import { LoginRequest } from "../modals/login-request.js";
import { Injectable } from "@nestjs/common";

@Injectable()
export class ValidationService {

    constructor(private passwordService: PasswordService){}

    public async validateRegistrationRequest(request: IRegistrationRequest) {
        if (!request || !request.username || !request.password || !request.email) {
            throw new Error('invalid.request.body')
        }
        const hashedPassword = await this.passwordService.hashPassword(request.password);
        return new RegistrationRequest(request, hashedPassword);
    };

    public validateLoginCredentials(request: ILoginRequest){
        if (!request || !request.username || !request.password) {
            throw new Error('invalid.request.body')
        }
        return new LoginRequest(request.username, request.password);
    }
}