export interface Ticket {
    id: string;
    title: string;
    description: string;
    status: TicketStatus;
    priority: TicketPriority;
    createdAt: string;
    updatedAt: string;
    userId: string;
    user?: User;
    categoryId: string;
    category?: Category;
    departmentId: string;
    department?: Department;
    comments?: Comment[];
    attachments?: Attachment[];
    tags?: Tag[];
}

export enum TicketStatus {
    Open = 'Open',
    InProgress = 'InProgress',
    Resolved = 'Resolved',
    Closed = 'Closed'
}

export enum TicketPriority {
    Low = 'Low',
    Medium = 'Medium',
    High = 'High',
    Urgent = 'Urgent'
}

export interface User {
    id: string;
    username: string;
    firstName?: string;
    lastName?: string;
    email: string;
    role: string;
    departmentId?: string;
}

export interface Comment {
    id: string;
    content: string;
    createdAt: string;
    userId: string;
    user?: User;
    ticketId: string;
}

export interface Category {
    id: string;
    name: string;
    description?: string;
}

export interface Department {
    id: string;
    name: string;
}

export interface Tag {
    id: string;
    name: string;
}

export interface Attachment {
    id: string;
    fileName: string;
    fileUrl: string;
    fileType: string;
    uploadedAt: string;
    ticketId: string;
}
