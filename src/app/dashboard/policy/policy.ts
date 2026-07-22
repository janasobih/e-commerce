import { IPolicy } from './../../core/model/policy.model';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PolicyService } from '../../core/service/policy-service';
import { PolicyForm } from './policy-form/policy-form';

@Component({
  selector: 'app-policy',
  imports: [PolicyForm],
  templateUrl: './policy.html',
  styleUrl: './policy.css',
})
export class Policy implements OnInit {
  constructor(
    private policyService: PolicyService,
    private cdr: ChangeDetectorRef,
  ) {}

  policy: IPolicy[] = [];
  selectedPolicy: IPolicy | null = null;

  isFormOpen = false;

  ngOnInit() {
    this.policyService.getPolicy().subscribe((res) => {
      this.policy = res;
      this.cdr.detectChanges();
      this.closeForm();
    });
  }

  closeForm() {
    this.isFormOpen = false;
    this.selectedPolicy = null;
  }

  openForm(item?: IPolicy) {
    if (item) {
      this.selectedPolicy = item;
    } else {
      this.selectedPolicy = null;
    }

    this.isFormOpen = true;
  }

  onPolicyAdded(item: IPolicy) {
    this.policy.push(item);
  }

  onDelete(item: IPolicy) {
    this.policyService.deletePolicy(item._id).subscribe(() => {
      this.policy = this.policy.filter((p) => p._id !== item._id);
    });
  }
}
