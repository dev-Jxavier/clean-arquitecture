import { InMemoryUsersRepository } from "../../../../test/repositories/in-memory-users.repository.js";
import { User } from "../../domain/user.entity.js";
import { UserNotFoundError } from "../errors/user-not-found.error.js";
import { DeleteUserUseCase } from "./delete-user.use-case.js";

describe('DeleteUserUseCase', () => {
    let usersRepository: InMemoryUsersRepository;
    let deleteUserUseCase: DeleteUserUseCase;

    const user: User = {
        id: '1',
        name: 'User 1',
        email: 'user1@example.com',
        password: 'password1'
    };

    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository();
        deleteUserUseCase = new DeleteUserUseCase(usersRepository);
    });

    it('should delete a user if it exists', async () => {
        usersRepository.users.push(user);
        await deleteUserUseCase.execute(user.id);

        expect(usersRepository.users.length).toBe(0);
    });

    it('should throw an error if the user does not exist', async () => {
        await expect(deleteUserUseCase.execute('non-existent-id')).rejects.toBeInstanceOf(UserNotFoundError);
    });

    it('should not return the deleted user', async () => {
        usersRepository.users.push(user);
        await deleteUserUseCase.execute(user.id);

        const deletedUser = await usersRepository.findById(user.id);
        
        expect(deletedUser).toBeNull();
    });

});