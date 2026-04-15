import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { AutoPage } from '../pages/AutoPage';
import { emailList, phoneList, randomCedula, randomFrom, BASE_URL } from './test-data';

// Extend test with page objects
const testWithPages = test.extend<{
  homePage: HomePage;
  autoPage: AutoPage;
}>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
  autoPage: async ({ page }, use) => {
    const autoPage = new AutoPage(page);
    await use(autoPage);
  },
});

testWithPages.describe('Prueba de navegación automática en Unit', () => {
  testWithPages('debe navegar exitosamente al flujo de cotización de auto', async ({ page, homePage, autoPage }) => {
    // Navegar a la pagina principal
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await expect(page.url()).toBe(BASE_URL);

    // Intentar clic en botón Auto con reintentos
    const clickSuccessful = await homePage.clickAutoButtonWithRetries();
    expect(clickSuccessful).toBe(true);

    // Seleccionar cobertura de perdida total
    await autoPage.selectPerdidaTotalCoverage();

    // Hacer clic en Cotizar
    await autoPage.clickCotizaButton();

    // Generar datos aleatorios para el formulario
    const testData = {
      email: randomFrom(emailList),
      phone: randomFrom(phoneList),
      cedula: randomCedula()
    };

    // Llenar formulario de cotización
    await autoPage.fillQuoteForm(testData.email, testData.phone, testData.cedula);

    // Continuar al siguiente paso
    await autoPage.clickNextButton();
  });
});