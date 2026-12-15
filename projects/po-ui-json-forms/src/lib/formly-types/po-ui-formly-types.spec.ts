import { PoUiFormlySetup } from '../helpers/po-ui-formly-setup';
import { PoUiFormlyConfigService } from '../services/po-ui-formly-config.service';
import { PO_UI_FORMLY_TYPES } from './po-ui-formly-types';

describe('Tipos do Formly', () => {
  it('registra classes de componentes, não nomes', () => {
    expect(PO_UI_FORMLY_TYPES.every(type => typeof type.component === 'function')).toBe(true);
  });

  it('expõe a mesma lista no helper e no serviço', () => {
    expect(PoUiFormlySetup.getFormlyConfig().types).toEqual(PO_UI_FORMLY_TYPES);
    expect(PoUiFormlyConfigService.getFormlyTypes()).toEqual(PO_UI_FORMLY_TYPES);
  });
});
