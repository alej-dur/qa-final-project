import { test, expect } from '@playwright/test';
import { ToolshopHomePage } from '../../pages/ToolshopHomePage.js';
import { ToolshopLoginPage } from '../../pages/ToolshopLoginPage.js';

// PASO 5 - Implementar las pruebas de Toolshop

// TS-UI-01 Abrir página principal

test('TS-UI-01 Abrir página principal', async ({ page }) => {

    const home = new ToolshopHomePage(page);

    await home.open();

    await expect(page).toHaveTitle(/Practice Software Testing/i);

    await expect(home.products.first()).toBeVisible();

});


// TS-UI-02 Buscar producto

test('TS-UI-02 Buscar producto', async ({ page }) => {

    const home = new ToolshopHomePage(page);

    await home.open();

    await home.searchProduct('Hammer');

    await expect(home.searchTerm).toHaveText('Hammer');

    await expect(home.products.first()).toBeVisible();

    await expect(home.products.first()).toContainText(/hammer/i);

    // Validar los nombres de todos los productos encontrados

    const products = await home.products.allTextContents();

    for (const product of products) {
        expect(product.toLowerCase()).toContain('hammer');
    }

});


// TS-UI-03 Filtrar por categoría

test('TS-UI-03 Filtrar por categoría', async ({ page }) => {

    const home = new ToolshopHomePage(page);

    await home.open();

    await home.filterByCategory();

    await expect(home.hammerCategory).toBeChecked();

    await expect(home.products.first()).toBeVisible();

    await expect(home.products.first()).toContainText(/hammer/i);

    // Validar los productos de la categoría seleccionada

    const products = await home.products.allTextContents();

    for (const product of products) {
        expect(product.toLowerCase()).toContain('hammer');
    }

});


// TS-UI-04 Iniciar sesión correctamente

test('TS-UI-04 Iniciar sesión correctamente', async ({ page }) => {

    const loginPage = new ToolshopLoginPage(page);

    await loginPage.open();

    await loginPage.login(
        process.env.TOOLSHOP_EMAIL,
        process.env.TOOLSHOP_PASSWORD
    );

    await expect(page).toHaveURL(/\/account/);

    await expect(loginPage.accountTitle).toBeVisible();

    await expect(loginPage.accountTitle).toHaveText(/My account/i);

    await expect(loginPage.loginError).not.toBeVisible();

});


// TS-UI-05 Login con credenciales incorrectas

test('TS-UI-05 Login con credenciales incorrectas', async ({ page }) => {

    const loginPage = new ToolshopLoginPage(page);

    await loginPage.open();

    await loginPage.login(
        'qa-invalid@example.com',
        'invalidPassword'
    );

    await expect(loginPage.loginError).toBeVisible();

    await expect(loginPage.loginError)
        .toContainText(/invalid/i);

    await expect(page).toHaveURL(/\/auth\/login/);

});