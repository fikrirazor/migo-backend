import { AppError } from "./error";

class Controller {
  public static AppError(statusCode: number, message: string) {
    throw new AppError(statusCode, message);
  }
}

export default Controller;
