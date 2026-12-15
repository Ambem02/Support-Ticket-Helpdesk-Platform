import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-create-ticket',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './create-ticket.html',
  styleUrl: './create-ticket.css'
})
export class CreateTicket {

  title = '';
  description = '';
  category = '';
  priority = 'Medium';

  message = '';

  submitTicket() {

    if (!this.title || !this.description ||
        !this.category || !this.priority) {
      this.message = 'Please fill all fields!';
      return;
    }

    this.message = 'Ticket created successfully!';

    this.title = '';
    this.description = '';
    this.category = '';
    this.priority = 'Medium';
  }

}