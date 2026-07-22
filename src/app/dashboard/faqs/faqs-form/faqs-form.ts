import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FaqService } from '../../../core/service/faq-service';
import { IFaq } from '../../../core/model/faqs.model';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-faqs-form',
  imports: [ReactiveFormsModule],
  templateUrl: './faqs-form.html',
  styleUrl: './faqs-form.css',
})
export class FaqsForm {
  constructor(private faqsService: FaqService) {}

  @Input() faq: IFaq | null = null;
  @Output() faqAdded = new EventEmitter<IFaq>();
  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<IFaq>();

  faqsForm = new FormGroup({
    quation: new FormControl('', Validators.required),
    answer: new FormControl('', Validators.required),
  });

  onSubmit() {
    if (this.faqsForm.invalid) {
      this.faqsForm.markAllAsTouched();
      return;
    }

    if (this.faq) {
      this.onUpdate();
    } else {
      this.onAdd();
    }
  }

  closeForm() {
    this.close.emit();
  }

  onUpdate() {
    if (!this.faq) return;

    const data = {
      quation: this.faqsForm.value.quation!,
      answer: this.faqsForm.value.answer!,
    };

    this.faqsService.updateFaq(this.faq._id, data).subscribe((res) => {
      this.saved.emit(res);
      this.closeForm();
    });
  }

  onAdd() {
    const data = {
      quation: this.faqsForm.value.quation,
      answer: this.faqsForm.value.answer,
    };

    this.faqsService.addFaq(data).subscribe((res) => {
      this.faqAdded.emit(res);
      this.faqsForm.reset();
      this.close.emit();
    });
  }

  fillForm() {
    if (this.faq) {
      this.faqsForm.patchValue({
        quation: this.faq.quation,
        answer: this.faq.answer,
      });
    } else {
      this.faqsForm.reset({
        quation: '',
        answer: '',
      });
    }
  }

  ngOnInit(): void {
    this.fillForm();
  }
}
