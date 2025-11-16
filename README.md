# Estudo de Caso: App de Alunos (Web e Mobile)

[cite_start]Este projeto é um estudo de caso para desenvolver uma aplicação dividida em duas partes: Web (React + Vite) e Mobile (React Native + Expo), consumindo a mesma API REST de alunos[cite: 3, 6, 7].

## Estrutura do Projeto

O repositório está dividido em duas pastas principais:

* `/web`: Contém a aplicação Web feita com React, Vite e Vitest.
* `/mobile`: Contém a aplicação Mobile feita com React Native e Expo.

---

## 🚀 Parte 1: Aplicação Web

### Instalação e Execução

1.  Navegue até a pasta web:
    ```bash
    cd web
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Para rodar localmente em modo de desenvolvimento:
    ```bash
    npm run dev
    ```

### [cite_start]Rotas Implementadas 

* `/`: Página principal, lista todos os alunos.
* `/detalhes/:id`: Página de detalhes, mostra as informações de um aluno específico.

### [cite_start]Testes (Vitest) [cite: 58]

Para rodar os testes automatizados, execute:
```bash
npm test