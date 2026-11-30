# 📚 Papelaria – App Flutter

App **Flutter** para gerenciar os produtos de uma papelaria: listar, cadastrar, editar e excluir.
O app consome uma **API REST em Node.js** (pasta [`api/`](api/)) ligada a um banco MySQL/MariaDB.

Prova P2 – CMP2304 Tecnologia de Construção de Software I – Tema: **Papelaria**

## Funcionalidades do app

- **Lista de produtos** com nome, categoria e preço (puxe para atualizar)
- **Cadastro** de produto (botão *Novo produto*)
- **Edição** (toque em um produto)
- **Exclusão** com confirmação
- Validação dos campos e mensagens de erro da API na tela

## Estrutura

```
papelaria-flutter/
├── lib/                              # App Flutter
│   ├── main.dart
│   ├── config.dart                   # URL da API
│   ├── models/produto.dart           # modelo (id, nome, categoria, preco)
│   ├── services/produto_service.dart # chamadas HTTP (GET/POST/PUT/DELETE)
│   └── screens/
│       ├── produto_lista_screen.dart
│       └── produto_form_screen.dart
├── pubspec.yaml
└── api/                              # Back-end: API REST em Node.js
    ├── server.js
    ├── app.js                        # Express, morgan, body-parser, CORS
    ├── src/config/db.js              # conexão MySQL/MariaDB (módulo mysql)
    ├── src/routes/produtoRoutes.js
    ├── src/controllers/produtoController.js
    ├── database/script.sql           # criação do banco e da tabela
    └── postman_collection.json
```

## Como rodar

### 1. Banco de dados
```bash
mysql -u root -p < api/database/script.sql
```

### 2. API (Node.js)
```bash
cd api
npm install
cp .env.example .env     # ajuste usuário/senha do banco
npm start                # nodemon server.js -> http://localhost:3000
```

### 3. App Flutter
Na raiz do repositório:
```bash
flutter create .         # gera as pastas de plataforma (android, web, windows...)
flutter pub get
flutter run -d chrome    # ou windows / emulador Android
```

URL da API em `lib/config.dart`:
- Web/Desktop: `http://localhost:3000`
- Emulador Android: `http://10.0.2.2:3000`
- Celular físico: IP do computador na rede

> **Android:** como a API usa HTTP, adicione `android:usesCleartextTraffic="true"`
> na tag `<application>` de `android/app/src/main/AndroidManifest.xml`
> e a permissão `<uses-permission android:name="android.permission.INTERNET"/>`.

## API REST – rotas

| Método | Rota           | Descrição               | Respostas      |
|--------|----------------|-------------------------|----------------|
| GET    | /produto       | Lista todos os produtos | 200            |
| GET    | /produto/:id   | Busca um produto        | 200, 400, 404  |
| POST   | /produto       | Cadastra um produto     | 201, 400       |
| PUT    | /produto/:id   | Atualiza um produto     | 200, 400, 404  |
| DELETE | /produto/:id   | Remove um produto       | 200, 400, 404  |

Corpo (POST/PUT):
```json
{ "nome": "Caneta esferográfica azul", "categoria": "Escrita", "preco": 2.50 }
```

- SQL com parâmetros (`?`) em todas as consultas
- Falha de conexão com o banco → `503`; erro de SQL → `500`; JSON inválido → `400`
- Respostas sempre em JSON
- Para testar no **Postman**, importe `api/postman_collection.json`
