import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { animate, group, query, style, transition, trigger } from '@angular/animations';
import { EmployeeService } from '../../api/employeeService';

@Component({
  selector: 'app-employee-modal',
  templateUrl: './employee-modal.component.html',
  styleUrls: ['./employee-modal.component.css'],
  animations: [
    trigger('stepAnimation', [
      transition(':increment', [
        query(':enter, :leave', style({ position: 'absolute', width: '100%' }), { optional: true }),
        group([
          query(':leave', [animate('350ms ease-in-out', style({ opacity: 0, transform: 'translateX(-40px)' }))], { optional: true }),
          query(':enter', [style({ opacity: 0, transform: 'translateX(40px)' }), animate('350ms ease-in-out', style({ opacity: 1, transform: 'translateX(0)' }))], { optional: true })
        ])
      ]),
      transition(':decrement', [
        query(':enter, :leave', style({ position: 'absolute', width: '100%' }), { optional: true }),
        group([
          query(':leave', [animate('350ms ease-in-out', style({ opacity: 0, transform: 'translateX(40px)' }))], { optional: true }),
          query(':enter', [style({ opacity: 0, transform: 'translateX(-40px)' }), animate('350ms ease-in-out', style({ opacity: 1, transform: 'translateX(0)' }))], { optional: true })
        ])
      ])
    ])
  ]
})
export class EmployeeModalComponent {
  step = 1;
  form!: FormGroup;
  loading = false;

  roles = [
    { id: 'Admin', value: 'Admin' },
    { id: 'Manager', value: 'Manager' },
    { id: 'Employee', value: 'Employee' },
  ];

  gender = [
    { id: 'Male', value: 'Male' },
    { id: 'Female', value: 'Female' },
    { id: 'Other', value: 'Other' },
  ];

  managers = [
    { id: 'John Doe', value: 'John Doe' },
    { id: 'Jane Smith', value: 'Jane Smith' },
  ];

  shift = [
    { id: 'Morning', value: 'Morning' },
    { id: 'Evening', value: 'Evening' },
    { id: 'Night', value: 'Night' },
  ];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private dialogRef: MatDialogRef<EmployeeModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.initForm();
  }

  initForm() {
    this.form = this.fb.group({
      id: [this.data?.employee?.id || null],
      firstName: ['', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]],
      lastName: ['', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      gender: ['', Validators.required],
      salary: ['', [Validators.required, Validators.min(1)]],
      department: ['', Validators.required],
      role: ['', Validators.required],
      managerId: [''],
      shift: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      dateOfJoining: ['', Validators.required],
      schoolName: ['', Validators.required],
      university: ['', Validators.required],
      degree: ['', Validators.required],
      fieldOfStudy: ['', Validators.required],
      passingYear: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zip: ['', [Validators.required, Validators.pattern(/^[0-9]{5}$/)]],
      phoneAlt: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    });

    if (this.data?.employee) {
      this.form.patchValue(this.data.employee);
    }

    this.form.get('role')?.valueChanges.subscribe(val => {
      const managerControl = this.form.get('managerId');
      if (val !== 'Employee') {
        managerControl?.reset('');
      }
    });
  }

  /** ✅ Returns appropriate validation message */
  getErrorMessage(controlName: string): string | null {
    const ctrl = this.form.get(controlName);
    if (!ctrl || !ctrl.touched || !ctrl.errors) return null;

    if (ctrl.hasError('required')) return 'Required';
    if (ctrl.hasError('email')) return 'Invalid email';
    if (ctrl.hasError('pattern')) {
      switch (controlName) {
        case 'firstName':
        case 'lastName': return 'Only alphabets allowed';
        case 'mobile':
        case 'phoneAlt': return 'Must be 10 digits';
        case 'zip': return 'ZIP must be 5 digits';
        default: return 'Invalid format';
      }
    }
    if (ctrl.hasError('min')) return 'Value too low';
    return null;
  }

  nextStep() {
    const controlsToCheck = this.step === 1 ? [
      'firstName', 'lastName', 'email', 'mobile', 'gender', 'salary',
      'department', 'role', 'shift', 'dateOfBirth', 'dateOfJoining'
    ] : this.step === 2 ? [
      'schoolName', 'university', 'degree', 'fieldOfStudy', 'passingYear'
    ] : [
      'address', 'city', 'state', 'zip', 'phoneAlt'
    ];

    controlsToCheck.forEach(c => this.form.get(c)?.markAsTouched());

    const invalidInStep = controlsToCheck.some(c => this.form.get(c)?.invalid);

    if (!invalidInStep && this.step < 3) {
      this.step++;
    }
  }

  prevStep() {
    if (this.step > 1) this.step--;
  }

  close() {
    this.dialogRef.close();
  }

  saveEmployee() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.loading = true;
    this.employeeService.saveEmployee(this.form.value).subscribe({
      next: (res: any) => {
        this.loading = false;
        this.dialogRef.close(res);
      },
      error: (err: any) => {
        this.loading = false;
        console.error('Error saving employee:', err);
      }
    });
  }
}
