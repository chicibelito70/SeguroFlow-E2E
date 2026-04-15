import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private readonly autoButtonText = 'Auto';
  private readonly seguroButtonText = 'Seguros';

  async validateHomeButtons(): Promise<void> {
    await this.assertButtonVisibleByText(this.autoButtonText);
    await this.assertButtonVisibleByText(this.seguroButtonText);
  }

  async clickAutoButtonWithRetries(maxRetries: number = 5): Promise<boolean> {
    let clickSuccessful = false;
    let retries = 0;

    while (!clickSuccessful && retries < maxRetries) {
      try {
        retries++;
        console.log(`\nIntento ${retries}/${maxRetries}`);
        
        // Buscar usando xpath flexible que busque cualquier elemento con "Auto"
        const autoLocator = this.page.locator('//*[normalize-space()="Auto"]');
        const count = await autoLocator.count();
        console.log(`Elementos encontrados: ${count}`);
        
        if (count > 0) {
          // Iterar sobre cada elemento hasta encontrar uno visible e interactivo
          for (let i = 0; i < count; i++) {
            try {
              const element = autoLocator.nth(i);
              const isVisible = await element.isVisible().catch(() => false);
              const boundingBox = await element.boundingBox().catch(() => null);
              
              console.log(`  [${i}] visible=${isVisible}, boundingBox=${boundingBox ? 'sí' : 'no'}`);
              
              if (isVisible && boundingBox) {
                // Intentar click
                await element.click({ force: true, timeout: 5000 });
                clickSuccessful = true;
                console.log(`Clic realizado en elemento ${i}`);
                break;
              }
            } catch (e) {
              console.log(`  [${i}] Error: ${e.message}`);
              continue;
            }
          }
        } else {
          console.log('No se encontraron elementos "Auto"');
        }
        
        if (!clickSuccessful && retries < maxRetries) {
          console.log(`→ Esperando ${1500}ms antes de reintentar...`);
          await this.page.waitForTimeout(1500);
        }
      } catch (error) {
        console.log(`Error en intento ${retries}: ${error.message}`);
        if (retries < maxRetries) {
          await this.page.waitForTimeout(1500);
        }
      }
    }

    return clickSuccessful;
  }
}
