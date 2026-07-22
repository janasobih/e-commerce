import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FaqService } from '../../core/service/faq-service';
import { IFaq } from '../../core/model/faqs.model';
import { FaqsForm } from './faqs-form/faqs-form';

@Component({
  selector: 'app-faqs',
  imports: [FaqsForm],
  templateUrl: './faqs.html',
  styleUrl: './faqs.css',
})
export class FAQs implements OnInit {
  constructor(
    private faqsService: FaqService,
    private cdr: ChangeDetectorRef,
  ) {}

  faq: IFaq[] = [];
  selectedFaq: IFaq | null = null;

  isFormOpen = false;

  ngOnInit() {
    this.faqsService.getFaq().subscribe((data) => {
      this.faq = data;
      this.cdr.detectChanges();
      this.closeForm();
    });
  }

  closeForm() {
    this.isFormOpen = false;
    this.selectedFaq = null;
  }

  openForm(item?: IFaq) {
    if (item) {
      this.selectedFaq = item;
    } else {
      this.selectedFaq = null;
    }

    this.isFormOpen = true;
  }

  onAdded(item: IFaq) {
    this.faq.push(item);
  }

  onDelete(item: IFaq) {
    this.faqsService.deleteFaq(item._id).subscribe(() => {
      this.faq = this.faq.filter((p) => p._id !== item._id);
    });
  }
}
