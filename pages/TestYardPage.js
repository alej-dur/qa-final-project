export class TestYardPage {

    constructor(page) {
        this.page = page;

        // Formulario
        this.firstName = page.locator('#firstName');
        this.lastName = page.locator('#lastName');
        this.email = page.locator('#email');
        this.phone = page.locator('#phone');
        this.password = page.locator('#password');
        this.age = page.locator('#age');
        this.gender = page.getByTestId('gender-female');
        this.country = page.getByTestId('country');
        this.submitButton = page.getByTestId('submit');
        this.formSuccess = page.getByTestId('form-success');
        this.formError = page.getByTestId('form-error');

        // Dropdown
        this.dropdown = page.getByTestId('fruit');
        this.selectedOption = page.getByTestId('fruit-out');

        // Contenido dinámico
        this.loadButton = page.getByTestId('start-hidden');
        this.dynamicContent = page.getByTestId('finish-hidden');
    }

    // Abrir página principal
    async open() {
        await this.page.goto('https://testyard.onrender.com/');
    }

    // Abrir formulario
    async openForm() {
        await this.page.goto(
            'https://testyard.onrender.com/practice/inputs'
        );
    }

    // Completar formulario
    async fillForm(firstName, lastName, email, phone, password, age) {

        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.email.fill(email);
        await this.phone.fill(phone);
        await this.password.fill(password);
        await this.age.fill(age);

        await this.gender.check();
        await this.country.selectOption('Canada');
    }

    // Enviar formulario
    async submitForm() {
        await this.submitButton.click();
    }

    // Abrir sección de dropdown
    async openDropdown() {
        await this.page.goto(
            'https://testyard.onrender.com/practice/dropdowns'
        );
    }

    // Seleccionar una opción
    async selectDropdownOption(option) {
        await this.dropdown.selectOption(option);
    }

    // Abrir sección de contenido dinámico
    async openDynamicContent() {
        await this.page.goto(
            'https://testyard.onrender.com/practice/dynamic-loading'
        );
    }

    // Cargar contenido dinámico
    async clickLoadContentButton() {
        await this.loadButton.click();
    }
}