import { Injectable } from '@angular/core';
import { PoLookupFilter, PoLookupFilteredItemsParams } from '@po-ui/ng-components';
import { Observable, of } from 'rxjs';

const SALAS = [
  { id: '1', nome: 'Sala Azul', capacidade: 4 },
  { id: '2', nome: 'Sala Verde', capacidade: 8 },
  { id: '3', nome: 'Auditório', capacidade: 60 }
];

/** Fonte de dados em memória para o campo po-lookup. */
@Injectable({ providedIn: 'root' })
export class SalasService implements PoLookupFilter {
  getFilteredItems({ filter = '', page = 1, pageSize = 10 }: PoLookupFilteredItemsParams): Observable<any> {
    const termo = filter.toLowerCase();
    const items = SALAS.filter(sala => sala.nome.toLowerCase().includes(termo));

    return of({
      items: items.slice((page - 1) * pageSize, page * pageSize),
      hasNext: page * pageSize < items.length
    });
  }

  getObjectByValue(value: string): Observable<any> {
    return of(SALAS.find(sala => sala.id === value));
  }
}
