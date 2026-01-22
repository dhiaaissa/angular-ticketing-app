import { inject } from '@angular/core';
import { ResolveFn, ActivatedRouteSnapshot } from '@angular/router';
import { TicketService } from '../services/api.service';
import { Ticket } from '../models/models';
import { Observable } from 'rxjs';

export const ticketDetailsResolver: ResolveFn<Ticket> = (
    route: ActivatedRouteSnapshot
): Observable<Ticket> => {
    const ticketService = inject(TicketService);
    const id = route.paramMap.get('id')!;
    return ticketService.getTicket(id);
};
