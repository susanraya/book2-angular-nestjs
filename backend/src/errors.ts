/**
 * The error body shared by every error response, and the error codes the API returns.
 */
import { ApiProperty } from "@nestjs/swagger";

export class ErrorDto {
  @ApiProperty({ description: "A stable machine-readable error code." })
  code!: string;

  @ApiProperty({ description: "A short, human-readable message." })
  message!: string;
}

export const ERRORS = {
  EMAIL_REQUIRED: { status: 400, code: "EMAIL_REQUIRED", message: "Email is required." },
  PASSWORD_REQUIRED: { status: 400, code: "PASSWORD_REQUIRED", message: "Password is required." },
  EMAIL_ALREADY_IN_USE: {
    status: 409,
    code: "EMAIL_ALREADY_IN_USE",
    message: "An account with this email already exists.",
  },
  INVALID_CREDENTIALS: {
    status: 401,
    code: "INVALID_CREDENTIALS",
    message: "Invalid email or password.",
  },
  NOT_SIGNED_IN: {
    status: 401,
    code: "NOT_SIGNED_IN",
    message: "You must be signed in to do this.",
  },
  SHELF_NAME_REQUIRED: {
    status: 400,
    code: "SHELF_NAME_REQUIRED",
    message: "A name is required.",
  },
  SHELF_NAME_TOO_LONG: {
    status: 400,
    code: "SHELF_NAME_TOO_LONG",
    message: "The name may be at most 100 characters.",
  },
  SHELF_NAME_TAKEN: {
    status: 409,
    code: "SHELF_NAME_TAKEN",
    message: "You already have a shelf with this name.",
  },
} as const;
