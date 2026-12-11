import { Injectable } from "@nestjs/common";
import { HashGateway } from "../../application/gateways/hash.gateway.js";
import { PasswordHasher } from '@nestjs/authentication';

@Injectable()
export class AuthenticationHashGateway implements HashGateway {
  constructor(private readonly passwordHasher: PasswordHasher) {}

  async hash(data: string): Promise<string> {
    return this.passwordHasher.hash(data);
  }

  async compare(data: string, hashed: string): Promise<boolean> { 
    return this.passwordHasher.verify(data, hashed);
  }
}