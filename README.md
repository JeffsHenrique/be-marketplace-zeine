# MarketPlace BACKEND

## REGRAS DE NEGÓCIO

- [X] Deve ser possível se cadastrar;
    - [X] O usuário não deve poder se cadastrar com um e-mail duplicado;
- [X] Deve ser possível se autenticar;

- [*1] Deve ser possível o usuário ler, cadastrar, atualizar e deletar um produto
    - [*1.1] O produto cadastrado deve conter uma imagem, título, descrição, valor e categoria

- [X] Deve ser possível exibir todos os produtos cadastrados

## Requisitos não-funcionais

- [X] A senha do usuário precisa estar criptografada
- [X] Os dados da aplicação precisam estar persistidos em um banco PostgreSQL
- [X] O usuário deve ser identificado por um JWT
- [X] Utilizar o Multer para manipulação de imagem

## Observaçõpes

- *1: O usuário consegue ler, cadastrar e atualizar um produto;
- *1.1: O usuário consegue cadastrar um produto com título, descrição, valor e categoria.