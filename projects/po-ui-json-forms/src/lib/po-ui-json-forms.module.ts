import { NgModule, ModuleWithProviders } from '@angular/core';
import { FormlyModule } from '@ngx-formly/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { PoModule } from '@po-ui/ng-components';

import { PO_UI_FORMLY_TYPES } from './formly-types/po-ui-formly-types';

import { PoUiJsonFormsComponent } from './po-ui-json-forms.component';
import { FormConfigService } from './services/form-config.service';

export { PO_UI_FORMLY_TYPES };

@NgModule({
  imports: [
    ReactiveFormsModule,
    FormsModule,
    PoModule,
    PoUiJsonFormsComponent,
    FormlyModule
  ],
  exports: [
    PoUiJsonFormsComponent,
    FormlyModule,
    ReactiveFormsModule,
    FormsModule,
    PoModule
  ]
})
export class PoUiJsonFormsModule {
  
  static forRoot(): ModuleWithProviders<PoUiJsonFormsModule> {
    return {
      ngModule: PoUiJsonFormsModule,
      providers: [
        FormConfigService
      ]
    };
  }

  static forChild(): ModuleWithProviders<PoUiJsonFormsModule> {
    return {
      ngModule: PoUiJsonFormsModule,
      providers: []
    };
  }
}