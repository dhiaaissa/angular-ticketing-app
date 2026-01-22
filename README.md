# Angular Ticketing App

A small help-desk / ticket management front-end built with **Angular 18** (standalone components, lazy-loaded routes) that talks to an ASP.NET Core REST API.

## Features
- Ticket list with status / priority display (`/tickets`)
- Ticket creation form with user, category and department selection (`/tickets/create`)
- Ticket detail page loaded through a route resolver (`/tickets/:id`)
- Typed models for tickets, users, comments, categories, departments, tags and attachments
- Custom `ticketStatus` and `ticketPriority` pipes

## Stack
Angular 18, TypeScript, RxJS, HttpClient

## Getting started
```bash
npm install
npm start        # ng serve with proxy.conf.js
```
The dev proxy forwards `/api` to the backend at `https://localhost:44348` (edit `proxy.conf.js` / `src/app/core/services/api.service.ts` to change it).
`users.json`, `categories.json`, `departments.json` and `test_payload.json` are sample data used while testing the API.
