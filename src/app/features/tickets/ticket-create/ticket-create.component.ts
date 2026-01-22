import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TicketService, UserService, CategoryService, DepartmentService } from '../../../core/services/api.service';
import { TicketPriority, TicketStatus, User, Category, Department } from '../../../core/models/models';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-ticket-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="container animate-in">
      <div class="header">
        <a routerLink="/tickets" class="back-link">
          <span class="icon">←</span> Back to tickets
        </a>
        <h2 class="page-title">Create New Ticket</h2>
        <p class="subtitle text-muted">Describe the issue you're experiencing</p>
      </div>

      <div class="form-container glass">
        <form [formGroup]="ticketForm" (ngSubmit)="onSubmit()" class="modern-form">
          <div class="form-group">
            <label for="title">Title</label>
            <input 
              id="title" 
              type="text" 
              formControlName="title" 
              placeholder="Brief summary of the issue"
              [ngClass]="{'is-invalid': ticketForm.get('title')?.touched && ticketForm.get('title')?.invalid}"
            >
            <div class="error-msg" *ngIf="ticketForm.get('title')?.touched && ticketForm.get('title')?.hasError('required')">
              Title is required.
            </div>
          </div>

          <div class="grid-2">
            <div class="form-group">
              <label for="priority">Priority</label>
              <select id="priority" formControlName="priority">
                <option *ngFor="let p of priorities" [value]="p.value">{{ p.label }}</option>
              </select>
            </div>
            <div class="form-group">
               <label for="status">Initial Status</label>
               <select id="status" formControlName="status">
                 <option *ngFor="let s of statuses" [value]="s.value">{{ s.label }}</option>
               </select>
            </div>
          </div>

          <div class="grid-2">
            <div class="form-group">
              <label for="user">Requestor (User)</label>
              <select id="user" formControlName="userId">
                <option *ngFor="let u of users" [value]="u.id">
                  {{ u.username || (u.firstName + ' ' + u.lastName) }}
                </option>
              </select>
            </div>
            <div class="form-group">
               <label for="department">Department</label>
               <select id="department" formControlName="departmentId">
                 <option *ngFor="let d of departments" [value]="d.id">{{ d.name }}</option>
               </select>
            </div>
          </div>

          <div class="form-group">
            <label for="description">Description</label>
            <textarea 
              id="description" 
              formControlName="description" 
              rows="6" 
              placeholder="Detailed explanation of what's happening..."
              [ngClass]="{'is-invalid': ticketForm.get('description')?.touched && ticketForm.get('description')?.invalid}"
            ></textarea>
            <div class="error-msg" *ngIf="ticketForm.get('description')?.touched && ticketForm.get('description')?.hasError('required')">
              Description is required.
            </div>
          </div>

          <div class="form-actions">
            <button type="button" routerLink="/tickets" class="btn btn-secondary">Cancel</button>
            <button type="submit" class="btn btn-primary shadow-glow" [disabled]="ticketForm.invalid || loading || !dataLoaded">
              <span *ngIf="!loading">Create Ticket</span>
              <span *ngIf="loading">Creating...</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .header { margin-bottom: 2.5rem; }
    .page-title { font-size: 2rem; font-weight: 700; margin: 0; }
    .back-link {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--text-muted);
        font-size: 0.9rem;
        margin-bottom: 1rem;
    }
    .form-container {
      padding: 2.5rem;
      border-radius: 24px;
      max-width: 800px;
    }
    .modern-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }
    label {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    input, select, textarea {
      padding: 0.8rem 1.2rem;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border);
      border-radius: 12px;
      color: var(--text-main);
      font-size: 1rem;
      font-family: inherit;
      transition: all 0.2s ease;
    }
    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: var(--primary);
      background: rgba(255, 255, 255, 0.08);
      box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.1);
    }
    .is-invalid { border-color: var(--error); }
    .error-msg { font-size: 0.8rem; color: var(--error); }
    
    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 1rem;
      margin-top: 1rem;
      padding-top: 2rem;
      border-top: 1px solid var(--border);
    }
    .btn {
      padding: 0.8rem 1.8rem;
      border-radius: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 1rem;
      border: none;
    }
    .btn-primary { background: var(--primary); color: white; }
    .btn-primary:hover:not(:disabled) { background: var(--primary-hover); transform: translateY(-2px); }
    .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
    .btn-secondary { background: rgba(255, 255, 255, 0.05); color: var(--text-main); border: 1px solid var(--border); }
    .btn-secondary:hover { background: rgba(255, 255, 255, 0.1); }
    
    .shadow-glow { box-shadow: 0 8px 24px rgba(139, 92, 246, 0.4); }

    @keyframes slide-up {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .animate-in { animation: slide-up 0.6s ease forwards; }
  `]
})
export class TicketCreateComponent implements OnInit {
  ticketForm!: FormGroup;
  loading = false;
  dataLoaded = false;

  priorities = [
    { label: 'Low', value: TicketPriority.Low },
    { label: 'Medium', value: TicketPriority.Medium },
    { label: 'High', value: TicketPriority.High },
    { label: 'Urgent', value: TicketPriority.Urgent }
  ];

  statuses = [
    { label: 'Open', value: TicketStatus.Open },
    { label: 'In Progress', value: TicketStatus.InProgress },
    { label: 'Resolved', value: TicketStatus.Resolved },
    { label: 'Closed', value: TicketStatus.Closed }
  ];

  users: User[] = [];
  categories: Category[] = [];
  departments: Department[] = [];

  constructor(
    private fb: FormBuilder,
    private ticketService: TicketService,
    private userService: UserService,
    private categoryService: CategoryService,
    private departmentService: DepartmentService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.ticketForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      priority: [TicketPriority.Medium, Validators.required],
      status: [TicketStatus.Open, Validators.required],
      userId: ['', Validators.required],
      categoryId: ['', Validators.required],
      departmentId: ['', Validators.required]
    });

    this.loadData();
  }

  loadData(): void {
    forkJoin({
      users: this.userService.getUsers(),
      categories: this.categoryService.getCategories(),
      departments: this.departmentService.getDepartments()
    }).subscribe({
      next: (res) => {
        this.users = res.users;
        this.categories = res.categories;
        this.departments = res.departments;
        this.dataLoaded = true;

        // Set defaults if data exists
        if (this.users.length) this.ticketForm.patchValue({ userId: this.users[0].id });
        if (this.categories.length) this.ticketForm.patchValue({ categoryId: this.categories[0].id });
        if (this.departments.length) this.ticketForm.patchValue({ departmentId: this.departments[0].id });
      },
      error: (err) => console.error('Error loading form data:', err)
    });
  }

  onSubmit(): void {
    if (this.ticketForm.valid) {
      this.loading = true;
      const newTicket = {
        ...this.ticketForm.value,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      console.log('Sending Payload:', JSON.stringify(newTicket, null, 2));

      this.ticketService.createTicket(newTicket).subscribe({
        next: () => {
          this.router.navigate(['/tickets']);
        },
        error: (err) => {
          console.error('Error creating ticket:', err);
          this.loading = false;
        }
      });
    }
  }
}
