import { Component } from '@angular/core';
import { FaqsList } from '../../components/faqs/faqs-list/faqs-list';

@Component({
  selector: 'app-faqs',
  imports: [FaqsList],
  templateUrl: './faqs.html',
  styleUrl: './faqs.css',
})
export class Faqs {

}
