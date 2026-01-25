import { Component, AfterViewInit, inject } from '@angular/core';
import { NavbarComponent } from './sections/navbar/navbar.component';
import { HeroComponent } from './sections/hero/hero.component';
import { AboutComponent } from './sections/about/about.component';
import { ProjectsComponent } from './sections/projects/projects.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { ContactComponent } from './sections/contact/contact.component';
import { FooterComponent } from './sections/footer/footer.component';
import { ToastContainerComponent } from './shared/toast.component';
import { ScrollSpyService } from './shared/scroll-spy.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, HeroComponent, AboutComponent, ProjectsComponent, ExperienceComponent, ContactComponent, FooterComponent, ToastContainerComponent],
  template: `
    <app-toast-container></app-toast-container>
    <app-navbar></app-navbar>
    <main>
      <app-hero></app-hero>
      <app-about></app-about>
      <app-projects></app-projects>
      <app-experience></app-experience>
      <app-contact></app-contact>
    </main>
    <app-footer></app-footer>
  `,
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit {
  private spy = inject(ScrollSpyService);

  ngAfterViewInit(): void {
    const sectionIds = ['hero', 'about', 'projects', 'experience', 'contact'];
    const sections = sectionIds
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          this.spy.setCurrentSection(visible.target.id);
        }
        entries.forEach(e => {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) {
            el.classList.add('in-view');
          }
        });
      },
      { threshold: [0.2, 0.5, 0.8], rootMargin: '0px 0px -30% 0px' }
    );

    sections.forEach(s => observer.observe(s));
  }
}
