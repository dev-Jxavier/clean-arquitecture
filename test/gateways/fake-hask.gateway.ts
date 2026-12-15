import { HashGateway } from "../../src/shared/application/gateways/hash.gateway.js";

export class FakeHashgateway implements HashGateway {

    async hash(data: string): Promise<string> {
        return `hashed-${data}`;
    }

    async compare(data: string, hashed: string): Promise<boolean> {
        return hashed === `hashed-${data}`;
    }
}