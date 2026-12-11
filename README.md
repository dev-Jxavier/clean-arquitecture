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

```
src/
├── shared/
│   ├── errors/                 # AppError: erro base da aplicação
│   ├── application/
│   │   ├── errors/             # Erros de negócio (EmailAlreadyInUse, UserNotFound)
│   │   └── gateways/           # Contratos de serviços externos (HashGateway)
│   └── infra/
│       └── gateways/           # Implementações concretas (AuthenticationHashGateway) + módulo Nest
└── users/
    ├── entities/               # Entidade User
    ├── dto/                    # Dados de entrada (CreateUserDto, UpdateUserDto)
    ├── repositories/           # Contrato UsersRepository + implementação Prisma
    ├── services/               # Casos de uso: um serviço por ação (Create, Find, Update, Delete)
    ├── users.controller.ts     # Camada HTTP: só recebe e delega
    └── users.module.ts         # Liga contratos às implementações
```

### Ideias que estou aplicando

- **Contratos como classes abstratas** (`UsersRepository`, `HashGateway`): os casos de uso dependem do contrato, nunca da implementação.
- **Inversão de dependência com o Nest**: os módulos registram `{ provide: Contrato, useClass: Implementacao }`, então trocar Prisma por outro banco (ou o hash por outra lib) não mexe nos casos de uso.
- **Um caso de uso por serviço**: `UsersCreateService`, `UsersUpdateService` etc., cada um com uma responsabilidade.
- **Erros de domínio próprios**: os casos de uso lançam erros como `UserNotFoundError` em vez de exceções HTTP; traduzir para status HTTP fica com a camada de fora.

## Rodando o projeto

```bash
npm install
npm run start:dev   # desenvolvimento
npm test            # testes
npm run lint        # lint
```
