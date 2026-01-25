import { Component, HostBinding, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollSpyService } from '../../shared/scroll-spy.service';
import { ThemeService } from '../../shared/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  private spy = inject(ScrollSpyService);
  themeService = inject(ThemeService);
  activeId: string = 'hero';

  @HostBinding('class.scrolled') scrolled = false;

  constructor() {
    this.spy.currentSection$.subscribe(id => (this.activeId = id));
    window.addEventListener('scroll', () => {
      this.scrolled = window.scrollY > 24;
    }, { passive: true });
  }

  scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
