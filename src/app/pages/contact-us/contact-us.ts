import { Component } from '@angular/core';
import { ContactForm } from '../../components/contact/contact-form/contact-form';
import { ContactInfo } from '../../components/contact/contact-info/contact-info';

@Component({
  selector: 'app-contact-us',
  imports: [ContactForm, ContactInfo],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css',
})
export class ContactUs {}