import { expect } from '@playwright/test';

export class ToolshopHomePage {

    constructor(page) {
        this.page = page;

        // Catálogo de productos
        this.products = page.locator('[data-test="product-name"]');

        // Buscador
        this.searchInput = page.locator('[data-test="search-query"]');
        this.searchButton = page.locator('[data-test="search-submit"]');
        this.searchTerm = page.locator('[data-test="search-term"]');

        // Filtro por categoría
        this.hammerCategory = page.getByRole('checkbox', {
            name: 'Hammer',
            exact: true
        });
    }

    // Abrir página principal
    async open() {

        await this.page.goto(
            'https://practicesoftwaretesting.com/',
            {
                waitUntil: 'domcontentloaded'
            }
        );

        // Se valida que Cloudflare no esté bloqueando
        // el acceso a la aplicación.

        await expect(this.page)
            .not.toHaveTitle(/Just a moment/i);
    }

    // Buscar producto
    async searchProduct(product) {
        await this.searchInput.fill(product);
        await this.searchButton.click();
    }

    // Filtrar por categoría
    async filterByCategory() {
        await this.hammerCategory.check();
    }
}