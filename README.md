# ISB&M Campus Portal

Run `npm ci` and `npm run dev`. Use `npm run build` for production assets and `npx vite preview --port 4173` for the local preview.

Admission, Academic Chairperson, Faculty and Student share one frontend. The login accepts blank fields or arbitrary text. This is a prototype with sample data and no secure authentication. Use test records only.

The chairperson can assign faculty per trimester and certify eligibility under Results. Review attendance, internship and financial clearance manually. Faculty can select a teaching profile, download a section template under Upload Marks and publish CSV records. Use studentId,internal,endTerm with scores as percentages. Results use 70% internal and 30% end-term, separate 50% assessment minima, and a six-point scale. Sample subjects are equally weighted and repeat across the two years.

Faculty assignments, marks, certifications and attendance are local to the browser. Camera capture needs HTTPS or localhost. Sign-out clears face templates. Admissions and placement activity is simulated. The placement dashboard uses Pune (Nande) data and posted compensation, not realized salaries.

Run `node check.mjs` after building to check the main workflows in Edge with a simulated camera.
