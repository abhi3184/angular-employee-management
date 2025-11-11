import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private apiUrl = 'http://localhost:3000/employees';

  constructor(private http: HttpClient) { }

  getEmployees(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getRoles(): Observable<any[]> {
    return this.http.get<any[]>('/assets/roles.json');
  }

  getManagers(): Observable<any[]> {
    return this.http.get<any[]>('/assets/managers.json');
  }

  saveEmployee(emp: any): Observable<any> {
    return this.getEmployees().pipe(
      switchMap(employees => {
        if (!emp.id) {
          // Add new
          emp.code = this.generateNextEmployeeCode(employees);
          emp.status = "Active"
          return this.http.post(this.apiUrl, emp);
        } else {
          // Update existing
          return this.http.put(`${this.apiUrl}/${emp.id}`, emp);
        }
      })
    );
  }

  deleteEmployee(code: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${code}`);
  }


  generateNextEmployeeCode(employees: any[]): string {
    if (!employees || employees.length === 0) return 'EM01';

    const maxNum = Math.max(
      ...employees.map(e => {
        const match = e.code?.match(/\d+$/);
        return match ? parseInt(match[0], 10) : 0;
      })
    );

    const nextNum = (maxNum + 1).toString().padStart(2, '0');
    return `EM${nextNum}`;
  }
}
