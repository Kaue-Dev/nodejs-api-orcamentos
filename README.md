# API de orçamentos

API em **TypeScript** com **Express 5** para cadastrar, consultar, atualizar e excluir orçamentos de serviços. Cada orçamento reúne o nome do cliente, a descrição do serviço e o valor combinado.

[Como executar](#como-executar) · [Rotas](#rotas) · [Exemplo com curl](#exemplo-com-curl) · [Validação](#validação)

A API usa o **Firebase Admin SDK** para salvar os dados na coleção `orcamentos` do **Cloud Firestore**. Os orçamentos e seus IDs permanecem disponíveis após reiniciar o servidor.

## Como executar

### 1. Instale as dependências

Use [Node.js](https://nodejs.org/) 22 ou superior e [Bun](https://bun.sh/).

```bash
git clone https://github.com/Kaue-Dev/nodejs-api-orcamentos.git
cd nodejs-api-orcamentos
bun install --frozen-lockfile
```

### 2. Configure o Firebase

1. No [Firebase Console](https://console.firebase.google.com/), selecione um projeto de desenvolvimento e crie o banco `(default)` do Cloud Firestore, caso ainda não exista.
2. Em **Configurações do projeto → Contas de serviço**, obtenha uma chave JSON de uma conta com acesso de leitura e escrita ao Firestore. Guarde o arquivo fora do repositório.
3. Crie um arquivo `.env` na raiz do projeto. Substitua o caminho de exemplo pelo caminho absoluto da chave no seu computador.

```dotenv
GOOGLE_APPLICATION_CREDENTIALS=/caminho/para/conta-de-servico.json
```

> [!IMPORTANT]
> Mantenha a chave JSON e o `.env` fora do Git. Os exemplos de escrita alteram o banco do projeto associado à credencial.

### 3. Inicie o servidor

```bash
bun run dev
```

O comando de desenvolvimento compila o TypeScript e reinicia o servidor quando o código muda. Com o terminal aberto, acesse [localhost:3000/status](http://localhost:3000/status) para conferir se a API está online.

Para testar também a conexão com o Firestore, abra [localhost:3000/orcamentos](http://localhost:3000/orcamentos). Se o banco estiver vazio, a resposta esperada é `200 OK` com `[]`. A primeira criação de orçamento cria a coleção automaticamente.

## Rotas

A URL base é `http://localhost:3000`. Substitua `:id` pelo ID do documento retornado na criação ou na listagem.

| Método | Caminho | Resultado | Sucesso |
| --- | --- | --- | --- |
| `GET` | `/` | Mensagem de boas-vindas | 200 |
| `GET` | `/status` | Estado e versão da API | 200 |
| `GET` | `/orcamentos` | Lista de orçamentos | 200 |
| `GET` | `/orcamentos/:id` | Orçamento solicitado | 200 |
| `POST` | `/orcamentos` | Orçamento criado com ID do Firestore | 201 |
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

A API responde com `201 Created` e inclui o ID gerado pelo Firestore.

```json
{
  "id": "x7Kp9Lm2Qr5Tv8Wn3YsA",
  "cliente": "Estúdio Aurora",
  "servico": "Site institucional",
  "valor": 2500
}
```

### 2. Altere apenas o valor

Substitua o ID de exemplo pelo que você recebeu. Nesta API, o `PUT` aceita atualizações parciais e preserva os campos omitidos.

```bash
ID="x7Kp9Lm2Qr5Tv8Wn3YsA"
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
