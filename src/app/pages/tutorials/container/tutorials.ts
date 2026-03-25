import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tutorial, TutorialService } from '../services/tutorial.service';

@Component({
  selector: 'app-tutorials',
  imports: [RouterOutlet],
  templateUrl: './tutorials.html',
  styleUrl: './tutorials.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [TutorialService],
})
export class Tutorials implements OnInit {
  protected readonly tutorialService = inject(TutorialService);

  tutroials = signal<Tutorial[]>([]);

  ngOnInit() {
    // Initialization logic here
    this.tutorialService.getTutorials().subscribe((tutorials) => {
      console.log('Tutorials loaded:', tutorials);
      this.tutroials.set(tutorials);
    });
  }
}
