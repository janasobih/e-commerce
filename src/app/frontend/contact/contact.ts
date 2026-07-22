import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ContactService } from '../../core/service/contact-service';
import { IContact } from '../../core/model/contact.model';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {
  constructor(
    private contactService: ContactService,
    private cdr: ChangeDetectorRef,
  ) {}

  contact!: IContact[];

  ngOnInit(): void {
    this.contactService.getContact().subscribe((data) => {
      this.contact = data;
      this.cdr.detectChanges();
    });
  }
}
