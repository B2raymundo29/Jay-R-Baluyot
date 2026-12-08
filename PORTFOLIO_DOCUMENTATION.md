# PROJECT DOCUMENTATION
## Personal Portfolio Website — Jay-r Cado Baluyot

---

## 1. Project Title

**Personal Portfolio Website — Jay-r Cado Baluyot**

A responsive, single-page personal portfolio website for Jay-r Cado Baluyot, a third-year Bachelor of Science in Computer Engineering student at Sultan Kudarat State University.

---

## 2. Introduction and Project Description

This project is a personal portfolio website designed to showcase the academic background, skills, projects, achievements, and contact information of Jay-r Cado Baluyot. The website serves as a digital resume and an online presence where visitors can learn about the student's journey, view academic achievements and certificates, explore built projects, and reach out through a contact form.

The website is built as a single-page application with smooth scrolling navigation between sections: Home, About, Skills, Education, Projects, Achievements, Experience, Resume, and Contact. It includes a light/dark theme toggle, a music player, reveal-on-scroll animations, and a mobile-responsive navigation menu.

---

## 3. Objectives

1. To create a professional online portfolio that represents the identity and academic accomplishments of a Computer Engineering student.
2. To provide a central platform for showcasing projects, certificates, and skills to potential collaborators, instructors, and employers.
3. To implement a responsive design that works on desktop, tablet, and mobile devices.
4. To apply front-end web development skills using HTML, CSS, and JavaScript.
5. To include interactive features such as theme switching, animations, and a functional contact form.

---

## 4. Target Audience

- **Instructors and Academic Advisers** — to review the student's academic achievements and projects.
- **Potential Employers and Internship Providers** — to assess technical skills and project experience.
- **Fellow Students and Peers** — to share learning experiences and project ideas.
- **General Visitors** — anyone interested in learning about the profile and work of Jay-r Cado Baluyot.

---

## 5. Website Features and Functionalities

| Feature | Description |
|---------|-------------|
| **Responsive Navigation** | Fixed navbar with smooth-scroll links to all sections; collapsible mobile menu. |
| **Home / Hero Section** | Introduction with profile picture (`pic2.jpg`), badges, call-to-action buttons, and background music player. |
| **About Me** | Personal bio, career goal, personal mission, and interests/hobbies grid. |
| **Skills** | Technical skills (AutoCAD, C++, HTML, CSS, JavaScript) with progress bars; soft skills (Communication, Leadership). |
| **Education** | Timeline of education from elementary to current college studies at Sultan Kudarat State University. |
| **Projects** | Project cards with category tags (Hardware/Software), dual-image hover effect, descriptions, meta details, and view buttons. |
| **Achievements** | Latest achievement highlight (PAISULABAN QUEEN 2026) with photo, followed by college achievement certificates (Tech Talk 1, Tech Talk 2, Certificate of Appreciation, PUKAW KALILINTAD 2.0) displayed with certificate images. |
| **Experience** | Placeholder section for internship, academic activities, laboratory experience, training, and volunteer activities. |
| **Resume** | Curriculum Vitae summary and downloadable resume document (`Jay-R_C_Baluyot_Resume.docx`). |
| **Contact** | Contact information (email, phone, location, social media) and a working contact form with validation. |
| **Theme Toggle** | Light and dark mode switching with persistence in localStorage. |
| **Back to Top** | Floating button that appears on scroll for quick navigation to the top. |
| **Reveal Animations** | Sections fade in and slide up as the user scrolls down the page. |
| **Morph Page Transition** | Circular morph overlay transition triggered when navigating between sections via the navbar. |
| **Music Player** | Background audio player with play/pause controls and a dancing profile animation. |

---

## 6. Technologies and Tools Used

| Category | Technology / Tool |
|----------|-------------------|
| **Markup Language** | HTML5 |
| **Styling** | CSS3 (variables, flexbox, grid, media queries, clip-path, transitions) |
| **Interactivity** | JavaScript (ES6+) |
| **Icons** | Inline SVG symbols (sprite system) |
| **Fonts** | Google Fonts — Plus Jakarta Sans, Sora |
| **Images** | JPG photos for profile, certificates, and project screenshots |
| **Audio** | MP4 audio file for background music |
| **Resume Document** | DOCX file (`Jay-R_C_Baluyot_Resume.docx`) |
| **Development Tools** | Code editor (text editor), web browser for testing |
| **Version Control** | Git |

### Project Files
- `index.html` — Main website structure
- `style.css` — All styling and responsive layouts
- `script.js` — All interactivity and animations
- `Audio.mp4` — Background music
- `pic2.jpg` — Home profile picture
- `PIC 1.jpg` — Achievement photo (PAISULABAN QUEEN 2026)
- `Tech1.jpg`, `Tech2.jpg`, `Cert1.jpg`, `Cert2.jpg` — Certificate images
- `speak1.jpg`, `speak2.jpg` — Speaker project images
- `power1.jpg`, `power2.jpg` — Power Supply project images
- `sof1.jpg`, `sof2.jpg` — Data Modeling project images
- `Profile Pic.jpg` — Alternate profile image
- `Jay-R_C_Baluyot_Resume.docx` — Downloadable resume

---

## 7. Website Structure or Sitemap

