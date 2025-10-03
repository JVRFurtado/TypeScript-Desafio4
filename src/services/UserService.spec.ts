import { User, UserService } from "./UserService"

describe('UserService', () => {
    const mockDb: User[] = []
    const userService = new UserService(mockDb);

    it('Deve adicionar um novo usuário', () => {
        const mockConsole = jest.spyOn(global.console, 'log')
        userService.createUser('carlos', 'carlos@test.com');
        expect(mockConsole).toHaveBeenCalledWith('DB atualizado', mockDb)
    })

    it('Deve deletar um usuário por email', () => {
        const mockConsole = jest.spyOn(global.console, 'log').mockImplementation(() => {})
        userService.createUser('ana', 'ana@test.com');
        const deleted = userService.deleteUserByEmail('ana@test.com')
        expect(deleted).toBe(true)
        expect(mockDb.find(u => u.email === 'ana@test.com')).toBeUndefined()
    })

    it('Deve retornar false ao tentar deletar usuário inexistente', () => {
        const deleted = userService.deleteUserByEmail('naoexiste@test.com')
        expect(deleted).toBe(false)
    })
})