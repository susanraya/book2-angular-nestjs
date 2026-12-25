import { Module } from "@nestjs/common";

import { AuthService } from "../auth/auth.service";
import { ShelvesService } from "../shelves/shelves.service";
import { ApiController } from "./api.controller";

/** API. */
@Module({ controllers: [ApiController], providers: [AuthService, ShelvesService] })
export class ApiModule {}
