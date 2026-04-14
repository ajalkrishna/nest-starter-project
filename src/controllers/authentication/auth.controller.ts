import { Body, Controller, Get, Inject, Post, Res, UseGuards } from "@nestjs/common";
import { ILoginRequest, IRegistrationRequest } from "../../modals/common-interfaces.js";
import { UserService } from "../../services/user.service.js";
import { ValidationService } from "../../services/validation.service.js";
import { TokenService } from "../../services/token-service.js";
import { PasswordService } from "../../services/password.service.js";
import { UserRepository } from "../../repository/user.repository.js";
import { AuthGuard } from "../../guards/auth.guard.js";

@Controller('auth')
export class AuthController {
    private validationService: ValidationService;
    private userService: UserService;
    constructor() {
        this.validationService = new ValidationService(new PasswordService());
        this.userService = new UserService(new UserRepository(), new TokenService());
    }
    // constructor(private validationService: ValidationService, private userService: UserService) { }
    @UseGuards(AuthGuard)
    @Get('test')
    public sayHello(@Res() res) {
        res.status(201).json({ message: 'API Working fine' });
    }

    @Post('register')
    public async register(@Body() requestBody: IRegistrationRequest, @Res() res) {
        try {
            const registrationRequest = await this.validationService.validateRegistrationRequest(requestBody);
            console.log(registrationRequest)
            await this.userService.createUser(registrationRequest);
            res.status(201).json({ message: "user.creation.success" });
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    @Post('login')
    public async login(@Body() request: ILoginRequest, @Res() res) {
        try {
            console.log(this.validationService)
            const credentials = this.validationService.validateLoginCredentials(request);
            const token = await this.userService.authenticateUser(credentials);
            res.status(200).json(token);
        } catch (error) {
            console.log(error)
            res.status(500).json({ message: "user.login.failed" })
        }
    }
}