import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ContactService } from './contact.service';
import { ToastService } from '../../shared/toast.service';

interface SendEmailRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  providers: [ContactService]
})
export class ContactComponent {
  email: string = `amoghsthampuran@gmail.com`;
  linkedIn: string = `Amogh S Thampuran`;
  github: string = `iamthampuran`;
  
  formData: SendEmailRequest = {
    name: '',
    email: '',
    subject: 'Portfolio Contact',
    message: ''
  };
  
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private contactService: ContactService,
    private toastService: ToastService
  ) {}

  onSubmit(): void {
    if (!this.isFormValid()) {
      this.toastService.error('Please fill in all fields');
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.contactService.sendEmail(this.formData).subscribe({
      next: (response) => {
        console.log('Email sent successfully:', response);
        this.isLoading = false;
        this.toastService.success('Email sent successfully!');
        this.resetForm();
      },
      error: (error) => {
        console.log('Error sending email:', error);
        this.isLoading = false;
        this.toastService.error('Failed to send email. Please try again.');
        console.error('Error sending email:', error);
      }
    });
  }

  private isFormValid(): boolean {
    return this.formData.name.trim() !== '' &&
           this.formData.email.trim() !== '' &&
           this.formData.subject.trim() !== '' &&
           this.formData.message.trim() !== '';
  }

  private resetForm(): void {
    this.formData = {
      name: '',
      email: '',
      subject: 'Portfolio Contact Form',
      message: ''
    };
  }
}

