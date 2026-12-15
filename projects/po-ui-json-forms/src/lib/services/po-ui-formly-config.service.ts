import { Injectable } from '@angular/core';
import { FormlyFieldConfig } from '@ngx-formly/core';
import { PO_UI_FORMLY_TYPES } from '../formly-types/po-ui-formly-types';

@Injectable({
  providedIn: 'root'
})
export class PoUiFormlyConfigService {

  /**
   * Retorna a configuração dos tipos do Formly para uso com PO-UI
   */
  static getFormlyTypes() {
    return [...PO_UI_FORMLY_TYPES];
  }

  /**
   * Valida se uma configuração de campo é válida
   */
  validateFieldConfig(field: FormlyFieldConfig): boolean {
    if (!field.type) {
      console.error('Campo deve ter um tipo definido', field);
      return false;
    }

    if (!field.key && field.type !== 'group') {
      console.error('Campo deve ter uma chave definida', field);
      return false;
    }

    return true;
  }

  /**
   * Valida um array de configurações de campos
   */
  validateFormConfig(fields: FormlyFieldConfig[]): boolean {
    return fields.every(field => this.validateFieldConfig(field));
  }
}