import { Routes } from '@angular/router';
import { ticketDetailsResolver } from './core/resolvers/ticket-details.resolver';

export const routes: Routes = [
    {
        path: 'tickets',
        loadComponent: () => import('./features/tickets/ticket-list/ticket-list.component').then(m => m.TicketListComponent)
    },
    {
        path: 'tickets/create',
        loadComponent: () => import('./features/tickets/ticket-create/ticket-create.component').then(m => m.TicketCreateComponent)
    },
    {
        path: 'tickets/:id',
        loadComponent: () => import('./features/tickets/ticket-detail/ticket-detail.component').then(m => m.TicketDetailComponent),
        resolve: { ticket: ticketDetailsResolver }
    },
    {
        path: '',
        redirectTo: 'tickets',
        pathMatch: 'full'
    }
];
