import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.css'
})
export class TicketList {

  tickets = [
    {
      id: 1,
      subject: 'Login Issue',
      description: 'Unable to login',
      status: 'Open'
    },
    {
      id: 2,
      subject: 'Password Reset',
      description: 'Need password reset',
      status: 'Closed'
    }
  ];

}