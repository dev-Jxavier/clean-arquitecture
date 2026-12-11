import { Module } from "@nestjs/common";
import { HashGateway } from "../../application/gateways/hash.gateway.js";
import { AuthenticationHashGateway } from "./authentication-hash.gateway.js";

@Module({
    imports: [],
    providers: [{ provide: HashGateway, useClass: AuthenticationHashGateway }],
    exports: [HashGateway]
})
export class HashGatewayModule { }