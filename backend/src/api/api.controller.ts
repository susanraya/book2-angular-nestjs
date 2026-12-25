/**
 * Handlers for API.
 *
 * Endpoints the approved API spec declares without naming a component that owns them.
 *
 * Every handler is a stub returning a placeholder. The shape comes from the approved
 * API spec; the behaviour does not exist yet.
 */
import { Body, Controller, Delete, Get, Headers, HttpCode, Patch, Post } from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";

import { AuthService, bearerToken } from "../auth/auth.service";
import { SigninRequestDto, SigninResponseDto } from "../auth/dto/signin.dto";
import { SignupRequestDto, SignupResponseDto } from "../auth/dto/signup.dto";
import { ErrorDto } from "../errors";
import { CreateShelfDto } from "../shelves/dto/create-shelf.dto";
import { ShelfDto } from "../shelves/dto/shelf.dto";
import { ShelvesService } from "../shelves/shelves.service";
import { notImplemented } from "../stubs";

@Controller()
export class ApiController {
  constructor(
    private readonly authService: AuthService,
    private readonly shelvesService: ShelvesService,
  ) {}

  /** Create an account with email and password (both required, email must be unused) and sign in immediately. */
  @ApiOperation({
    operationId: "post_auth_signup",
    summary:
      "Create an account with email and password (both required, email must be unused) and sign in immediately.",
  })
  @ApiCreatedResponse({ type: SignupResponseDto })
  @ApiBadRequestResponse({ type: ErrorDto })
  @ApiConflictResponse({ type: ErrorDto })
  @HttpCode(201)
  @Post("/auth/signup")
  async postAuthSignup(@Body() body: SignupRequestDto): Promise<SignupResponseDto> {
    return this.authService.signup(body);
  }

  /** Sign in with email and password; returns an opaque session token in the body. */
  @ApiOperation({
    operationId: "post_auth_signin",
    summary: "Sign in with email and password; returns an opaque session token in the body.",
  })
  @ApiOkResponse({ type: SigninResponseDto })
  @ApiUnauthorizedResponse({ type: ErrorDto })
  @HttpCode(200)
  @Post("/auth/signin")
  async postAuthSignin(@Body() body: SigninRequestDto): Promise<SigninResponseDto> {
    return this.authService.signin(body);
  }

  /** End the current session by revoking the presented token. */
  @ApiOperation({
    operationId: "post_auth_signout",
    summary: "End the current session by revoking the presented token.",
  })
  @ApiNoContentResponse()
  @ApiUnauthorizedResponse({ type: ErrorDto })
  @HttpCode(204)
  @Post("/auth/signout")
  async postAuthSignout(@Headers("authorization") authorization?: string): Promise<void> {
    await this.authService.signout(bearerToken(authorization));
  }

  /** List the signed-in person's shelves for the dashboard. */
  @ApiOperation({
    operationId: "get_shelves",
    summary: "List the signed-in person's shelves for the dashboard.",
  })
  @ApiOkResponse({ type: ShelfDto, isArray: true })
  @ApiUnauthorizedResponse({ type: ErrorDto })
  @Get("/shelves")
  async getShelves(@Headers("authorization") authorization?: string): Promise<ShelfDto[]> {
    return this.shelvesService.listShelves(bearerToken(authorization));
  }

  /** Create a shelf; name required, at most 100 chars, unique per person. */
  @ApiOperation({
    operationId: "post_shelves",
    summary: "Create a shelf; name required, at most 100 chars, unique per person.",
  })
  @ApiCreatedResponse({ type: ShelfDto })
  @ApiBadRequestResponse({ type: ErrorDto })
  @ApiUnauthorizedResponse({ type: ErrorDto })
  @ApiConflictResponse({ type: ErrorDto })
  @HttpCode(201)
  @Post("/shelves")
  async postShelves(
    @Body() body: CreateShelfDto,
    @Headers("authorization") authorization?: string,
  ): Promise<ShelfDto> {
    return this.shelvesService.createShelf(bearerToken(authorization), body);
  }

  /** Delete one of the person's shelves and all its books. */
  @ApiOperation({
    operationId: "delete_shelves_shelfid",
    summary: "Delete one of the person's shelves and all its books.",
  })
  @HttpCode(204)
  @Delete("/shelves/:shelfId")
  deleteShelvesShelfid(): Record<string, string> {
    return notImplemented("DELETE /shelves/:shelfId");
  }

  /** List books on one of the person's shelves, newest-first, with title, author and read status. */
  @ApiOperation({
    operationId: "get_shelves_shelfid_books",
    summary:
      "List books on one of the person's shelves, newest-first, with title, author and read status.",
  })
  @Get("/shelves/:shelfId/books")
  getShelvesShelfidBooks(): Record<string, string> {
    return notImplemented("GET /shelves/:shelfId/books");
  }

  /** Add a book (title and author required) to a shelf below capacity; starts unread. */
  @ApiOperation({
    operationId: "post_shelves_shelfid_books",
    summary: "Add a book (title and author required) to a shelf below capacity; starts unread.",
  })
  @Post("/shelves/:shelfId/books")
  postShelvesShelfidBooks(): Record<string, string> {
    return notImplemented("POST /shelves/:shelfId/books");
  }

  /** Mark one of the person's books as read or not read. */
  @ApiOperation({
    operationId: "patch_books_bookid_read",
    summary: "Mark one of the person's books as read or not read.",
  })
  @Patch("/books/:bookId/read")
  patchBooksBookidRead(): Record<string, string> {
    return notImplemented("PATCH /books/:bookId/read");
  }

  /** Move a book to another of the person's shelves that is below capacity, keeping title, author and read status. */
  @ApiOperation({
    operationId: "patch_books_bookid_move",
    summary:
      "Move a book to another of the person's shelves that is below capacity, keeping title, author and read status.",
  })
  @Patch("/books/:bookId/move")
  patchBooksBookidMove(): Record<string, string> {
    return notImplemented("PATCH /books/:bookId/move");
  }

  /** Delete one of the person's books. */
  @ApiOperation({
    operationId: "delete_books_bookid",
    summary: "Delete one of the person's books.",
  })
  @HttpCode(204)
  @Delete("/books/:bookId")
  deleteBooksBookid(): Record<string, string> {
    return notImplemented("DELETE /books/:bookId");
  }
}
