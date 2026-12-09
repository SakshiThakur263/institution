import React from 'react';

export function HeroEditorialScene() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <img
        src="/images/hero-students.jpg"
        alt="Students studying in a sunlit classroom with mentor guidance"
        className="h-full w-full object-cover object-center"
      />
      {/* Seamless white fade into left headline panel */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2"
        style={{
          background:
            'linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,0.8) 38%, rgba(255,255,255,0) 100%)',
        }}
      />
    </div>
  );
}

export function CampusArchitectureArt() {
  return (
    <img
      src="/images/campus-building.jpg"
      alt="BrightPath Coaching Institute Campus"
      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
    />
  );
}

export function ProgramCardArt({ variant }) {
  const imageMap = {
    early: {
      src: '/images/program-foundation.jpg',
      alt: 'Foundation Years LKG to Class 5',
    },
    primary: {
      src: '/images/program-middle.jpg',
      alt: 'Middle School Classes 6 to 8',
    },
    middle: {
      src: '/images/program-boards.jpg',
      alt: 'Board Excellence Classes 9 to 12',
    },
    high: {
      src: '/images/program-jee-neet.jpg',
      alt: 'IIT-JEE and NEET-UG Coaching',
    },
    skills: {
      src: '/images/program-skills.jpg',
      alt: 'Skills, Coding and Placement Preparation',
    },
  };

  const img = imageMap[variant] || imageMap.primary;

  return (
    <img
      src={img.src}
      alt={img.alt}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}

export function AdmissionsStudentsArt() {
  return (
    <img
      src="/images/admissions-students.jpg"
      alt="Students reading together on campus"
      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
    />
  );
}
