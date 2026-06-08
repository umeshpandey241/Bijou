import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

interface Value {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-about',
  imports: [CommonModule, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  team = signal<TeamMember[]>([
    {
      name: 'Isabelle Laurent',
      role: 'Founder & Creative Director',
      bio: 'Trained at the École des Bijoux in Paris, Isabelle founded Bijou in 2016 with a vision to bring refined European craftsmanship to a wider audience.',
      image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80',
    },
    {
      name: 'Marcus Chen',
      role: 'Master Goldsmith',
      bio: 'With 20 years of experience crafting fine jewelry, Marcus leads our atelier, ensuring every piece meets the exacting standards Bijou is known for.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    },
    {
      name: 'Amara Osei',
      role: 'Head of Sourcing',
      bio: 'Amara oversees the ethical sourcing of all our materials, building long-term relationships with certified mines and artisan suppliers globally.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    },
  ]);

  values = signal<Value[]>([
    {
      icon: '◇',
      title: 'Ethical Sourcing',
      description: 'Every gemstone and metal we use is traceable to certified ethical sources. We are committed to responsible mining and fair trade practices.',
    },
    {
      icon: '⊕',
      title: 'Artisan Craftsmanship',
      description: 'Each piece is handcrafted in our atelier by master goldsmiths with decades of experience. No shortcuts, no compromises.',
    },
    {
      icon: '○',
      title: 'Timeless Design',
      description: 'We design pieces meant to be worn for a lifetime and passed down. Beauty that transcends seasons and trends.',
    },
    {
      icon: '△',
      title: 'Lifetime Guarantee',
      description: 'Every Bijou piece comes with our lifetime guarantee. If something is ever wrong, we will make it right.',
    },
  ]);

  milestones = signal([
    { year: '2016', event: 'Bijou founded in New York by Isabelle Laurent' },
    { year: '2018', event: 'Opened first flagship store in SoHo' },
    { year: '2019', event: 'Launched ethical sourcing programme' },
    { year: '2021', event: 'Expanded to London and Paris' },
    { year: '2023', event: 'Reached 50,000 happy customers worldwide' },
    { year: '2025', event: 'Launched sustainable packaging initiative' },
  ]);
}
