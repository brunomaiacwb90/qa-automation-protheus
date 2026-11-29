import { test, expect } from '@playwright/test';

test('QA-004: Envio de dados para faturamento via API (POST)', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'Faturamento ERP - Ordem de Venda 1020',
      body: 'Status: Autorizado',
      userId: 1
    }
  });

  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body.title).toBe('Faturamento ERP - Ordem de Venda 1020');
});

test('QA-005: Consulta de pedido inexistente via API (GET - Negativo)', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/99999');

  expect(response.status()).toBe(404);
});