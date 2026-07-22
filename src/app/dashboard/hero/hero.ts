import { IHero } from './../../core/model/hero.model';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HeroService } from '../../core/service/hero-service';

@Component({
  selector: 'app-hero',
  imports: [ReactiveFormsModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements OnInit {
  constructor(
    private heroService: HeroService,
    private cdr: ChangeDetectorRef,
  ) {}

  hero!: IHero;

  myForm = new FormGroup({
    backgroundImage: new FormControl(null),
    title: new FormControl(''),
    description: new FormControl(''),
    badge: new FormControl(''),
    marqueeText: new FormControl(''),
  });

  ngOnInit(): void {
    this.heroService.getHero().subscribe((res) => {
      this.hero = res.hero;

      this.myForm.patchValue({
        title: res.hero.title,
        description: res.hero.description,
        badge: res.hero.badge,
        marqueeText: res.hero.marqueeText,
      });
      this.cdr.detectChanges();
    });
  }

  onSubmit() {
    let formData = new FormData();
    formData.append('title', this.myForm.value.title!);
    formData.append('description', this.myForm.value.description!);
    formData.append('badge', this.myForm.value.badge!);
    formData.append('marqueeText', this.myForm.value.marqueeText!);
    if (this.myForm.value.backgroundImage) {
      formData.append('backgroundImage', this.myForm.value.backgroundImage);
    }
    if (this.hero?._id) {
      return this.heroService.updateHero(this.hero._id, formData).subscribe({
        next: (data) => {
          this.myForm.reset();
        },
        error: (err) => {
          console.error(err);
        },
      });
    }
    return this.heroService.postHero(formData).subscribe((data) => {
      this.hero = data.hero;
      this.myForm.reset();
    });
  }

  onFileChange(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.myForm.patchValue({
        backgroundImage: file,
      });
    }
  }
}
