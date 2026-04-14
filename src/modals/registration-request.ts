import { IRegistrationRequest } from "./common-interfaces.js";

export class RegistrationRequest {
    private username: string;
    private password: string;
    private email: string;
    private about?: string;

    constructor(request: IRegistrationRequest, hashedPassword: string) {
        this.username = request.username;
        this.password = hashedPassword;
        this.email = request.email;
        this.about = request.about;
    }
}