import { InMemoryUsersRepository } from "../../../../test/repositories/in-memory-users.repository.js";
import { User } from "../../domain/user.entity.js";
import { UserNotFoundError } from "../errors/user-not-found.error.js";
import { FindOneUserUseCase } from "./find-one-user.use-case.js";

describe('FindOneUserUseCase', () => {
    let usersRepository: InMemoryUsersRepository;
    let findOneUserUseCase: FindOneUserUseCase;
    const user: User = {
        id: '1',
        name: 'User 1',
        email: 'user1@example.com',
        password: 'password1'
    };

    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository();
        findOneUserUseCase = new FindOneUserUseCase(usersRepository);
    });

    it('should return a user if it exists', async () => {
        usersRepository.users.push(user);
        const output = await findOneUserUseCase.execute(user.id);

        expect(output).toHaveProperty('id', user.id);
    });

    it('should throw an error if the user does not exist', async () => {
        await expect(findOneUserUseCase.execute('non-existent-id')).rejects.toBeInstanceOf(UserNotFoundError);
    });

    it('should return the user without the password', async () => { 
        usersRepository.users.push(user);
        const output = await findOneUserUseCase.execute(user.id);

        expect(output).not.toHaveProperty('password');
        expect(output).toEqual({
            id: user.id,
            name: user.name,
            email: user.email
        });
    });
});