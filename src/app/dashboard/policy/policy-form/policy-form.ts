import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PolicyService } from '../../../core/service/policy-service';
import { IPolicy } from '../../../core/model/policy.model';

@Component({
  selector: 'app-policy-form',
  imports: [ReactiveFormsModule],
  templateUrl: './policy-form.html',
  styleUrl: './policy-form.css',
})
export class PolicyForm {
  constructor(private policyService: PolicyService) {}

  @Input() policy: IPolicy | null = null;
  @Output() policyAdded = new EventEmitter<IPolicy>();
  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  policyForm = new FormGroup({
    title: new FormControl('', Validators.required),
    content: new FormControl('', Validators.required),
  });

  onSubmit() {
    if (this.policyForm.invalid) {
      this.policyForm.markAllAsTouched();
      return;
    }

    if (this.policy) {
      this.onUpdate();
    } else {
      this.onAdd();
    }
  }

  closeForm() {
    this.close.emit();
  }

  onUpdate() {
    if (!this.policy) return;

    const data = {
      title: this.policyForm.value.title,
      content: this.policyForm.value.content,
    };

    this.policyService.updatePolicy(this.policy._id, data).subscribe((res) => {
      this.closeForm();
    });
  }

  onAdd() {
    const data = {
      title: this.policyForm.value.title,
      content: this.policyForm.value.content,
    };

    this.policyService.addPolicy(data).subscribe((res) => {
      this.policyAdded.emit(res);
      this.policyForm.reset();
      this.close.emit();
    });
  }

  fillForm() {
    if (this.policy) {
      this.policyForm.patchValue({
        title: this.policy.title,
        content: this.policy.content,
      });
    } else {
      this.policyForm.reset({
        title: '',
        content: '',
      });
    }
  }

  ngOnInit(): void {
    this.fillForm();
  }
}
