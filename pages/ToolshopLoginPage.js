export class ToolshopLoginPage {

    constructor(page) {
        this.page = page;

        // Formulario de inicio de sesión
        this.email = page.locator('[data-test="email"]');
        this.password = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-submit"]');

        // Resultado del inicio de sesión
        this.loginError = page.locator('[data-test="login-error"]');
        this.accountTitle = page.locator('[data-test="page-title"]');
    }

    // Abrir página de inicio de sesión
    async open() {
        await this.page.goto(
            'https://practicesoftwaretesting.com/auth/login'
        );
    }

    // Iniciar sesión
    async login(email, password) {

        await this.email.fill(email);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}