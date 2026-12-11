import { AppError } from "../../../shared/application/errors/app.error.js";

export class UserNotFoundError extends AppError {
  constructor() {
    super("User not found");
  }
}