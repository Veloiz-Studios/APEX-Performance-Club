# APEX Performance Club — Product Requirements Document

Nov 29, 2026 · @Moiz Shaikh

## 1. Overview

APEX Performance Club is a fictional luxury fitness club. This project builds its complete, premium, multi-page website as a flagship Veloiz Studios portfolio piece that demonstrates the studio's Business Website package.

**Objective.** Deliver a polished, responsive, accessible, interactive, optimized site that looks like a professionally designed premium fitness brand, not a generic gym template, and is ready for static deployment.

**The site must demonstrate:**

- Premium website design and custom brand identity
- Multi-page architecture with conversion-focused UI/UX
- Advanced frontend animation
- Data-driven content
- Individual trainer profile pages
- Individual transformation story pages
- A cinematic, scroll-controlled video experience
- Responsive desktop and mobile layouts
- SEO-friendly structure and static hosting compatibility

**Out of scope (do not build):**

- Database infrastructure
- Authentication and user accounts
- Admin dashboards
- Backend booking systems
- Server-side APIs and server actions
- Payment processing and subscription management

All content lives in structured local TypeScript data files.

**Quality bar.** The result must read as agency-designed: strong visual direction, excellent typography, consistent brand language, intentional interactions, fast performance and a professional mobile experience. No unfinished collections of sections.

## 2. Technology stack and constraints

The site is a frontend-only static build on current stable, mutually compatible versions. If the repository already has a working Next.js setup, adapt it rather than rebuild.

| Layer | Choice | Used for |
| --- | --- | --- |
| Framework | Next.js (App Router) | Routing, static generation, metadata |
| Language | TypeScript | Typed data models and components |
| Styling | Tailwind CSS | Design tokens, layout, responsive styling |
| Scroll animation | GSAP + ScrollTrigger | Video scrubbing, pinned sections, scroll transitions |
| UI motion | Framer Motion | Page transitions, entrances, mobile nav, hover |
| Icons | Lucide React | Interface icons |

**Constraints**

- Use reusable components and a clean project structure.
- Add no unnecessary libraries.
- Inspect the existing repository before changing anything.
- No server actions, API routes, database or server-only dependencies.

## 3. Brand identity

**Brand name:** APEX Performance Club

**Personality:** premium, athletic, confident, disciplined, modern, performance-focused, minimal and sophisticated.

**Brand statement:** "BUILT FOR MORE. MADE FOR THE NEXT LEVEL."

**Supporting statement:** "Train with purpose. Build strength. Discover what you're capable of."

### Colour palette

| Role | Hex |
| --- | --- |
| Primary background | #111315 |
| Secondary background | #202326 |
| Accent (electric lime) | #B9FF45 |
| Main text | #F4F4F0 |
| Secondary text | #A5A7A8 |
| Borders | #333638 |

Use the lime accent selectively, for important actions, highlights and interactive elements. Avoid excessive neon.

### Typography

- Bold, contemporary display font for headings: large, impactful, editorial.
- Clean sans-serif for body text.
- Uppercase for prominent statements.
- Consistent spacing and a strong typographic hierarchy.

### Design direction

The site should feel like a premium international fitness brand.

**Use:** large editorial layouts, strong visual hierarchy, cinematic gym photography, dark backgrounds, striking image compositions, controlled whitespace, sophisticated transitions and subtle micro-interactions.

**Avoid:** generic Bootstrap-looking layouts, excessive rounded cards, excessive shadows, random gradients, clutter, unnecessary decoration and overused animation.

## 4. Site map and global navigation

The site has ten routes, and every navigation link must work. Testimonials live on the homepage; there is no separate reviews page.

| # | Route | Purpose |
| --- | --- | --- |
| 1 | / | Conversion-focused homepage |
| 2 | /experience | Cinematic scroll-controlled gym tour |
| 3 | /about | Brand storytelling |
| 4 | /programs | All six training programs |
| 5 | /trainers | Trainer directory |
| 6 | /trainers/\[slug\] | Individual trainer profile |
| 7 | /transformations | Sample transformation gallery |
| 8 | /transformations/\[slug\] | Individual transformation story |
| 9 | /membership | Membership concepts and FAQs |
| 10 | /contact | Enquiry form and contact placeholders |

