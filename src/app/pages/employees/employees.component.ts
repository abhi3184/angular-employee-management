import { Component, signal, computed, OnInit } from '@angular/core';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { EmployeeService } from '../../api/employeeService';
import { MatDialog } from '@angular/material/dialog';
import { EmployeeModalComponent } from '../../popup/employee-modal/employee-modal.component';
import { firstValueFrom } from 'rxjs';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css'], // ✅ fixed plural typo
  animations: [
    trigger('tableAnimation', [
      transition(':enter', [
        query('tbody tr', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger(70, [
            animate(
              '400ms ease-out',
              style({ opacity: 1, transform: 'translateY(0)' })
            ),
          ]),
        ]),
      ]),
    ]),
  ],
})
export class EmployeesComponent implements OnInit {
  employees = signal<any[]>([]);
  loading = signal(false);
  search = signal('');
  isAddModalOpen = signal(false);
  isEditModalOpen = signal(false);
  deletingEmployee = signal<any | null>(null);
  editingEmployee = signal<any | null>(null);

  constructor(private employeeservice: EmployeeService, private dialog: MatDialog) { }

  ngOnInit() {
    this.fetchEmployees();
  }

  // ✅ computed filter based on search signal
  filtered = computed(() => {
    const searchValue = this.search().toLowerCase().trim();
    if (!searchValue) return this.employees();

    return this.employees().filter(
      (e) =>
        `${e.firstName} ${e.lastName}`.toLowerCase().includes(searchValue) ||
        e.emp_code.toLowerCase().includes(searchValue) ||
        e.emailId.toLowerCase().includes(searchValue) ||
        e.mobile.toLowerCase().includes(searchValue) ||
        e.status.toLowerCase().includes(searchValue) ||
        e.department.toLowerCase().includes(searchValue)
    );
  });

  async fetchEmployees() {
    this.loading.set(true);
    try {
      const data = await firstValueFrom(this.employeeservice.getEmployees());
      this.employees.set(data);
    } catch (err) {
      console.error('Error loading employees:', err);
    } finally {
      this.loading.set(false);
    }
  }

  async handleStatusToggle(emp: any) {
    const newStatus = emp.status === 'Active' ? 'Inactive' : 'Active';
    this.employees.update((list) =>
      list.map((e) =>
        e.emp_id === emp.emp_id ? { ...e, status: newStatus } : e
      )
    );

    try {
      // await this.employeeservice.updateEmployeeStatus(emp.emp_id, newStatus);
    } catch {
      // rollback on error
      this.employees.update((list) =>
        list.map((e) =>
          e.emp_id === emp.emp_id ? { ...e, status: emp.status } : e
        )
      );
    }
  }

  async handleDelete(emp: any) {
    try {
      // await this.employeeservice.deleteEmployee(emp.emp_id);
      this.fetchEmployees();
      this.deletingEmployee.set(null);
    } catch (err) {
      console.error('Error deleting employee:', err);
    }
  }



  openAddModal() {
    const dialogRef = this.dialog.open(EmployeeModalComponent, {
      width: '500px',
      disableClose: true,
      data: null,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Employee added:', result);
        this.fetchEmployees(); // refresh list
      }
    });
  }


  openEditModal(emp: any) {
    const dialogRef = this.dialog.open(EmployeeModalComponent, {
      width: '800px',
      data: { employee: emp }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) this.fetchEmployees();
    });
  }

  deleteEmployee(emp: any) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Employee',
        message: `Are you sure you want to delete ${emp.firstName} ${emp.lastName}?`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.employeeservice.deleteEmployee(emp.code).subscribe(() => {
          console.log('Deleted:', emp);
        });
      }
    });
  }
}
