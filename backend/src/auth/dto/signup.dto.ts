/**
 * Request and response DTOs for POST /auth/signup.
 */
import { ApiProperty } from "@nestjs/swagger";

export class SignupRequestDto {
  @ApiProperty({ description: "The email address for the new account." })
  email!: string;

  @ApiProperty({ description: "The plain text password for the new account." })
  password!: string;
}

export class SignupResponseDto {
  @ApiProperty({ description: "The opaque session token the person is now signed in with." })
  token!: string;

  @ApiProperty({ description: "The id of the new user's account." })
  userId!: string;

  @ApiProperty({ description: "The email address of the new account." })
  email!: string;
}
