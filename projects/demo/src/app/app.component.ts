import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormlyFieldConfig, FormlyModule } from '@ngx-formly/core';
import { PoModule, PoNotificationService, PoSelectOption } from '@po-ui/ng-components';
import { FormConfigService, PoUiFormlySetup } from 'po-ui-json-forms';

import { SalasService } from './salas.service';

const TODOS = 'Todos os campos';

@Component({
  selector: 'app-root',
  imports: [JsonPipe, FormsModule, ReactiveFormsModule, FormlyModule, PoModule],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <po-toolbar p-title="Demo PO-UI JSON Forms"></po-toolbar>

    <po-page-default p-title="Formulário dinâmico">
      <div class="po-row">
        <po-select
          class="po-md-4"
          name="template"
          p-label="Template"
          [p-options]="templateOptions"
          [ngModel]="templateName"
          (ngModelChange)="carregar($event)">
        </po-select>
      </div>

      <div class="po-row">
        <div class="po-md-8">
          <form [formGroup]="form" (ngSubmit)="enviar()">
            <formly-form [form]="form" [fields]="fields" [model]="model"></formly-form>
          </form>

          <div class="po-row po-mt-2">
            <po-button class="po-md-3" p-label="Enviar" p-kind="primary" (p-click)="enviar()"></po-button>
            <po-button class="po-md-3" p-label="Limpar" (p-click)="carregar(templateName)"></po-button>
          </div>
        </div>

        <div class="po-md-4">
          <po-widget p-title="Model">
            <p><strong>Formulário válido:</strong> {{ form.valid ? 'sim' : 'não' }}</p>
            <pre>{{ model | json }}</pre>
          </po-widget>
        </div>
      </div>
    </po-page-default>
  `
})
export class AppComponent {
  private readonly formConfig = inject(FormConfigService);
  private readonly notification = inject(PoNotificationService);
  private readonly salas = inject(SalasService);

  readonly templateOptions: PoSelectOption[] = [TODOS, ...this.formConfig.getTemplates().map(t => t.name)]
    .map(name => ({ label: name, value: name }));

  templateName = TODOS;
  form = new FormGroup({});
  model: Record<string, unknown> = {};
  fields: FormlyFieldConfig[] = this.montarCampos(TODOS);

  carregar(name: string) {
    this.templateName = name;
    this.form = new FormGroup({});
    this.model = {};
    this.fields = this.montarCampos(name);
  }

  enviar() {
    this.form.markAllAsTouched();

    if (this.form.valid) {
      this.notification.success('Formulário enviado com sucesso!');
    } else {
      this.notification.warning('Preencha os campos obrigatórios.');
    }
  }

  private montarCampos(name: string): FormlyFieldConfig[] {
    const fields = name === TODOS
      ? [...PoUiFormlySetup.getExampleFields(), this.campoLookup()]
      : this.formConfig.getTemplate(name)?.fields ?? [];

    // Copia os campos porque o Formly altera a configuração recebida.
    return fields.map(field => ({
      ...field,
      props: {
        ...field.props,
        ...(field.type === 'po-lookup' ? { filterService: this.salas } : {})
      }
    }));
  }

  private campoLookup(): FormlyFieldConfig {
    return {
      key: 'sala',
      type: 'po-lookup',
      props: {
        label: 'Sala de Reunião',
        fieldLabel: 'nome',
        fieldValue: 'id',
        columns: [
          { property: 'id', label: 'ID' },
          { property: 'nome', label: 'Nome' },
          { property: 'capacidade', label: 'Capacidade' }
        ]
      }
    };
  }
}
