import { Module } from "@nestjs/common";

import { AuthService } from "../auth/auth.service";
import { ApiController } from "./api.controller";

/** API. */
@Module({ controllers: [ApiController], providers: [AuthService] })
export class ApiModule {}