### Header and navigation

**Desktop:** APEX logo, Home, About, Programs, Trainers, Transformations, Membership, Explore the Gym, and a "Book a Free Session" CTA.

**Mobile:** compact logo, accessible menu button, smooth open and close, clearly visible links, CTA button and correct keyboard interaction.

**Behaviour:**

- Sticky or fixed where appropriate, with subtle transitions on scroll.
- Must not obstruct page content.
- Header, footer and mobile navigation are reusable components.

## 5. Homepage (/)

The homepage is the main conversion-focused page. It uses a normal premium hero, never the scroll-controlled cinematic video, and the experience video must not load here. Sections appear in this order.

| # | Section | Content | CTA / link |
| --- | --- | --- | --- |
| 1 | Hero | Full-width premium gym photography. Headline "BUILT FOR MORE. MADE FOR THE NEXT LEVEL." with the supporting statement. | Explore the Gym → /experience; Book a Free Session → /contact |
| 2 | About APEX | Philosophy, training approach, commitment to performance, community, focus on progress. Editorial layout with image reveals. | Discover Our Story → /about |
| 3 | Training Programs | Six cards, each with image, name, short description and an Explore action. | → /programs |
| 4 | The APEX Experience | Strength area, modern equipment, functional zone, personal coaching, recovery concept, community. Editorial images, grid, subtle reveals. | Explore the Gym → /experience |
| 5 | Meet the Trainers | Jordan Hale, Maya Brooks, Ethan Cole: portrait, name, specialization, short intro, View Profile. | Meet All Trainers → /trainers |
| 6 | Transformations | Three fictional stories: image, display name, goal, intro, Read Story. Labelled as illustrative sample stories, not verified results. | → /transformations |
| 7 | Member Reviews | Three fictional testimonial cards with author, short feedback, optional star rating, subtle animation. Labelled as illustrative sample testimonials. | None |
| 8 | Membership Preview | Essential, Performance, Elite with sample benefits. Every price reads "Enquire for Pricing". | Explore Membership → /membership |
| 9 | Final CTA | Headline "YOUR NEXT LEVEL STARTS HERE." Supporting text "Take the first step towards a stronger, more capable you." | BOOK YOUR FREE SESSION → /contact |
| 10 | Footer | APEX logo, short brand statement, navigation, programs, contact page link, social placeholders, copyright, privacy and terms links. | Links only |

**Hero requirements:** strong typography, high-quality background image, readable contrast, carefully positioned CTAs, subtle entrance animation, responsive composition, optional understated background movement.

**Footer rule:** do not invent actual contact details or social URLs.

## 6. Cinematic experience (/experience)

The signature visual feature: a cinematic, scroll-controlled journey through a premium fitness club. The homepage "Explore the Gym" button leads here.

### Scene sequence

| Scene | Name | Content |
| --- | --- | --- |
| 1 | Opening Introduction | Headline "STEP INTO A NEW STANDARD." over an introductory gym scene |
| 2 | The Entrance | Reveal of the club entrance and interior atmosphere |
| 3 | Strength Zone | Weights, machines, equipment, strength training |
| 4 | Performance Zone | Functional training, conditioning, athletes in action |
| 5 | Personal Coaching | Trainer-led sessions and coaching |
| 6 | Community | Atmosphere, people training, club environment |
| 7 | Final CTA | Headline "THIS IS WHERE YOU BEGIN." with CTA "BOOK YOUR FREE SESSION" → /contact |

### Technical requirements

