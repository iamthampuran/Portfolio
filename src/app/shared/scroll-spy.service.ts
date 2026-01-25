import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  private currentSectionSubject = new BehaviorSubject<string>('hero');
  readonly currentSection$ = this.currentSectionSubject.asObservable();

  setCurrentSection(id: string) {
    this.currentSectionSubject.next(id);
  }
}
