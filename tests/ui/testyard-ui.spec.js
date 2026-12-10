import { test, expect } from '@playwright/test';
import { TestYardPage } from '../../pages/TestYardPage.js';

// PASO 3 - Primera prueba de UI fase 5

test('La página principal carga correctamente', async ({ page }) => {

    await page.goto('https://testyard.onrender.com/');

    await expect(page).toHaveTitle(/TestYard/i);

});


// PASO 4 - Implementar las pruebas de TestYard

// TY-UI-01 Abrir página principal

test('TY-UI-01 Abrir página principal', async ({ page }) => {

    const testYardPage = new TestYardPage(page);

    await testYardPage.open();

    await expect(page).toHaveTitle(/TestYard/i);

    await expect(page.getByRole('heading', {
        name: 'Free QA practice website for test automation'
    })).toBeVisible();

});


// TY-UI-02 Completar formulario

test('TY-UI-02 Completar formulario', async ({ page }) => {

    const testYardPage = new TestYardPage(page);

    await testYardPage.openForm();

    await testYardPage.fillForm(
        'Alejandra',
        'QA',
        'ale.qa@example.com',
        '88888888' + '00',
        'Password123!',
        '30'
    );

    // Validar los datos ingresados

    await expect(testYardPage.firstName).toHaveValue('Alejandra');
    await expect(testYardPage.lastName).toHaveValue('QA');
    await expect(testYardPage.email).toHaveValue('ale.qa@example.com');
    await expect(testYardPage.phone).toHaveValue('8888888800');
    await expect(testYardPage.password).toHaveValue('Password123!');
    await expect(testYardPage.age).toHaveValue('30');
    await expect(testYardPage.gender).toBeChecked();
    await expect(testYardPage.country).toHaveValue('Canada');

    // Enviar el formulario y validar el resultado

    await testYardPage.submitForm();

    await expect(testYardPage.formSuccess).toBeVisible();

});


// TY-UI-03 Validar formulario vacío

test('TY-UI-03 Validar formulario vacío', async ({ page }) => {

    const testYardPage = new TestYardPage(page);

    await testYardPage.openForm();

    await testYardPage.submitForm();

    // Validar el mensaje de error general

    await expect(testYardPage.formError).toBeVisible();

    // Validar los mensajes de los campos obligatorios

    await expect(page.locator('#err-firstName'))
        .toBeVisible();

    await expect(page.locator('#err-email'))
        .toBeVisible();

    await expect(page.locator('#err-phone'))
        .toBeVisible();

    await expect(page.locator('#err-password'))
        .toBeVisible();

    await expect(page.locator('#err-age'))
        .toBeVisible();

    await expect(page.getByTestId('err-gender'))
        .toBeVisible();

    await expect(page.locator('#err-country'))
        .toBeVisible();

    await expect(testYardPage.formSuccess).not.toBeVisible();

});


// TY-UI-04 Interactuar con dropdown

test('TY-UI-04 Interactuar con dropdown', async ({ page }) => {

    const testYardPage = new TestYardPage(page);

    await testYardPage.openDropdown();

    await testYardPage.selectDropdownOption('banana');

    await expect(testYardPage.dropdown).toHaveValue('banana');

    await expect(testYardPage.selectedOption)
        .toHaveText('Selected: banana');

});


// TY-UI-05 Validar contenido dinámico

test('TY-UI-05 Validar contenido dinámico', async ({ page }) => {

    const testYardPage = new TestYardPage(page);

    await testYardPage.openDynamicContent();

    // Validar que el contenido no sea visible inicialmente

    await expect(testYardPage.dynamicContent).not.toBeVisible();

    await testYardPage.clickLoadContentButton();

    // Validar que el contenido sea visible después de cargar

    await expect(testYardPage.dynamicContent).toBeVisible();

    await expect(testYardPage.dynamicContent)
        .toHaveText('Hello World!');

});