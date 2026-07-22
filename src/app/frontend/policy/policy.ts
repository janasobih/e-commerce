import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PolicyService } from '../../core/service/policy-service';
import { IPolicy } from '../../core/model/policy.model';

@Component({
  selector: 'app-policy',
  imports: [],
  templateUrl: './policy.html',
  styleUrl: './policy.css',
})
export class Policy implements OnInit {
  constructor(
    private policyService: PolicyService,
    private cdr: ChangeDetectorRef,
  ) {}

  policy!: IPolicy[];

  ngOnInit(): void {
    this.policyService.getPolicy().subscribe((date) => {
      this.policy = date;
      this.cdr.detectChanges();
    });
  }
}
