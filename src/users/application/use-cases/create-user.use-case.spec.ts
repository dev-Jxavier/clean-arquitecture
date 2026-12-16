import { FakeHashgateway } from "../../../../test/gateways/fake-hash.gateway.js";
import { InMemoryUsersRepository } from "../../../../test/repositories/in-memory-users.repository.js";
import { EmailAlreadyInUseError } from "../errors/email-already-in-use.error.js";
import { CreateUserInput, CreateUserUseCase } from "./create-user.use-case.js";

describe('CreateUserUseCase', () => {
    let hashGateway: FakeHashgateway;
    let usersRepository: InMemoryUsersRepository;
    let createUserUseCase: CreateUserUseCase;

    const input: CreateUserInput = {
        name: 'Jao xavier',
        email: 'jao@example.com',
        password: 'password123'
    };

    beforeEach(() => {
        hashGateway = new FakeHashgateway();
        usersRepository = new InMemoryUsersRepository();
        createUserUseCase = new CreateUserUseCase(usersRepository, hashGateway);
    });

    it('should create a new user successfully', async () => {
        const output = await createUserUseCase.execute(input);

        expect(usersRepository.users.length).toBe(1);
        expect(usersRepository.users[0].email).toBe(input.email);
        expect(output.id).toBeDefined();
    });

    it('should throw an error if the email is already in use', async () => {
        await createUserUseCase.execute(input);

        await expect(createUserUseCase.execute(input)).rejects.toBeInstanceOf(EmailAlreadyInUseError);

        expect(usersRepository.users.length).toBe(1);
    });

    it('should hash the password before saving the user', async () => {
        await createUserUseCase.execute(input);

        expect(usersRepository.users[0].password).toBe(`hashed-${input.password}`);
    });

    it('should return the created user without the password', async () => {
        const output = await createUserUseCase.execute(input);

        expect(output).toEqual({
            id: expect.any(String),
            name: input.name,
            email: input.email
        });
        expect(output).not.toHaveProperty('password');
    });

})