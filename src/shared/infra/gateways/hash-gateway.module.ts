import { Module } from "@nestjs/common";
import { HashGateway } from "../../application/gateways/hash.gateway.js";
import { AuthenticationHashGateway } from "./authentication-hash.gateway.js";
import { PasswordHasher } from "@nestjs/authentication";

@Module({
    imports: [],
    providers: [PasswordHasher, { provide: HashGateway, useClass: AuthenticationHashGateway }],
    exports: [HashGateway]
})
export class HashGatewayModule { }