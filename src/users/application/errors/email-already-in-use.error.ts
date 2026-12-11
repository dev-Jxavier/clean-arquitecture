import { AppError } from "../../../shared/application/errors/app.error.js";

export class EmailAlreadyInUseError extends AppError {
    constructor(email: string) {
        super(`The email ${email} is already in use.`);
    }
}