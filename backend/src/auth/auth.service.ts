/**
 * Auth logic for US-001: sign up with email and password.
 */
import { HttpException, Injectable } from "@nestjs/common";
import * as bcrypt from "bcrypt";

import { ERRORS } from "../errors";
import {
  createSession,
  createUser,
  deleteSessionByToken,
  findSessionByToken,
  findUserByEmail,
} from "../persistence/repository";
import { SigninRequestDto, SigninResponseDto } from "./dto/signin.dto";
import { SignupRequestDto, SignupResponseDto } from "./dto/signup.dto";

const BCRYPT_SALT_ROUNDS = 10;
const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000;

@Injectable()
export class AuthService {
  async signup(body: SignupRequestDto): Promise<SignupResponseDto> {
    const email = body?.email;
    const password = body?.password;

    if (!email) {
      throw errorResponse(ERRORS.EMAIL_REQUIRED);
    }
    if (!password) {
      throw errorResponse(ERRORS.PASSWORD_REQUIRED);
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      throw errorResponse(ERRORS.EMAIL_ALREADY_IN_USE);
    }

    const password_hash = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
    const user = await createUser({ email, password_hash });

    const token = crypto.randomUUID();
    const expires_at = new Date(Date.now() + SESSION_DURATION_MS);
    await createSession({ user_id: user.id, token, expires_at });

    return { token, userId: user.id, email: user.email };
  }

  async signin(body: SigninRequestDto): Promise<SigninResponseDto> {
    const email = body?.email;
    const password = body?.password;

    if (!email || !password) {
      throw errorResponse(ERRORS.INVALID_CREDENTIALS);
    }

    const user = await findUserByEmail(email);
    if (!user) {
      throw errorResponse(ERRORS.INVALID_CREDENTIALS);
    }

    const matches = await bcrypt.compare(password, user.password_hash);
    if (!matches) {
      throw errorResponse(ERRORS.INVALID_CREDENTIALS);
    }

    const token = crypto.randomUUID();
    const expires_at = new Date(Date.now() + SESSION_DURATION_MS);
    await createSession({ user_id: user.id, token, expires_at });

    return { token, userId: user.id, email: user.email };
  }

  /** Revoke the presented session token (NFR-002: also rejects an idle-expired one). */
  async signout(token: string | undefined): Promise<void> {
    if (!token) {
      throw errorResponse(ERRORS.NOT_SIGNED_IN);
    }

    const session = await findSessionByToken(token);
    if (!session) {
      throw errorResponse(ERRORS.NOT_SIGNED_IN);
    }

    if (session.expires_at.getTime() <= Date.now()) {
      await deleteSessionByToken(token);
      throw errorResponse(ERRORS.NOT_SIGNED_IN);
    }

    await deleteSessionByToken(token);
  }
}

/** Extracts the bearer token from an `Authorization: Bearer <token>` header, if present. */
export function bearerToken(header: string | undefined): string | undefined {
  if (!header) {
    return undefined;
  }
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  return match ? match[1] : undefined;
}

/**
 * Resolves the signed-in user's id from a bearer token, rejecting a missing, unknown or
 * idle-expired session with NOT_SIGNED_IN (NFR-002: an idle-expired session is deleted and
 * treated as revoked, same as after an explicit sign-out).
 */
export async function requireUserId(token: string | undefined): Promise<string> {
  if (!token) {
    throw errorResponse(ERRORS.NOT_SIGNED_IN);
  }

  const session = await findSessionByToken(token);
  if (!session) {
    throw errorResponse(ERRORS.NOT_SIGNED_IN);
  }

  if (session.expires_at.getTime() <= Date.now()) {
    await deleteSessionByToken(token);
    throw errorResponse(ERRORS.NOT_SIGNED_IN);
  }

  return session.user_id;
}

function errorResponse(error: { status: number; code: string; message: string }): HttpException {
  return new HttpException({ code: error.code, message: error.message }, error.status);
}
