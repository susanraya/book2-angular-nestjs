/**
 * The shelf as returned by the API: GET /shelves and POST /shelves share this shape.
 */
import { ApiProperty } from "@nestjs/swagger";

export class ShelfDto {
  @ApiProperty({ description: "The shelf's id." })
  id!: string;

  @ApiProperty({ description: "The shelf's name." })
  name!: string;
}
