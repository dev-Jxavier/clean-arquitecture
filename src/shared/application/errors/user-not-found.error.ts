import { AppError } from "../../errors/app.error.js";

export class UserNotFoundError extends AppError {
  constructor() {
    super("User not found");
  }
}