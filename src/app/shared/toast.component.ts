import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, Toast } from './toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container">
      <div 
        *ngFor="let toast of toasts"
        class="toast"
        [ngClass]="'toast-' + toast.type"
        [@slideIn]
        [style.backgroundColor]="bgColor(toast.type)"
        [style.color]="fgColor(toast.type)"
        [style.border]="borderStyle(toast.type)"
      >
        {{ toast.message }}
        <button class="toast-close" (click)="toastService.remove(toast.id)">×</button>
      </div>
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed !important;
      top: 20px !important;
      right: 20px !important;
      z-index: 2147483647 !important;
      display: flex;
      flex-direction: column;
      gap: 12px;
      pointer-events: none;
      -webkit-transform: translateZ(0);
      transform: translateZ(0);
    }

    .toast {
      padding: 16px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      min-width: 300px;
      max-width: 500px;
      font-weight: 500;
      pointer-events: auto;
      animation: slideInRight 0.3s ease-out;
      will-change: transform, opacity;
      -webkit-backface-visibility: hidden;
    }

    .toast-success {
      background-color: #dcfce7;
      color: #166534;
      border: 1px solid #86efac;
    }

    .toast-error {
      background-color: #fee2e2;
      color: #991b1b;
      border: 1px solid #fca5a5;
    }

    .toast-info {
      background-color: #dbeafe;
      color: #1e40af;
      border: 1px solid #93c5fd;
    }

    .toast-warning {
      background-color: #fef3c7;
      color: #92400e;
      border: 1px solid #fcd34d;
    }

    .toast-close {
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: inherit;
      padding: 0;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0.7;
      transition: opacity 0.2s;
    }

    .toast-close:hover {
      opacity: 1;
    }

    @keyframes slideInRight {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    @media (prefers-color-scheme: dark) {
      .toast-success {
        background-color: #064e3b;
        color: #d1fae5;
        border-color: #6ee7b7;
      }

      .toast-error {
        background-color: #7f1d1d;
        color: #fecaca;
        border-color: #f87171;
      }

      .toast-info {
        background-color: #0c2340;
        color: #bfdbfe;
        border-color: #60a5fa;
      }

      .toast-warning {
        background-color: #78350f;
        color: #fef08a;
        border-color: #fbbf24;
      }
    }
  `]
})
export class ToastContainerComponent implements OnInit {
  toasts: Toast[] = [];

  constructor(public toastService: ToastService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.toastService.toasts.subscribe(toasts => {
      this.toasts = toasts;
      this.cdr.detectChanges();
    });
  }

  bgColor(type: Toast['type']): string {
    switch (type) {
      case 'success': return '#dcfce7';
      case 'error': return '#fee2e2';
      case 'info': return '#dbeafe';
      case 'warning': return '#fef3c7';
      default: return '#ffffff';
    }
  }

  fgColor(type: Toast['type']): string {
    switch (type) {
      case 'success': return '#166534';
      case 'error': return '#991b1b';
      case 'info': return '#1e40af';
      case 'warning': return '#92400e';
      default: return '#111827';
    }
  }

  borderStyle(type: Toast['type']): string {
    switch (type) {
      case 'success': return '1px solid #86efac';
      case 'error': return '1px solid #fca5a5';
      case 'info': return '1px solid #93c5fd';
      case 'warning': return '1px solid #fcd34d';
      default: return '1px solid rgba(0,0,0,0.08)';
    }
  }
}
