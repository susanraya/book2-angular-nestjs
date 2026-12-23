/**
 * Shelves logic for US-006: create a shelf, and list the signed-in person's shelves.
 */
import { HttpException, Injectable } from "@nestjs/common";

import { requireUserId } from "../auth/auth.service";
import { ERRORS } from "../errors";
import { createShelf, findShelfByUserAndName, listShelvesByUser } from "../persistence/repository";
import { CreateShelfDto } from "./dto/create-shelf.dto";
import { ShelfDto } from "./dto/shelf.dto";

const SHELF_NAME_MAX_LENGTH = 100;

@Injectable()
export class ShelvesService {
  async listShelves(token: string | undefined): Promise<ShelfDto[]> {
    const userId = await requireUserId(token);
    const shelves = await listShelvesByUser(userId);
    return shelves.map((shelf) => ({ id: shelf.id, name: shelf.name }));
  }

  async createShelf(token: string | undefined, body: CreateShelfDto): Promise<ShelfDto> {
    const userId = await requireUserId(token);

    const name = body?.name;
    if (!name || name.trim().length === 0) {
      throw errorResponse(ERRORS.SHELF_NAME_REQUIRED);
    }
    if (name.length > SHELF_NAME_MAX_LENGTH) {
      throw errorResponse(ERRORS.SHELF_NAME_TOO_LONG);
    }

    const existing = await findShelfByUserAndName(userId, name);
    if (existing) {
      throw errorResponse(ERRORS.SHELF_NAME_TAKEN);
    }

    const shelf = await createShelf({ user_id: userId, name });
    return { id: shelf.id, name: shelf.name };
  }
}

function errorResponse(error: { status: number; code: string; message: string }): HttpException {
  return new HttpException({ code: error.code, message: error.message }, error.status);
}
