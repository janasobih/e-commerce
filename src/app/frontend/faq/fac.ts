import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IFaq } from '../../core/model/faqs.model';
import { RouterLink } from '@angular/router';
import { FaqService } from '../../core/service/faq-service';

@Component({
  selector: 'app-fac',
  imports: [RouterLink],
  templateUrl: './fac.html',
  styleUrl: './fac.css',
})
export class Fac implements OnInit {
  constructor(
    private faqService: FaqService,
    private cdr: ChangeDetectorRef,
  ) {}

  faq!: IFaq[];

  ngOnInit(): void {
    this.faqService.getFaq().subscribe((data) => {
      this.faq = data;
      this.cdr.detectChanges();
    });
  }
}
