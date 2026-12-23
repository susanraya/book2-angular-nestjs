/**
 * Request and response DTOs for POST /auth/signin.
 */
import { ApiProperty } from "@nestjs/swagger";

export class SigninRequestDto {
  @ApiProperty({ description: "The email address of the account to sign in to." })
  email!: string;

  @ApiProperty({ description: "The plain text password of the account to sign in to." })
  password!: string;
}

export class SigninResponseDto {
  @ApiProperty({ description: "The opaque session token the person is now signed in with." })
  token!: string;

  @ApiProperty({ description: "The id of the signed-in user's account." })
  userId!: string;

  @ApiProperty({ description: "The email address of the signed-in account." })
  email!: string;
}