- HTML5 video element. Expected file: /public/videos/apex-gym-experience.mp4. Expected poster: /public/images/experience-poster.webp.
- GSAP and ScrollTrigger pin the main cinematic section and map scroll progress to video.currentTime.
- Scene progress drives transitions between scene-specific heading overlays, with smooth text transitions.
- Video is muted and uses playsInline. Audio never autoplays.
- Optimize preload behaviour, handle loading properly and avoid unnecessarily large downloads.
- End with a clean CTA and keep a premium cinematic atmosphere throughout.

### Reusable video component states

The video assets may not exist when development begins. Never assume the video path resolves. The component must handle:

1. Loading state
2. Video-ready state
3. Error and fallback state
4. Poster fallback
5. Mobile fallback
6. Reduced-motion fallback

When video is unavailable, show a deliberate premium static presentation, not a broken black screen. The section must stay usable without video.

**Mobile.** Use a different mobile interaction if needed rather than forcing desktop-style scrubbing onto mobile devices.

**Reduced motion.** Respect prefers-reduced-motion.

## 7. Inner pages

### About (/about)

A complete brand storytelling page. It should look noticeably different from the homepage while staying on brand, with striking photography and editorial text layouts. Sections: hero introduction, Our Story, Our Philosophy, The APEX Approach, Training Standards, Facilities, Community and Culture, Final CTA.

### Programs (/programs)

Show all six programs: Strength & Conditioning, Personal Training, Functional Fitness, Fat Loss & Conditioning, Mobility & Recovery, Sports Performance. Each has an image, description, key training elements, potential benefits, intended audience and an enquiry CTA. Descriptions must be responsible and non-medical, with no guaranteed outcomes.

### Trainers (/trainers)

A premium directory of three fictional trainers. Each card shows portrait, full name, specialization, short introduction and a View Profile CTA that opens the correct detail page. Data comes from a TypeScript file.

| Trainer | Specialization |
| --- | --- |
| Jordan Hale | Strength & Conditioning |
| Maya Brooks | Functional Fitness |
| Ethan Cole | Performance & Mobility |

### Transformations (/transformations)

A premium gallery of three clearly fictional stories. Each card shows a sample image, member display name, starting goal, brief introduction and a Read Story CTA. Label the collection as concept/sample stories and never claim the results are verified. Add filtering only if it genuinely improves the experience.

### Membership (/membership)

Three sample membership concepts: Essential, Performance, Elite. Include a clear comparison, features, benefits, recommended-plan styling, FAQs and enquiry CTAs. Do not invent commercial prices; use "Enquire for Pricing". The page should be conversion-focused.

### Contact (/contact)

A polished enquiry page with a strong headline, supporting text, enquiry form, contact information placeholders, WhatsApp CTA placeholder, social placeholders and an FAQ section.

| Form field | Notes |
| --- | --- |
| Full name | Required |
| Email | Validated |
| Phone | Validated |
| Interested program | Select from the six programs |
| Message | Free text |

- Client-side validation and accessible labels.
- There is no backend or form service. Never imply the enquiry is stored or delivered.
- A frontend success preview is allowed, but it must state that this is a prototype and no message was transmitted.
- Contact details are configurable through a central config file. Never invent a real email, business phone number or physical address.

## 8. Detail page templates

Both templates are reusable, data-driven and generated statically with generateStaticParams. All content is fictional sample content.

### Trainer profile (/trainers/\[slug\])

Visually rich and editorial. Each page contains:

1. Full-width trainer hero
2. Portrait
3. Name and specialization
4. Biography
5. Training philosophy
6. Areas of expertise
7. Sample qualifications
8. Sample achievements
9. Training methodology
10. Related programs
11. Other trainers
12. Book a Session CTA

All biographies, certifications and achievements are fictional. Do not invent or imply real-world credentials.

### Transformation story (/transformations/\[slug\])

Carefully designed image layouts. Each page contains:

1. Story hero
2. Fictional member introduction
3. Starting goal
4. Training journey
5. Coaching approach
6. Progress timeline
7. Before-and-after visual area
8. Member reflection
9. Related program
10. Related trainer
11. Free trial CTA

