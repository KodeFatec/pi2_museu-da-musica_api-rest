# Museu da Música de Itu — API REST

![Node.js](https://img.shields.io/badge/Node.js-CommonJS-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.x-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/Database-MySQL-4479A1?logo=mysql&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg)

API REST responsável por disponibilizar os dados e as funcionalidades da plataforma digital do **Museu da Música de Itu**. O projeto busca contribuir para que o acervo musical seja mantido acessível, relevante e vivo para as futuras gerações.

Este repositório contém o backend da aplicação, incluindo autenticação de usuários, acesso ao banco de dados e operações de consulta e gerenciamento das informações do museu, das músicas e dos itens do acervo.

## Sumário

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Arquitetura do projeto](#arquitetura-do-projeto)
- [Pré-requisitos](#pré-requisitos)
- [Instalação e configuração](#instalação-e-configuração)
- [Executando a API](#executando-a-api)
- [Documentação dos endpoints](#documentação-dos-endpoints)
- [Autenticação](#autenticação)
- [Respostas e códigos HTTP](#respostas-e-códigos-http)
- [Formatação e testes](#formatação-e-testes)
- [Equipe](#equipe)
- [Licença](#licença)

## Funcionalidades

- Cadastro e autenticação de usuários.
- Geração e validação de tokens JWT.
- Consulta e gerenciamento de músicas e artistas.
- Associação entre músicas e artistas.
- Consulta e gerenciamento de partituras, gêneros musicais e instrumentos.
- Organização do acervo por categorias e coleções.
- Associação de itens do acervo às coleções.
- Cadastro e consulta de mídias relacionadas aos itens do acervo.
- Registro e consulta da localização dos itens em salas do museu.
- Gerenciamento de músicas favoritas dos usuários.
- Registro e consulta do histórico de reprodução dos usuários.
- Consulta de trechos de letras associados às músicas.

## Tecnologias

| Tecnologia | Utilização |
|---|---|
| [Node.js](https://nodejs.org/) | Ambiente de execução JavaScript no servidor. |
| [Express 5](https://expressjs.com/) | Criação da API REST e organização das rotas. |
| [MySQL](https://www.mysql.com/) | Banco de dados relacional. |
| [mysql2](https://www.npmjs.com/package/mysql2) | Comunicação com o banco MySQL por meio de uma pool de conexões. |
| [JSON Web Token](https://jwt.io/) | Autenticação e proteção de rotas. |
| [bcryptjs](https://www.npmjs.com/package/bcryptjs) | Hash e verificação das senhas dos usuários. |
| [express-validator](https://express-validator.github.io/docs/) | Validação dos dados recebidos pela API. |
| [dotenv](https://www.npmjs.com/package/dotenv) | Carregamento das variáveis de ambiente. |
| [Prettier](https://prettier.io/) | Padronização da formatação do código. |

## Arquitetura do projeto

O código é organizado por responsabilidade, separando as rotas HTTP, os controllers, as regras de acesso ao banco, as validações e os middlewares.

```text
pi2_museu-da-musica_api-rest/
├── public/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   ├── database/
│   │   └── tables.sql
│   ├── middleware/
│   │   ├── autenticacaoJwt.js
│   │   └── validarResultado.js
│   ├── repositories/
│   ├── routes/
│   ├── validators/
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

- **config:** configuração e conexão com o banco de dados.
- **controllers:** tratamento das requisições e respostas HTTP.
- **database:** script SQL para criação das tabelas.
- **middleware:** autenticação JWT e tratamento do resultado das validações.
- **repositories:** consultas e operações persistentes no MySQL.
- **routes:** definição dos endpoints e dos métodos HTTP.
- **validators:** validação dos dados de entrada.
- **app.js:** configuração do Express, CORS e registro das rotas.
- **server.js:** inicialização do servidor HTTP.

## Pré-requisitos

Antes de executar o projeto, instale:

- [Node.js](https://nodejs.org/) e npm.
- [MySQL Server](https://dev.mysql.com/downloads/mysql/).
- Git, para clonar o repositório.

## Instalação e configuração

### 1. Clone o repositório

```bash
git clone https://github.com/KodeFatec/pi2_museu-da-musica_api-rest.git
cd pi2_museu-da-musica_api-rest
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Crie o banco de dados

O script SQL do projeto utiliza o banco `museu_musica`. Crie-o antes de executar o script:

```sql
CREATE DATABASE museu_musica;
```

Em seguida, na raiz do projeto, importe a estrutura das tabelas:

```bash
mysql -u root -p museu_musica < src/database/tables.sql
```

O comando solicitará a senha do usuário MySQL informado. Também é possível abrir e executar `src/database/tables.sql` por meio de uma ferramenta como o MySQL Workbench, após criar o banco.

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, utilizando `.env.example` como referência. No Windows PowerShell, você pode copiá-lo com:

```powershell
Copy-Item .env.example .env
```

Preencha os valores de acordo com o seu ambiente:

```env
PORT=3000
FRONTEND_ORIGIN=http://localhost:4200
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha_mysql
DB_NAME=museu_musica
JWT_SECRET=gere_uma_chave_secreta_forte
```

**Importante:**

- `DB_NAME` deve corresponder ao banco criado e utilizado pelo script SQL: `museu_musica`.
- `FRONTEND_ORIGIN` deve conter a origem exata do frontend autorizado a acessar a API. Ajuste a URL para o endereço utilizado no seu ambiente local ou de produção.
- `JWT_SECRET` deve ser substituído por uma chave forte e privada. Não compartilhe esse valor nem envie seu arquivo `.env` ao Git.
- A aplicação também aceita `JWT_EXPIRES_IN` para definir a duração do token. Quando a variável não é informada, o código utiliza `8h`.

## Executando a API

Com o banco de dados configurado e o arquivo `.env` preenchido, inicie o servidor em modo de desenvolvimento:

```bash
npm run dev
```

O script utiliza o recurso `--watch` do Node.js para reiniciar o servidor quando os arquivos monitorados forem alterados.

Com `PORT=3000`, a API ficará disponível em:

```text
http://localhost:3000/api
```

Para verificar se o servidor está respondendo, acesse `GET /api`. A resposta esperada é semelhante a:

```json
{
  "mensagem": "API REST Museu",
  "versao": "1.0.0"
}
```

## Documentação dos endpoints

Salvo indicação contrária, os endpoints abaixo utilizam o prefixo `/api`. Os parâmetros `:id`, `:id_musica`, `:id_artista`, `:idItem` e `:id_usuario` devem ser substituídos pelos identificadores correspondentes.

### Status da API

| Método | Endpoint | Acesso | Descrição |
|---|---|---|---|
| `GET` | `/api` | Público | Verifica se a API está respondendo e retorna sua versão. |

### Autenticação e usuários

A estrutura de autenticação é montada em `/api/auth`. O mesmo conjunto de rotas de usuários também está disponível pelo prefixo `/api/usuarios`.

| Método | Endpoint | Acesso | Descrição |
|---|---|---|---|
| `POST` | `/api/auth/cadastro` | Público | Cadastra um usuário e retorna um token JWT. |
| `POST` | `/api/auth/register` | Público | Alias para cadastro de usuário. |
| `POST` | `/api/auth/login` | Público | Autentica por e-mail ou CPF e senha. |
| `GET` | `/api/auth/me` | JWT | Retorna os dados do usuário autenticado. |
| `GET` | `/api/auth/perfis` | JWT | Retorna os perfis disponíveis. |
| `GET` | `/api/auth/:id/perfis` | JWT | Retorna os perfis associados à rota de usuário. |
| `GET` | `/api/auth` | JWT | Lista os usuários. |
| `GET` | `/api/auth/:id` | JWT | Consulta um usuário pelo identificador. |
| `PUT` | `/api/auth/:id` | JWT | Atualiza os dados de um usuário. |
| `DELETE` | `/api/auth/:id` | JWT | Remove um usuário. |

### Recursos do museu e do acervo

Nas rotas CRUD abaixo, as consultas `GET` são públicas. As operações de criação (`POST`), atualização (`PUT`) e exclusão (`DELETE`) exigem autenticação JWT.

| Recurso | Endpoint base | Operações disponíveis |
|---|---|---|
| Artistas | `/api/artistas` | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` |
| Músicas | `/api/musicas` | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` |
| Relação música-artista | `/api/musica-artista` | `GET /`, `POST /`, `PUT /:id_musica/:id_artista`, `DELETE /:id_musica/:id_artista` |
| Partituras | `/api/partituras` | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` |
| Gêneros musicais | `/api/generos-musicais` | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` |
| Instrumentos | `/api/instrumentos` | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` |
| Categorias | `/api/categorias` | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` |
| Itens do acervo | `/api/itens-acervo` | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` |
| Mídias | `/api/midias` | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` |
| Salas | `/api/salas` | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` |
| Trechos de letras | `/api/letra_trecho` | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` |

O recurso de gêneros musicais também possui o alias `/api/generos`.

### Coleções

| Método | Endpoint | Acesso | Descrição |
|---|---|---|---|
| `GET` | `/api/colecoes` | Público | Lista as coleções. |
| `GET` | `/api/colecoes/:id` | Público | Consulta uma coleção. |
| `GET` | `/api/colecoes/:id/itens` | Público | Lista os itens associados à coleção. |
| `GET` | `/api/colecoes/:id/musicas` | Público | Lista as músicas relacionadas à coleção. |
| `POST` | `/api/colecoes` | JWT | Cria uma coleção. |
| `POST` | `/api/colecoes/:id/itens` | JWT | Associa um item à coleção. |
| `PUT` | `/api/colecoes/:id` | JWT | Atualiza uma coleção. |
| `DELETE` | `/api/colecoes/:id` | JWT | Exclui uma coleção. |
| `DELETE` | `/api/colecoes/:id/itens/:idItem` | JWT | Remove um item da coleção. |

Para associar um item a uma coleção, envie o identificador do item no corpo da requisição:

```json
{
  "id_item": 1
}
```

### Localização dos itens do acervo

| Método | Endpoint | Acesso | Descrição |
|---|---|---|---|
| `GET` | `/api/itens-acervo/:id/localizacoes` | Público | Consulta o histórico de localizações de um item. |
| `GET` | `/api/itens-acervo/:id/localizacoes?atual=true` | Público | Consulta a localização atual do item. |
| `POST` | `/api/itens-acervo/:id/localizacoes` | JWT | Registra uma localização para o item. |
| `DELETE` | `/api/itens-acervo/:id/localizacoes/atual` | JWT | Encerra a localização ativa do item. |

### Museu

| Método | Endpoint | Acesso | Descrição |
|---|---|---|---|
| `GET` | `/api/museus/1` | Público | Consulta os dados do museu de identificador `1`. |

No estado atual do código, essa rota está habilitada para consulta do museu de ID `1`. As rotas de criação, atualização e exclusão do museu não estão habilitadas no arquivo de rotas.

### Músicas favoritas

Todas as rotas deste recurso exigem JWT e operam sobre o usuário autenticado.

| Método | Endpoint | Acesso | Descrição |
|---|---|---|---|
| `GET` | `/api/musicas-favoritas` | JWT | Lista as músicas favoritas do usuário autenticado. |
| `POST` | `/api/musicas-favoritas` | JWT | Adiciona uma música aos favoritos. |
| `DELETE` | `/api/musicas-favoritas/:id_musica` | JWT | Remove uma música dos favoritos do usuário autenticado. |

Exemplo de corpo para adicionar uma música aos favoritos:

```json
{
  "id_musica": 1
}
```

### Histórico de reprodução

Todas as rotas deste recurso exigem JWT. O histórico consultado e criado é associado ao usuário autenticado.

| Método | Endpoint | Acesso | Descrição |
|---|---|---|---|
| `GET` | `/api/historico_musica` | JWT | Lista o histórico do usuário autenticado. |
| `GET` | `/api/historico_musica/:id` | JWT | Consulta um registro do histórico do usuário autenticado. |
| `POST` | `/api/historico_musica` | JWT | Registra uma reprodução para o usuário autenticado. |
| `PUT` | `/api/historico_musica/:id` | JWT | Atualiza um registro do histórico. |
| `DELETE` | `/api/historico_musica/:id` | JWT | Exclui um registro do histórico. |

## Autenticação

A API utiliza **JSON Web Token (JWT)**. Após o cadastro ou login, o backend retorna um token que deve ser enviado nas rotas protegidas por meio do cabeçalho `Authorization`.

Formato do cabeçalho:

```http
Authorization: Bearer SEU_TOKEN
```

### Cadastro

`POST /api/auth/cadastro`

```json
{
  "nome": "Nome do usuário",
  "email": "usuario@exemplo.com",
  "senha": "senha123",
  "cpf": "12345678901",
  "telefone": "11999999999"
}
```

Os campos `cpf` e `telefone` são opcionais. A senha deve ter entre 6 e 72 caracteres. As senhas são armazenadas como hash utilizando `bcryptjs`.

### Login

`POST /api/auth/login`

É possível informar o e-mail ou CPF no campo `login`. O campo `email` também pode ser utilizado para informar o e-mail.

```json
{
  "login": "usuario@exemplo.com",
  "senha": "senha123"
}
```

Exemplo de resposta:

```json
{
  "token": "seu_token_jwt",
  "usuario": {
    "id_usuario": "uuid-do-usuario",
    "nome": "Nome do usuário",
    "cpf": "12345678901",
    "email": "usuario@exemplo.com",
    "telefone": "11999999999",
    "data_cadastro": "2026-01-01 12:00:00"
  }
}
```

O token utiliza o algoritmo `HS256`. Sua duração padrão é de 8 horas, podendo ser configurada pela variável `JWT_EXPIRES_IN`.

## Respostas e códigos HTTP

A API utiliza respostas JSON para retornar dados e mensagens de erro. Entre os códigos utilizados estão:

| Código | Significado |
|---|---|
| `200` | Requisição concluída com sucesso. |
| `201` | Registro criado com sucesso. |
| `204` | Operação concluída sem conteúdo de resposta, normalmente em exclusões. |
| `400` | Dados inválidos ou operação impedida por relacionamentos do banco. |
| `401` | Credenciais inválidas ou token ausente, inválido ou expirado. |
| `404` | Rota ou registro não encontrado. |
| `409` | Conflito com registro já existente, como e-mail ou CPF duplicado. |
| `500` | Erro interno do servidor. |

Nas rotas que recebem dados, envie o cabeçalho `Content-Type: application/json` e um corpo JSON válido.

## Formatação e testes

O projeto possui scripts para formatar e verificar a formatação dos arquivos com Prettier:

```bash
npm run format
npm run format:check
```

O script `npm test` ainda é apenas um placeholder no `package.json`; uma suíte automatizada de testes não está configurada neste repositório atualmente.

## Equipe

Desenvolvido no contexto do Projeto Integrador II, pela equipe:

- Bryan Castilho Garcia
- Eduardo Couss de Oliveira
- João Victor Batista Ferreira
- Nicolas Trabachini Spinelli
- Vinícius de Lucio Porto

Organização: [KodeFatec](https://github.com/KodeFatec)

## Licença

Este projeto está licenciado sob a [MIT License](LICENSE).
