
# QA Automation Protheus
[![Testes Automatizados - Playwright](https://github.com/brunomaiacwb90/qa-automation-protheus/actions/workflows/playwright.yml/badge.svg)](https://github.com/brunomaiacwb90/qa-automation-protheus/actions/workflows/playwright.yml)

Portfólio de automação de testes de ERP com Playwright e TypeScript, utilizando cenários inspirados no TOTVS Protheus.

## Sobre o projeto

Este projeto demonstra testes automatizados em um ERP Simulado, desenvolvido em HTML para fins de estudo e portfólio.

Os testes são inspirados em processos de sistemas ERP, sem utilizar uma instalação real do TOTVS Protheus.

## Tecnologias utilizadas

- Playwright
- TypeScript
- Node.js
- Visual Studio Code
- Git e GitHub

## Cenários automatizados

| ID | Cenário | Resultado |
|---|---|---|
| QA-001 | Login com credenciais válidas | Aprovado |
| QA-002 | Login com credenciais inválidas | Aprovado |
| QA-003 | Consulta de pedido faturado via API (GET) | Aprovado |
| QA-004 | Envio de dados para faturamento via API (POST) | Aprovado |
| QA-005 | Consulta de pedido inexistente via API (GET 404) | Aprovado |

## Como executar os testes

Instale as dependências:

```bash
npm install
npx playwright install chromium
```

Execute todos os testes:

```bash
npx playwright test
```

Visualize o relatório:

```bash
npx playwright show-report
```

## Evidências

![QA-001 e QA-002 aprovados](tests/playwright/evidencias/QA-001-QA-002-testes-aprovados.png)
![QA-003 - Consulta de pedido faturado via API](tests/playwright/evidencias/QA-003-consulta-api.png)
![QA-004 - Envio de dados para faturamento via API](tests/playwright/evidencias/QA-004-faturamento-api.png)

## 🧪 Testes Automatizados de API (Postman)

Suíte de validação funcional e de contrato para os endpoints do módulo de Faturamento do ERP Protheus, estruturada na collection [`ERP Protheus - API Faturamento.postman_collection.json`](./erp-simulado/postman/ERP%20Protheus%20-%20API%20Faturamento.postman_collection.json).

### Cenários Cobertos

| ID | Cenário | Método | Endpoint | Status Esperado | Validações (Scripts) |
| :--- | :--- | :---: | :--- | :---: | :--- |
| **QA-003** | Consulta de Pedido Faturado | `GET` | `/posts/1` | `200 OK` | Status HTTP 200 e integridade do ID do pedido retornado |
| **QA-004** | Envio de Faturamento (Ordem de Venda) | `POST` | `/posts` | `201 Created` | Status HTTP 201 e confirmação dos dados da Ordem de Venda (`PV-004512`, `Cliente`, `TES`) |
| **QA-005** | Consulta de Pedido Inexistente (Negativo) | `GET` | `/posts/99999` | `404 Not Found` | Tratamento de erro HTTP 404 para registro não encontrado |

### Como Executar
1. Importe o arquivo `.json` localizado em `erp-simulado/postman/` no **Postman**.
2. Selecione o ambiente **Ambiente Homologacao**.
3. Execute a suíte completa via **Collection Runner** (5/5 asserções aprovadas).

## Próximos passos

- Ampliar os cenários de autenticação
- Implementar testes de funcionalidades de ERP
- Organizar os testes por módulos
- Integrar a execução automatizada ao GitHub Actions
