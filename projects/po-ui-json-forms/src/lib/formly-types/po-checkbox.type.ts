import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FieldType } from '@ngx-formly/core';
import { PoFieldModule } from '@po-ui/ng-components';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

@Component({
  selector: 'formly-field-po-checkbox',
  template: `
    <po-checkbox
      [p-label]="props.label || ''"
      [p-disabled]="!!props.disabled"
      [ngModel]="formControl.value"
      [ngModelOptions]="{ standalone: true }"
      (ngModelChange)="formControl.setValue($event)">
    </po-checkbox>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [PoFieldModule, ReactiveFormsModule, FormsModule]
})
export class FormlyFieldPoCheckbox extends FieldType {}