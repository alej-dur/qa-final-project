import { test, expect } from '@playwright/test';

// PASO 3 - GET fase 4

test('Consultar lista de productos', async ({ request }) => {

    const response = await request.get(
        'https://api.practicesoftwaretesting.com/products'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toBeTruthy();
});


// PASO 5 - Implementar los escenarios

// TS-API-01 Consultar productos

test('TS-API-01 Consultar productos', async ({ request }) => {

    const response = await request.get(
        'https://api.practicesoftwaretesting.com/products'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);

    expect(body.data[0]).toHaveProperty('id');
    expect(body.data[0]).toHaveProperty('name');
    expect(body.data[0]).toHaveProperty('price');
});


// TS-API-02 Consultar categorías

test('TS-API-02 Consultar categorías', async ({ request }) => {

    const response = await request.get(
        'https://api.practicesoftwaretesting.com/categories'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);

    expect(body[0]).toHaveProperty('id');
    expect(body[0]).toHaveProperty('name');
});


// TS-API-03 Consultar marcas

test('TS-API-03 Consultar marcas', async ({ request }) => {

    const response = await request.get(
        'https://api.practicesoftwaretesting.com/brands'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);

    expect(body[0]).toHaveProperty('id');
    expect(body[0]).toHaveProperty('name');
});


// TS-API-04 Consultar un producto específico

test('TS-API-04 Consultar un producto específico', async ({ request }) => {

    // Se consulta la lista de productos para obtener un ID válido.

    const productsResponse = await request.get(
        'https://api.practicesoftwaretesting.com/products'
    );

    expect(productsResponse.status()).toBe(200);

    const productsBody = await productsResponse.json();

    expect(productsBody.data.length).toBeGreaterThan(0);

    const productId = productsBody.data[0].id;

    const response = await request.get(
        `https://api.practicesoftwaretesting.com/products/${productId}`
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(typeof body).toBe('object');

    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('name');
    expect(body).toHaveProperty('price');

    expect(body.id).toBe(productId);
    expect(body.name).toBe(productsBody.data[0].name);
    expect(body.price).toBe(productsBody.data[0].price);
});


// TS-API-05 Validar autenticación con credenciales incorrectas

test('TS-API-05 Validar autenticación con credenciales incorrectas', async ({ request }) => {

    const response = await request.post(
        'https://api.practicesoftwaretesting.com/users/login',
        {
            data: {
                email: 'qa-invalid@example.com',
                password: 'invalidPassword'
            }
        }
    );

    expect(response.status()).toBe(401);

    const body = await response.json();

    expect(body).not.toHaveProperty('access_token');
    expect(body).not.toHaveProperty('password');
}); 


