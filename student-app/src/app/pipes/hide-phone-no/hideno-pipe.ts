import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hideno',
})
export class HidenoPipe implements PipeTransform {
  transform(value:number):string {

    let stringvalue ="" +value +"".toString
    stringvalue = stringvalue.substring(5,10);

    return "*".repeat(6).concat(stringvalue);
  }
}
