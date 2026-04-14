import { Module } from '@nestjs/common';
import { AuthController } from '../controllers/authentication/auth.controller.js';
import { ValidationService } from '../services/validation.service.js';
import { UserService } from '../services/user.service.js';
import { PasswordService } from '../services/password.service.js';
import { JwtModule } from '@nestjs/jwt';

@Module({
    // imports: [
    //     JwtModule.register({
    //         global: true,
    //         secret: "abcdefg",
    //         signOptions: { expiresIn: '60s' },
    //     }),
    // ],
    controllers: [AuthController],
    providers: [ValidationService, UserService, PasswordService],
})
export class AuthenticationModule { }
