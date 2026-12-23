import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hideemail',
})
export class hideemailpipe implements PipeTransform {

  transform(value: String): String {

    if (!value || !value.includes('@')) {
      return value;
    }

    const [username, domain] = value.split('@');

    if (username.length <= 2) {
      return username[0] + '*@' + domain;
    }

    const first = username[0];
    const last = username[username.length - 1];

    const hidden = '*'.repeat(username.length - 2);

    return first + hidden  + '@' + domain;
  }
}
