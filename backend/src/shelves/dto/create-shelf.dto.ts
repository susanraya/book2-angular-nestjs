/**
 * Request DTO for POST /shelves.
 */
import { ApiProperty } from "@nestjs/swagger";

export class CreateShelfDto {
  @ApiProperty({
    description: "The new shelf's name. Required, at most 100 characters, unique per person.",
  })
  name!: string;
}
