## Project of authentication

### Typical use case

```
sign-in-sign-up
└── packages
    ├── web
    │   ├── src
    │   └── package.json
    ├── server
    │   ├── src
    │   └── package.json
    └── package.json
```

<img alt="Layout" src="./packages/web/src/assets/image/destop-mobile.png">


## 🚀 Technologies

Technologies that I used to develop this application

- [Node.js](https://nodejs.org/en/) 24.11+ (24 LTS) or 26+
- [ReactJS](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Express](https://expressjs.com/pt-br/)
- [TypeORM](https://typeorm.io/#/)
- [SQLite](https://www.sqlite.org/)
- [React Router DOM](https://reacttraining.com/react-router/)
- [JSON Web Tokens](https://jwt.io/)

### Requirements

- [Node.js](https://nodejs.org/en/) 24.11+ (24 LTS) or 26+
- [npm](https://www.npmjs.com/)


## 💻 Getting started

Import the `Auth.postman_collection.json` on Insomnia App or click on [Run in postman](#postimanButton) button

**Clone the project and access the folder**

 $ git clone git@github.com:Joandysson/sign-in-sipn-up.git

```
# Install

$ npm ci

# Fresh test database only: set TYPEORM_DATABASE to an unused SQLite path before running migrations.
# Existing historical migrations can drop tables; back up existing databases and verify migration history before running them.

$ npm run server -- typeorm -- migration:run

# Run server

$ npm run server -- dev

# Run web

$ npm run web -- start

```


> by Joandysson Gama [See my linkedin](https://www.linkedin.com/in/joandysson-gama-63360150/)
