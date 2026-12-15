import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { FormlyModule } from '@ngx-formly/core';
import { PoUiJsonFormsModule, PO_UI_FORMLY_TYPES } from 'po-ui-json-forms';

export const appConfig: ApplicationConfig = {
  providers: [
    // O PO-UI depende do zone.js; no Angular 22 o padrão é zoneless.
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter([]),
    provideHttpClient(),
    importProvidersFrom(
      PoUiJsonFormsModule.forRoot(),
      FormlyModule.forRoot({ types: PO_UI_FORMLY_TYPES })
    )
  ]
};
