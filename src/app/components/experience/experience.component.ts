import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { trigger, state, style, transition, animate, stagger, query } from '@angular/animations';

interface Experience {
  id: number;
  company: string;
  position: string;
  duration: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
  logo: string;
  current: boolean;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatChipsModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss'],
  animations: [
    trigger('slideInUp', [
      state('in', style({ opacity: 1, transform: 'translateY(0)' })),
      transition('void => *', [
        style({ opacity: 0, transform: 'translateY(50px)' }),
        animate('600ms ease-out')
      ])
    ]),
    trigger('staggerAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(50px)' }),
          stagger(300, [
            animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class ExperienceComponent implements OnInit {
  visible = false;

  experiences: Experience[] = [
    {
      id: 1,
      company: 'Riverbed Technology',
      position: 'Full Stack Developer',
      duration: 'Jan 2022 - Present',
      location: 'Bangalore, Karnataka',
      description: 'As a Full Stack Software Developer, I contributed to the design and development of high-performance enterprise networking applications, building scalable backend services and intuitive frontend solutions using Python, C++, FastAPI, Django, and React.js. I implemented secure authentication systems with SAML SSO and LDAPS, optimized low-latency APIs for distributed environments, and developed licensing and observability platforms using AWS, PostgreSQL, and InfluxDB. I collaborated with cross-functional teams to deliver reliable, secure, and scalable solutions while driving performance improvements, bug fixes, and engineering best practices.',
      achievements: [
        'Built high-performance SD-WAN enterprise applications using Linux, C++, and Python, focusing on scalable architecture, low-latency networking, traffic management, and protocol optimization for distributed systems.',
        'Developed secure authentication and access systems by implementing SAML SSO with FastAPI, ADFS, and React.js, and led migration from LDAP to LDAPS with TLS to strengthen compliance and enterprise security.',
        'Engineered licensing and backend platforms by creating a Common License Management Framework supporting fixed, floating, and subscription models using Django, Amazon Web Services, and PostgreSQL.',
        'Improved observability and system reliability by optimizing replication statistics analysis and monitoring pipelines with InfluxDB, enabling faster troubleshooting and data-driven performance tuning.',
        'Delivered full-stack product enhancements by resolving 100+ UI/backend issues and contributing across React.js, Node.js, Python, and C++, while supporting CI/CD, vulnerability remediation, and open-source compliance processes.'
      ],
      technologies: ['Angular', 'Python', 'React', 'Docker', 'Kubernetes', 'C++', 'Azure'],
      logo: 'assets/images/Riverbed.jpg',
      current: true
    },
    {
      id: 2,
      company: 'Riverbed Technology',
      position: 'Software Developer - Intern',
      duration: 'Sep 2021 - Jan 2022',
      location: 'Bangalore, Karnataka',
      description: 'As a Software Developer - Intern, I contributed to building enterprise SD-WAN Solution, developing features in C++, Python, and Angular. I implemented REST APIs, optimized database queries, and supported API management, while collaborating with QA and DevOps teams to deliver secure, high-quality, cloud-ready solutions.',
      achievements: [
        'Developed and deployed responsive web applications, improving usability and scalability',
        'Reduced bug reports by 30% through comprehensive testing and debugging practices',
        'Implemented real-time features with WebSocket, enhancing system responsiveness',
        'Optimized database queries, improving API response time by 25%'
      ],
      technologies: ['Angular', 'Python', 'TypeScript', 'Docker', 'Kubernetes', 'C++', 'Azure'],
      logo: 'assets/images/Riverbed.jpg',
      current: false
    },
    {
      id: 3,
      company: 'Newton School',
      position: 'Software Developer Intern',
      duration: 'Mar 2021 - Aug 2021',
      location: 'Virtual Bootcamp',
      description: 'Worked on hands-on projects using Java, MongoDB, Express.js, React, and Node.js (MERN). Collaborated with peers in Agile sprints, developed RESTful APIs, and built responsive web applications while strengthening data structures and algorithms through problem-solving practice.',
      achievements: [
        'Built 3+ full-stack web applications using MERN and Java',
        'Designed and deployed REST APIs integrated with frontend applications',
        'Enhanced problem-solving skills by solving 300+ DSA problems during the program',
        'Gained exposure to version control (Git/GitHub) and collaborative coding practices'
      ],
      technologies: ['ReactJs', 'JavaScript', 'MongoDB', 'Express.js', 'Node.js'],
      logo: 'assets/images/NewtonSchool.jpeg',
      current: false
    }
  ];

  ngOnInit() {
    // Use Intersection Observer to trigger animations when section is visible
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.visible = true;
          }
        });
      }, { threshold: 0.2 });

      const element = document.getElementById('experience');
      if (element) {
        observer.observe(element);
      }
    } else {
      // Fallback for SSR or browsers without IntersectionObserver
      setTimeout(() => {
        this.visible = true;
      }, 500);
    }
  }
}