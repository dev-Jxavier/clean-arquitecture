import { FakeHashgateway } from "../../../../test/gateways/fake-hash.gateway.js";
import { InMemoryUsersRepository } from "../../../../test/repositories/in-memory-users.repository.js";
import { User } from "../../domain/user.entity.js";
import { UserNotFoundError } from "../errors/user-not-found.error.js";
import { ChangeUserPasswordUseCase } from "./change-user-password.use-case.js";

describe('ChangeUserPasswordUseCase', () => {
    let usersRepository: InMemoryUsersRepository;
    let hashGateway: FakeHashgateway;
    let changeUserPasswordUseCase: ChangeUserPasswordUseCase;

    const user: User = {
            id: '1',
            name: 'User 1',
            email: 'user1@example.com',
            password: 'password1'
        };

    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository();
        hashGateway = new FakeHashgateway();
        changeUserPasswordUseCase = new ChangeUserPasswordUseCase(usersRepository, hashGateway);
    });

    it('should change the user password successfully', async () => {
        usersRepository.users.push(user);
        await changeUserPasswordUseCase.execute(user.id, { newPassword: 'newPassword123' });

        expect(usersRepository.users[0].password).toBe(`hashed-newPassword123`);
    });

    it('should throw an error if the user does not exist', async () => {
        await expect(changeUserPasswordUseCase.execute('non-existent-id', { newPassword: 'newPassword123' })).rejects.toBeInstanceOf(UserNotFoundError);
    });

    it('should hash the new password before saving', async () => {
        usersRepository.users.push(user);
        const hashSpy = vi.spyOn(hashGateway, 'hash');

        await changeUserPasswordUseCase.execute(user.id, { newPassword: 'newPassword123' });

        expect(hashSpy).toHaveBeenCalledWith('newPassword123');
    });

    it('should return void on successful password change', async () => {
        usersRepository.users.push(user);
        const result = await changeUserPasswordUseCase.execute(user.id, { newPassword: 'newPassword123' });

        expect(result).toBeUndefined();
    });

});