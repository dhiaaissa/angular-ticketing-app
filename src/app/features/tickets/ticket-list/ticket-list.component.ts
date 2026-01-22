import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { TicketService } from '../../../core/services/api.service';
import { Ticket, TicketStatus, TicketPriority } from '../../../core/models/models';
import { StatusPipe, PriorityPipe } from '../../../shared/pipes/ticket-format.pipe';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule, RouterLink, StatusPipe, PriorityPipe],
  templateUrl: './ticket-list.component.html',
  styleUrl: './ticket-list.component.css'
})
export class TicketListComponent implements OnInit {
  tickets$!: Observable<Ticket[]>;

  constructor(
    private ticketService: TicketService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.tickets$ = this.ticketService.getTickets();
  }

  onCreateTicket(): void {
    this.router.navigate(['/tickets/create']);
  }

  getStatusClass(status: TicketStatus): string {
    switch (status) {
      case TicketStatus.Open: return 'open';
      case TicketStatus.InProgress: return 'inprogress';
      case TicketStatus.Resolved: return 'resolved';
      case TicketStatus.Closed: return 'closed';
      default: return 'unknown';
    }
  }

  getPriorityClass(priority: TicketPriority): string {
    switch (priority) {
      case TicketPriority.Low: return 'low';
      case TicketPriority.Medium: return 'medium';
      case TicketPriority.High: return 'high';
      case TicketPriority.Urgent: return 'urgent';
      default: return 'unknown';
    }
  }
}
