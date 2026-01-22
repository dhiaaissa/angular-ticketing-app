import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Ticket, TicketStatus, TicketPriority } from '../../../core/models/models';
import { StatusPipe, PriorityPipe } from '../../../shared/pipes/ticket-format.pipe';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, StatusPipe, PriorityPipe],
  template: `
    <div class="container animate-in" *ngIf="ticket">
      <div class="header">
        <a routerLink="/tickets" class="back-link">
          <span class="icon">←</span> Back to tickets
        </a>
        <div class="header-main">
          <div>
            <h2 class="ticket-id">Ticket #{{ ticket.id }}</h2>
            <h3 class="ticket-title">{{ ticket.title }}</h3>
          </div>

          
          <div class="badges">
            <span class="badge" [ngClass]="'status-' + getStatusClass(ticket.status)">{{ ticket.status | ticketStatus }}</span>
            <span class="priority-badge" [ngClass]="'priority-' + getPriorityClass(ticket.priority)">{{ ticket.priority | ticketPriority }}</span>
          </div>
        </div>
      </div>

      <div class="details-grid">
        <!-- Main Info Card -->
        <div class="detail-card glass main-card">
          <div class="card-section">
            <h4 class="section-title">Description</h4>
            <p class="description">{{ ticket.description }}</p>
          </div>
          
          <div class="card-section metadata-grid">
            <div class="meta-item">
              <label>Reported By</label>
              <div class="user-pill">
                <div class="user-avatar">{{ (ticket.user?.firstName || ticket.user?.username || 'U')[0] }}</div>
                <div>
                  <div class="user-name">{{ ticket.user?.firstName || ticket.user?.username }} {{ ticket.user?.lastName || '' }}</div>
                  <div class="user-email">{{ ticket.user?.email }}</div>
                </div>
              </div>
            </div>
            <div class="meta-item">
              <label>Created On</label>
              <div class="meta-value">{{ ticket.createdAt | date:'fullDate' }}</div>
            </div>
          </div>
        </div>

        <!-- Sidebar / Secondary Card -->
        <div class="sidebar">
          <div class="detail-card glass secondary-card">
            <h4 class="section-title">Classifications</h4>
            <div class="meta-item">
              <label>Department</label>
              <div class="meta-value">{{ ticket.department?.name || 'Unassigned' }}</div>
            </div>
            <div class="meta-item">
              <label>Category</label>
              <div class="meta-value">{{ ticket.category?.name || 'Uncategorized' }}</div>
            </div>
            <div class="meta-item" *ngIf="ticket.tags?.length">
              <label>Tags</label>
              <div class="tag-cloud">
                <span class="tag-pill" *ngFor="let tag of ticket.tags">{{ tag.name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Comments Section -->
      <section class="comments-section" *ngIf="ticket.comments">
        <div class="section-header">
          <h3>Activity Feed <span>({{ ticket.comments.length }})</span></h3>
        </div>
        <div class="comments-list">
          <div class="comment-item glass" *ngFor="let comment of ticket.comments">
            <div class="comment-author">
              <div class="author-avatar">{{ (comment.user?.firstName || comment.user?.username || 'U')[0] }}</div>
              <div class="author-info">
                <div class="author-name">{{ comment.user?.firstName || comment.user?.username }} {{ comment.user?.lastName || '' }}</div>
                <div class="comment-date">{{ comment.createdAt | date:'MMM d, y, h:mm a' }}</div>
              </div>
            </div>
            <div class="comment-content">
              {{ comment.content }}
            </div>
          </div>
          <div *ngIf="ticket.comments.length === 0" class="no-comments">
            No activity yet for this ticket.
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    /* ... existing styles ... */
    .header {
      margin-bottom: 3rem;
    }
    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-muted);
      font-size: 0.9rem;
      margin-bottom: 1.5rem;
      padding: 0.5rem 1rem;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border);
    }
    .back-link:hover {
      color: var(--text-main);
      background: rgba(255, 255, 255, 0.1);
      transform: translateX(-4px);
    }
    .header-main {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 2rem;
    }
    .ticket-id {
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--primary);
      margin: 0;
      font-weight: 700;
    }
    .ticket-title {
      font-size: 2.25rem;
      font-weight: 800;
      margin: 0.5rem 0 0;
      letter-spacing: -0.03em;
      line-height: 1.2;
    }
    .badges {
      display: flex;
      gap: 0.75rem;
      margin-top: 1rem;
    }
    .badge {
      padding: 0.5rem 1rem;
      border-radius: 100px;
      font-size: 0.75rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .priority-badge {
      padding: 0.5rem 1rem;
      border-radius: 100px;
      font-size: 0.75rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      border: 1px solid transparent;
    }
    .status-open { background: rgba(59, 130, 246, 0.15); color: #60a5fa; }
    .status-inprogress { background: rgba(245, 158, 11, 0.15); color: #fbbf24; }
    .status-resolved { background: rgba(16, 185, 129, 0.15); color: #34d399; }
    .status-closed { background: rgba(148, 163, 184, 0.15); color: #94a3b8; }
    
    .priority-low { border-color: rgba(16, 185, 129, 0.3); color: #34d399; }
    .priority-medium { border-color: rgba(245, 158, 11, 0.3); color: #fbbf24; }
    .priority-high { border-color: rgba(239, 68, 68, 0.3); color: #f87171; }
    .priority-urgent { border-color: #ff00ff; color: #ff00ff; }

    .details-grid {
      display: grid;
      grid-template-columns: 1fr 300px;
      gap: 2rem;
    }
    .detail-card {
      border-radius: 24px;
      padding: 2rem;
    }
    .section-title {
      font-size: 1rem;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 1.25rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .section-title::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--border);
    }
    .description {
      font-size: 1.1rem;
      color: var(--text-main);
      line-height: 1.7;
      white-space: pre-wrap;
      opacity: 0.9;
    }
    .metadata-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2rem;
      margin-top: 2rem;
      padding-top: 2rem;
      border-top: 1px solid var(--border);
    }
    .meta-item label {
      display: block;
      font-size: 0.75rem;
      text-transform: uppercase;
      color: var(--text-muted);
      font-weight: 700;
      margin-bottom: 0.75rem;
      letter-spacing: 0.05em;
      说明: 'urgent' was missing from styles.
    }
    .user-pill {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .user-avatar {
      width: 40px;
      height: 40px;
      background: var(--primary);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 700;
      font-size: 1rem;
    }
    .user-name {
      font-weight: 600;
      color: var(--text-main);
    }
    .user-email {
      font-size: 0.8rem;
      color: var(--text-muted);
    }
    .meta-value {
      font-weight: 500;
      color: var(--text-main);
    }
    .tag-cloud {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .tag-pill {
      padding: 0.4rem 0.8rem;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border);
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 500;
    }

    .comments-section {
      margin-top: 4rem;
    }
    .section-header h3 {
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 2rem;
    }
    .section-header h3 span {
      color: var(--text-muted);
      font-weight: 400;
    }
    .comments-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .comment-item {
      padding: 1.5rem;
      border-radius: 20px;
    }
    .comment-author {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1rem;
    }
    .author-avatar {
      width: 32px;
      height: 32px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      font-weight: bold;
    }
    .author-name {
      font-weight: 600;
      font-size: 0.95rem;
    }
    .comment-date {
      font-size: 0.8rem;
      color: var(--text-muted);
    }
    .comment-content {
      line-height: 1.6;
      color: var(--text-main);
      opacity: 0.9;
    }

    @keyframes slide-up {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .animate-in {
      animation: slide-up 0.6s ease forwards;
    }

    @media (max-width: 900px) {
      .details-grid {
        grid-template-columns: 1fr;
      }
      .sidebar {
        grid-row: 1;
      }
      .header-main {
        flex-direction: column;
        gap: 1rem;
      }
    }
  `]
})
export class TicketDetailComponent implements OnInit {
  ticket!: Ticket;

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    // Use data from resolver
    this.route.data.subscribe(data => {
      this.ticket = data['ticket'];
    });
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
