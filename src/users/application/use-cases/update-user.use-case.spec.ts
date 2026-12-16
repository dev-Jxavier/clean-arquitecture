import { InMemoryUsersRepository } from "../../../../test/repositories/in-memory-users.repository.js";
import { User } from "../../domain/user.entity.js";
import { UserNotFoundError } from "../errors/user-not-found.error.js";
import { UpdateUserUseCase } from "./update-user.use-case.js";

describe('updateUserUseCase', () => {
    let usersRepository: InMemoryUsersRepository;
    let updateUserUseCase: UpdateUserUseCase;

    const user: User = {
        id: '1',
        name: 'User 1',
        email: 'user1@example.com',
        password: 'password1'
    };

    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository();
        updateUserUseCase = new UpdateUserUseCase(usersRepository);
    });

    it('should update the user successfully', async () => {
        usersRepository.users.push(user);
        await updateUserUseCase.execute(user.id, { name: 'Updated User 1'});

        expect(usersRepository.users[0]).toEqual({...user, name: 'Updated User 1'});
    });

    it('should throw an error if the user does not exist', async () => {
        await expect(updateUserUseCase.execute('non-existent-id', { name: 'Updated User 1' })).rejects.toBeInstanceOf(UserNotFoundError);
    });

    it('should return void on successful update', async () => {
        usersRepository.users.push(user);
        const output = await updateUserUseCase.execute(user.id, { name: 'Updated User 1'});

        expect(output).toBeUndefined();
    });

    it('should not update the password field', async () => {
        usersRepository.users.push(user);

        // @ts-expect-error
        await updateUserUseCase.execute(user.id, { password: 'newpassword' });

        expect(usersRepository.users[0].password).toBe(user.password);
    });

    it('should not update the id field', async () => {
        usersRepository.users.push(user);

        // @ts-expect-error
        await updateUserUseCase.execute(user.id, { id: 'new-id' });
        
        expect(usersRepository.users[0].id).toBe(user.id);
    });

});