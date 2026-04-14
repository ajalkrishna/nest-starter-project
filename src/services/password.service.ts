import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

@Injectable()
export class PasswordService {

    public async hashPassword(password: string): Promise<string> {
        try {
            const saltOrRounds = 10;
            const hash = await bcrypt.hash(password, saltOrRounds);
            return hash
        } catch (error) {
            throw new Error(error.hashing.failed);
        }
    }

    public async validatePasword(password: string, hash: string): Promise<boolean> {
        try {
            return await bcrypt.compare(password, hash);
        } catch (error) {
            throw new Error(error.password.validation.failed);
        }
    }


}