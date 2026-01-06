// Crear archivo: filter-by-curso-and-trimestre.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterByCursoAndTrimestre'
})
export class FilterByCursoAndTrimestrePipe implements PipeTransform {
  transform(documents: any[], course: string, period: string): any[] {
    return documents.filter(doc => doc.course === course && doc.period === period);
  }
}
