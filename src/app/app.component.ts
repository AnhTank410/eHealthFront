import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { HeaderComponent } from './components/header/header.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'ehealth-app';
  showHeader = true;

  constructor(private router: Router) {}

  ngOnInit() {
    // Set initial header visibility
    this.updateHeaderVisibility(this.router.url);
    
    // Listen to route changes
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.updateHeaderVisibility(event.url);
    });
  }

  private updateHeaderVisibility(url: string) {
    // Show header for all routes EXCEPT admin and doctor routes
    this.showHeader = !url.startsWith('/admin') && !url.startsWith('/doctor');
    console.log('URL:', url, 'Show Header:', this.showHeader);
  }
}
