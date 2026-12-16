import { InMemoryUsersRepository } from "../../../../test/repositories/in-memory-users.repository.js";
import { User } from "../../domain/user.entity.js";
import { FindAllUsersUseCase } from "./find-all-users.use-case.js";

describe('FindAllUsersUseCase', () => {
    let usersRepository: InMemoryUsersRepository;
    let findAllUsersUseCase: FindAllUsersUseCase;
    const user1: User = {
        id: '1',
        name: 'User 1',
        email: 'user1@example.com',
        password: 'password1'
    };
    const user2: User = {
        id: '2',
        name: 'User 2',
        email: 'user2@example.com',
        password: 'password2'
    };


    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository();
        findAllUsersUseCase = new FindAllUsersUseCase(usersRepository);
    });

    it('should return all users', async () => {
        usersRepository.users.push(user1, user2);
        const output = await findAllUsersUseCase.execute();

        expect(output).toHaveLength(2);
    });

    it('should return an empty array if there are no users', async () => {
        const output = await findAllUsersUseCase.execute();
        expect(output).toEqual([]);
    });

    it('should return users without passwords', async () => {
        usersRepository.users.push(user1, user2);
        const output = await findAllUsersUseCase.execute();

        output.forEach((user) => expect(user).not.toHaveProperty('password'));
    });
});