Do not fabricate real health outcomes or guaranteed fitness results, and do not present the stories as verified.

## 9. Data and component architecture

All content is held in typed local TypeScript files so detail pages are data-driven. Individual trainer or transformation content must not be hardcoded across multiple page components. Create reusable interfaces and typed data models.

| File | Holds |
| --- | --- |
| data/trainers.ts | Trainer profiles |
| data/programs.ts | The six programs |
| data/transformations.ts | Sample transformation stories |
| data/testimonials.ts | Sample testimonials |
| data/membership.ts | Membership tiers and FAQs |
| config/site.ts | Central site and contact configuration |

### Suggested project structure

Adapt as needed while keeping responsibilities separate.

```text
src/
  app/
    layout.tsx, globals.css, page.tsx
    experience/page.tsx
    about/page.tsx
    programs/page.tsx
    trainers/page.tsx, trainers/[slug]/page.tsx
    transformations/page.tsx, transformations/[slug]/page.tsx
    membership/page.tsx
    contact/page.tsx
  components/
    layout/          Header, Footer, MobileNavigation
    home/            Hero, AboutPreview, ProgramsPreview, ExperiencePreview,
                     TrainersPreview, TransformationsPreview, Testimonials,
                     MembershipPreview, FinalCTA
    experience/      CinematicExperience, ExperienceScene, ExperienceFallback
    trainers/        TrainerCard, TrainerGrid, TrainerHero
    transformations/ TransformationCard, TransformationGrid, TransformationStory
    shared/          SectionHeading, CTAButton, ImageReveal, TextReveal, FAQ
    ui/              Button, Container
  data/              trainers, programs, transformations, testimonials, membership
  config/            site.ts
  lib/               animations/, utils/
```

## 10. Animation system

Animation must be polished and intentional, supporting the design rather than distracting from content. Do not animate everything.

| Tool | Responsibility |
| --- | --- |
| GSAP + ScrollTrigger | Cinematic video scrubbing, pinned experience sections, scroll-based transitions, complex image reveals where needed |
| Framer Motion | Small page transitions, section entrances, mobile navigation, hover interactions, minor interface motion |
| CSS | Simple hover and transition effects |

**Rules**

- Clean up GSAP ScrollTriggers and listeners on component unmount.
- Prevent hydration issues.
- Respect prefers-reduced-motion everywhere.
- Keep animations efficient so they do not hurt performance.

## 11. Image and video assets

Assets live under public/. Use appropriately licensed, high-quality editorial gym photography with a consistent treatment, and never random unrelated imagery per page.

| Asset | Approx. count |
| --- | --- |
| Homepage hero | 1 |
| About and facilities | 4–6 |
| Training programs | 6 |
| Trainer portraits | 3 |
| Transformation stories | 6 |
| Membership imagery | 1–2 |
| Experience video (/public/videos/apex-gym-experience.mp4) | 1 |
| Experience poster (/public/images/experience-poster.webp) | 1 |

**Requirements**

- Optimize images to WebP or AVIF where suitable, with responsive sizing and lazy loading below the fold.
- Use a static-compatible image configuration.
- Do not rely on unstable remote image URLs as the only visual source.
- Provide a consistent fallback for missing images.
- Compress the video and avoid loading it on the homepage.
- Report missing assets after every development phase.

## 12. Non-functional requirements

### Responsive design

Fully responsive and tested at large desktop, standard laptop, tablet, mobile and small mobile. Mobile is a carefully designed experience, not a reduced desktop layout. No horizontal scrolling. Pay particular attention to:

- Navigation and hero typography
- Image cropping and grid layouts
- Trainer and transformation cards
- The cinematic experience
- Forms and CTA buttons

### SEO and accessibility

- Unique page titles and meta descriptions, plus Open Graph metadata
- Semantic HTML with a correct heading hierarchy
- Descriptive image alt text
- Keyboard-accessible navigation and visible focus indicators
- Sufficient colour contrast
- Accessible form labels
- Reduced-motion support
- No fake contact details or false business information