```
index.html (Single-Page Portfolio)
├── Header / Navbar
│   ├── Brand (Jay-r Cado Baluyot)
│   ├── Nav Menu: Home, About, Skills, Education, Projects, Achievements, Experience, Resume, Contact
│   ├── Theme Toggle (Light/Dark)
│   └── Mobile Menu Toggle
├── Home (Hero)
│   ├── Introduction text
│   ├── Profile photo (pic2.jpg)
│   ├── Badges (BS Computer Engineering, BSCpE 3, Academic Achievements, Technical Skills)
│   ├── Music Player (Audio.mp4)
│   └── Call-to-action buttons
├── About Me
│   ├── Biography
│   ├── Bio Facts (Name, Program, Year Level, University)
│   ├── Career Goal card
│   ├── Personal Mission card
│   └── Interests & Hobbies grid
├── Skills
│   ├── Technical Skills grid (AutoCAD, C++, HTML, CSS, JavaScript)
│   └── Soft Skills grid (Communication, Leadership)
├── Education
│   └── Timeline (Elementary, Junior High, Senior High, College)
├── Projects
│   ├── Project 01: Speaker (Hardware) — speak1.jpg, speak2.jpg
│   ├── Project 02: Data Modeling (Software) — sof1.jpg, sof2.jpg
│   └── Project 03: Power Supply (Hardware) — power1.jpg, power2.jpg
├── Achievements
│   ├── Latest Achievement: PAISULABAN QUEEN 2026 (PIC 1.jpg)
│   ├── College Achievements grid:
│   │   ├── Certificate of Appreciation — Tech Talk 1 (Tech1.jpg)
│   │   ├── Certificate of Appreciation — Tech Talk 2 (Tech2.jpg)
│   │   ├── Certificate of Appreciation (Cert1.jpg)
│   │   └── Certificate of Participation — PUKAW KALILINTAD 2.0 (Cert2.jpg)
│   └── Minor Awards section
├── Experience
│   └── Experience placeholder card
├── Resume
│   ├── Curriculum Vitae summary
│   └── Download Resume (Jay-R_C_Baluyot_Resume.docx)
├── Contact
│   ├── Contact Info (Email, Phone, Location, Social Media)
│   └── Contact Form with validation
├── Footer
│   ├── Brand, Quick Links, Social Links
│   └── Copyright & Built with notice
└── Back to Top button
```

---

## 8. Screenshots of Each Website Section

*Placeholder for screenshots. To generate screenshots, open `index.html` in a web browser and capture each section:*

1. **Home / Hero** — Profile picture, introduction, badges, music player.
2. **About Me** — Bio, career goal, personal mission, hobbies.
3. **Skills** — Technical and soft skills with progress bars.
4. **Education** — Timeline from elementary to college.
5. **Projects** — Speaker, Data Modeling, Power Supply cards with images.
6. **Achievements** — PAISULABAN QUEEN 2026 highlight and college certificates.
7. **Experience** — Experience placeholder card.
8. **Resume** — CV summary and resume download button.
9. **Contact** — Contact details and contact form.
10. **Footer** — Brand, links, social media, copyright.

*(Insert screenshots here when converting this document to PDF.)*

---

## 9. Challenges Encountered and Solutions

| Challenge | Solution |
|-----------|----------|
| **Responsive layout across devices** | Used CSS Grid and Flexbox with media queries at breakpoints (1080px, 960px, 860px, 720px) to restructure grids and navigation for mobile. |
| **Dual-image hover effect on project cards** | Positioned two images absolutely within `.project-media` and toggled opacity on `:hover` to swap between primary and detail images. |
| **Smooth section navigation with morph effect** | Created a `.page-transition` overlay using `clip-path: circle()` that morphs open/closed on nav clicks, combined with `window.scrollTo()` for smooth scrolling. |
| **Theme persistence (light/dark mode)** | Saved the selected theme to `localStorage` and applied it on page load via `data-theme` attribute and CSS variables. |
| **Reveal-on-scroll animations** | Used `IntersectionObserver` to add a `.visible` class to elements with the `.reveal` class when they enter the viewport. |
| **Contact form validation** | Implemented client-side validation in JavaScript for required fields, minimum lengths, and email pattern matching before allowing submission. |
| **Certificate image layout** | Styled `.certificate-slot` with `overflow: hidden` and `border-radius` so certificate images display cleanly within achievement cards. |
| **Mobile menu accessibility** | Added ARIA attributes (`aria-expanded`, `aria-label`, `aria-controls`) and keyboard Escape support to close the mobile menu. |
| **Background music autoplay restrictions** | Browsers block autoplay; implemented a user-click music toggle button with play/pause state and a dancing profile animation. |

---

## 10. Conclusion and Learning Experiences

This personal portfolio project successfully created a responsive, interactive, and professional online presence for a Computer Engineering student. Through this project, the following were learned and accomplished:

- **Front-end development proficiency** — Gained hands-on experience structuring semantic HTML5, styling with modern CSS3 (variables, grid, flexbox, transitions), and adding interactivity with vanilla JavaScript.
- **Responsive design** — Learned to build layouts that adapt gracefully from desktop to mobile using media queries and flexible units.
- **User experience (UX)** — Implemented smooth scrolling, morph transitions, reveal animations, theme switching, and accessible navigation to improve site usability.
- **Project organization** — Managed multiple assets (images, audio, resume document) and kept code separated into HTML, CSS, and JavaScript files.
- **Problem solving** — Overcame challenges such as image hover swaps, scroll-based animations, form validation, and browser autoplay restrictions.

The portfolio serves as a living document of the student's academic journey and can be continuously updated with new projects, skills, and achievements as they progress through their Bachelor of Science in Computer Engineering program.

---

**Prepared by:** Jay-r Cado Baluyot  
**Program:** BS Computer Engineering, BSCpE 3  
**Institution:** Sultan Kudarat State University  
**Year:** 2026
