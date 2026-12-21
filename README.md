# API de orçamentos

API em **TypeScript** com **Express 5** para cadastrar, consultar, atualizar e excluir orçamentos de serviços. Cada orçamento reúne o nome do cliente, a descrição do serviço e o valor combinado.

[Como executar](#como-executar) · [Rotas](#rotas) · [Exemplo com curl](#exemplo-com-curl) · [Validação](#validação)

> [!NOTE]
> Os dados ficam em memória. A cada reinício, a API volta aos dois orçamentos de exemplo e gera novos IDs. Não é preciso configurar um banco de dados.

## Como executar

Instale o [Node.js](https://nodejs.org/) para executar o servidor e o [Bun](https://bun.sh/) para gerenciar as dependências.

```bash
git clone https://github.com/Kaue-Dev/nodejs-api-orcamentos.git
cd nodejs-api-orcamentos
bun install --frozen-lockfile
bun run dev
```

O comando de desenvolvimento compila o TypeScript e reinicia o servidor quando o código muda. Com o terminal aberto, acesse [localhost:3000/status](http://localhost:3000/status) para conferir se a API está online.

## Rotas

A URL base é `http://localhost:3000`. Substitua `:id` pelo UUID retornado na criação ou na listagem.

| Método | Caminho | Resultado | Sucesso |
| --- | --- | --- | --- |
| `GET` | `/` | Mensagem de boas-vindas | 200 |
| `GET` | `/status` | Estado e versão da API | 200 |
| `GET` | `/orcamentos` | Lista de orçamentos | 200 |
| `GET` | `/orcamentos/:id` | Orçamento solicitado | 200 |
| `POST` | `/orcamentos` | Orçamento criado com um novo UUID | 201 |
| `PUT` | `/orcamentos/:id` | Orçamento atualizado | 200 |
| `DELETE` | `/orcamentos/:id` | Confirmação da exclusão | 200 |

## Exemplo com curl

### 1. Crie um orçamento

Em outro terminal, envie os três campos obrigatórios em JSON.

```bash
curl -X POST http://localhost:3000/orcamentos \
  -H 'Content-Type: application/json' \
  -d '{"cliente":"Estúdio Aurora","servico":"Site institucional","valor":2500}'
```

A API responde com `201 Created` e gera um ID para o orçamento.

```json
{
  "id": "ddadc9c5-5fd4-49db-a391-79d70bd87e7e",
  "cliente": "Estúdio Aurora",
  "servico": "Site institucional",
  "valor": 2500
}
```

### 2. Altere apenas o valor

Substitua o ID de exemplo pelo que você recebeu. Nesta API, o `PUT` aceita atualizações parciais e preserva os campos omitidos.

```bash
ID="ddadc9c5-5fd4-49db-a391-79d70bd87e7e"
curl -X PUT "http://localhost:3000/orcamentos/$ID" \
  -H 'Content-Type: application/json' \
  -d '{"valor":3000}'
```

### 3. Confira o resultado

```bash
curl "http://localhost:3000/orcamentos/$ID"
```

O valor agora é `3000`. O cliente, o serviço e o ID permanecem iguais.

## Validação

| Campo | Tipo | Regra |
| --- | --- | --- |
| `cliente` | Texto | Não pode estar vazio nem conter apenas espaços |
| `servico` | Texto | Segue a mesma regra de `cliente` |
| `valor` | Número | Deve ser finito e maior ou igual a zero |

O `POST` exige os três campos. O `PUT` exige pelo menos um deles. A API ignora propriedades extras e mantém o controle do `id`.

**400 Bad Request** — Se algum campo for inválido, a API rejeita a operação inteira. Por exemplo, enviar `{"valor":-1}` gera a resposta abaixo.

```json
{
  "message": "O campo valor deve ser um número não negativo"
}
```

**404 Not Found** — O ID informado na consulta, atualização ou exclusão não existe.
