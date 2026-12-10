import { test, expect } from '@playwright/test';

// PASO 4 - POST fase 5

// Se cambia el campo email por job, ya que en las pruebas
// realizadas anteriormente en Postman se comprobó que TestYard
// requiere los campos name y job para crear un usuario.
// Si no se incluye el campo job, retorna un error 400.

test('Crear un usuario', async ({ request }) => {

    const response = await request.post(
        'https://testyard.onrender.com/api/users',
        {
            headers: {
                'X-Sandbox': process.env.TESTYARD_SANDBOX_ID
            },
            data: {
                name: 'QA Student',
                job: 'QA Automation Engineer'
            }
        }
    );

    expect(response.status()).toBe(201);
});


// PASO 5 - Implementar los escenarios

// TY-API-01 Consultar usuarios

test('TY-API-01 Consultar usuarios', async ({ request }) => {

    const response = await request.get(
        'https://testyard.onrender.com/api/users',
        {
            headers: {
                'X-Sandbox': process.env.TESTYARD_SANDBOX_ID
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.success).toBe(true);
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);

    expect(body.data[0]).toHaveProperty('id');
    expect(body.data[0]).toHaveProperty('name');
    expect(body.data[0]).toHaveProperty('job');
});


// TY-API-02 Crear usuario válido

test('TY-API-02 Crear usuario válido', async ({ request }) => {

    const user = {
        name: 'Alejandra QA',
        job: 'QA Automation Engineer'
    };

    const response = await request.post(
        'https://testyard.onrender.com/api/users',
        {
            headers: {
                'X-Sandbox': process.env.TESTYARD_SANDBOX_ID
            },
            data: user
        }
    );

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.success).toBe(true);
    expect(typeof body.data.id).toBe('number');
    expect(body.data.name).toBe(user.name);
    expect(body.data.job).toBe(user.job);
});

// TY-API-03 Consultar usuario específico

test('TY-API-03 Consultar usuario específico', async ({ request }) => {

    const userId = 13;

    const response = await request.get(
        `https://testyard.onrender.com/api/users/${userId}`,
        {
            headers: {
                'X-Sandbox': process.env.TESTYARD_SANDBOX_ID
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.success).toBe(true);
    expect(typeof body.data).toBe('object');

    expect(body.data).toHaveProperty('id');
    expect(body.data).toHaveProperty('name');
    expect(body.data).toHaveProperty('job');

    expect(body.data.id).toBe(userId);
});

// TY-API-04 Actualizar usuario

test('TY-API-04 Actualizar usuario', async ({ request }) => {

    const userId = 13;

    const user = {
        name: 'Alejandra QA',
        job: 'Senior QA Automation Engineer'
    };

    const response = await request.put(
        `https://testyard.onrender.com/api/users/${userId}`,
        {
            headers: {
                'X-Sandbox': process.env.TESTYARD_SANDBOX_ID
            },
            data: user
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    // validaciones

    expect(body.success).toBe(true);
    expect(typeof body.data).toBe('object');

    expect(body.data).toHaveProperty('id');
    expect(body.data).toHaveProperty('name');
    expect(body.data).toHaveProperty('job');

    expect(body.data.id).toBe(userId);
    expect(body.data.name).toBe(user.name);
    expect(body.data.job).toBe(user.job);

});

// TY-API-05 Validar respuesta de error

test('TY-API-05 Validar respuesta de error', async ({ request }) => {

    const response = await request.post(
        'https://testyard.onrender.com/api/users',
        {
            headers: {
                'X-Sandbox': process.env.TESTYARD_SANDBOX_ID
            },
            data: {
                name: 'Alejandra QA'
            }
        }
    );

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body.success).toBe(false);
    expect(body.message).toBe('Validation failed');
    expect(body.errors[0].field).toBe('job');
    expect(body.errors[0].message).toContain('job is required');
    expect(body).not.toHaveProperty('data');
});