### Performance

- Fast initial load, optimized and lazy-loaded images, compressed video
- Minimal layout shift
- Efficient animations with proper cleanup of listeners
- Correct client and server component boundaries
- Responsive image delivery
- The experience video loads only on /experience, so the homepage is unaffected

## 13. Deployment, content integrity and positioning

### Static deployment (Cloudflare Pages)

- Configure Next.js static export with output: "export", if compatible.
- No server actions, API routes, database or server-only dependencies.
- Use generateStaticParams for all dynamic routes.
- Ensure every page builds and all assets resolve correctly.
- Use a static-compatible image configuration and test the production build.
- Do not deploy automatically, purchase hosting or external services, or configure paid services without approval.

### Content integrity rules

- Trainers, biographies, qualifications and achievements are fictional sample content, with no implied real-world credentials.
- Transformation stories and testimonials are illustrative samples, labelled as such, never presented as real or verified.
- Program, trainer and transformation copy is non-medical and promises no guaranteed outcomes.
- Membership shows no invented prices; use "Enquire for Pricing".
- Never invent a real email, phone number, physical address or social URL. Keep contact details in config/site.ts as placeholders.
- The contact form must state it is a prototype and that nothing is transmitted.

### Business package positioning

The project demonstrates Veloiz Studios' Business Website package: multi-page site, premium UI/UX, custom branding, gallery, testimonials, conversion-focused sections, trainer directory, responsive layouts and enhanced on-page SEO.

The cinematic experience page and the extensive custom detail pages are advanced portfolio enhancements. Document this distinction internally. Do not state that every advanced feature is included in the standard ₹9,999 package, and do not show any package price on the APEX site.

## 14. Development workflow, QA and acceptance

Build in controlled phases, not a careless one-shot. Start by inspecting the existing repository and reporting: current framework and dependencies, folder structure, reusable code, missing dependencies and implementation risks. Then begin Phase 1 and the homepage foundation.

### Phases

1. **Repository inspection and foundation:** inspect files and dependencies, set design tokens and fonts, establish layout, build navigation and footer, create reusable UI components.
2. **Homepage:** build all ten sections, verify visual quality and mobile responsiveness, check every CTA link.
3. **Core inner pages:** About, Programs, Trainers, Transformations, Membership, Contact.
4. **Detail templates:** trainer profiles and transformation stories with static route generation.
5. **Cinematic experience:** video component, ScrollTrigger, scene transitions, video fallback, mobile fallback.
6. **Refinement:** animations, responsive improvements, accessibility, SEO, image optimization, performance.
7. **QA:** production build, every route, internal links, buttons, forms, browser console, responsive layouts, static export.

### After every phase, report

- Completed work summary
- Changed files
- Errors encountered
- Missing assets
- What remains

Never claim anything is complete unless it has been implemented and tested.

### Acceptance criteria

- [ ] All ten routes build and render, and every navigation link and CTA works
- [ ] Production build succeeds with static export (output: "export")
- [ ] Trainer and transformation pages generate through generateStaticParams
- [ ] /experience shows a premium fallback with no video, on mobile and with reduced motion
- [ ] Homepage does not load the experience video
- [ ] Contact form validates client-side and labels itself a prototype
- [ ] No invented prices, contact details, social URLs or real credentials anywhere
- [ ] All fictional testimonials, stories and bios are labelled as samples
- [ ] No horizontal scroll at any tested breakpoint
- [ ] Unique titles, descriptions and Open Graph metadata on every page
- [ ] Keyboard navigation and visible focus work throughout
- [ ] Browser console is clean
- [ ] Nothing deployed automatically

### Known risks and open items

- The video, poster and photography assets may not exist at the start; fallbacks are required and missing assets must be reported.
- Scroll-scrubbed video can stutter on mobile and with long files, so keep the file compressed and use a separate mobile interaction.
- Static export limits image optimization, so a static-compatible image setup is needed.
- Existing repository state is unknown until inspected.
