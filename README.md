# Clean Architecture com NestJS

> 📚 **Projeto de estudo.** Repositório para praticar Clean Architecture.

> ⚠️ **Em constante mudança.** A arquitetura está sendo implementada aos poucos, conforme estudo. A estrutura, os nomes e as decisões abaixo podem mudar (e provavelmente vão).

## Objetivo

Construir uma API simples (CRUD de usuários) aplicando os princípios da Clean Architecture:

- Regras de negócio **independentes** de framework, banco de dados e bibliotecas externas.
- Dependências apontando **para dentro**: a aplicação define contratos (classes abstratas) e a infraestrutura os implementa.
- Implementações trocáveis via injeção de dependência do NestJS.

## Stack

- NestJS + TypeScript
- Vitest (testes)
- Oxlint + Prettier
- `@nestjs/authentication` (hash de senha)
- Prisma (planejado — o repositório ainda está como esboço)

## Como está estruturado até agora

Cada módulo é dividido em três camadas, e as dependências só apontam para dentro: `infra → application → domain`.

```
src/
├── shared/
│   ├── application/
│   │   ├── errors/             # AppError: erro base da aplicação
│   │   └── gateways/           # Contratos de serviços externos (HashGateway)
│   └── infra/
│       └── gateways/           # AuthenticationHashGateway + HashGatewayModule
└── users/
    ├── domain/                 # Entidade User
    ├── application/
    │   ├── errors/             # Erros do módulo (EmailAlreadyInUse, UserNotFound)
    │   ├── repositories/       # Contrato UsersRepository
    │   └── use-cases/          # Create, FindAll, FindOne, Update, ChangePassword, Delete
    ├── infra/
    │   ├── database/           # PrismaUsersRepository + PrismaUsersRepositoryModule
    │   └── http/               # UsersController + DTOs (só recebe e delega)
    └── users.module.ts         # Liga contratos às implementações
```

### Ideias que estou aplicando

- **Contratos como classes abstratas** (`UsersRepository`, `HashGateway`): os casos de uso dependem do contrato, nunca da implementação.
- **Inversão de dependência com o Nest**: os módulos registram `{ provide: Contrato, useClass: Implementacao }`, então trocar Prisma por outro banco (ou o hash por outra lib) não mexe nos casos de uso.
- **Um caso de uso por classe**: `CreateUserUseCase`, `UpdateUserUseCase` etc., cada um com um único método `execute()`.
- **Input/Output próprios dos casos de uso**: cada use case define seus tipos (`CreateUserInput`, `FindOneUserOutput`...) e não depende dos DTOs HTTP. As saídas nunca expõem a senha (`Omit<User, 'password'>`).
- **Erros de domínio próprios**: os casos de uso lançam erros como `UserNotFoundError` em vez de exceções HTTP; traduzir para status HTTP fica com a camada de fora.
- **Erros ficam no módulo dono**: só o `AppError` é compartilhado; erros de usuário moram em `users/application/errors/`.
- **Regras de negócio nos casos de uso**: criar usuário com e-mail repetido lança `EmailAlreadyInUseError`; atualizar, trocar a senha ou deletar um usuário inexistente lança `UserNotFoundError`.
- **Troca de senha separada da atualização**: `UpdateUserUseCase` não mexe na senha; a troca fica no `ChangeUserPasswordUseCase`, que gera o hash via `HashGateway`.
- **Infra empacotada em módulos Nest**: `PrismaUsersRepositoryModule` e `HashGatewayModule` (que também registra o `PasswordHasher`) exportam só o contrato, e o `UsersModule` apenas os importa.

## Rodando o projeto

```bash
npm install
npm run start:dev   # desenvolvimento
npm test            # testes
npm run lint        # lint
```
