import { Pipe, PipeTransform } from '@angular/core';
import { TicketStatus, TicketPriority } from '../../core/models/models';

@Pipe({
    name: 'ticketStatus',
    standalone: true
})
export class StatusPipe implements PipeTransform {
    transform(value: TicketStatus): string {
        switch (value) {
            case TicketStatus.Open: return ' Open';
            case TicketStatus.InProgress: return 'In Progress';
            case TicketStatus.Resolved: return ' Resolved';
            case TicketStatus.Closed: return ' Closed';
            default: return ' Unknown';
        }
    }
}

@Pipe({
    name: 'ticketPriority',
    standalone: true
})
export class PriorityPipe implements PipeTransform {
    transform(value: TicketPriority): string {
        switch (value) {
            case TicketPriority.Low: return ' Low';
            case TicketPriority.Medium: return ' Medium';
            case TicketPriority.High: return ' High';
            case TicketPriority.Urgent: return ' Urgent';
            default: return ' Unknown';
        }
    }
}
