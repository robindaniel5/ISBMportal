# ISB&M Campus Portal

Run `npm ci` and `npm run dev`. Use `npm run build` for production assets and `npx vite preview --port 4173` for the local preview.

Admission, Academic Chairperson, Faculty and Student share one frontend. The login accepts blank fields or arbitrary text. This is a prototype with sample data and no secure authentication. Use test records only.

The chairperson can assign faculty per trimester and certify eligibility under Results. Review attendance, internship and financial clearance manually. Faculty can select a teaching profile, download a section template under Upload Marks and publish CSV records. Use studentId,internal,endTerm with scores as percentages. Results use 70% internal and 30% end-term, separate 50% assessment minima, and a six-point scale. Sample subjects are equally weighted and repeat across the two years.

Faculty assignments, marks, certifications and attendance are local to the browser. Attendance requires HTTPS or localhost. Photo previews and exact positions are transient. Punch times are local records. The trial geofence in Attendance.jsx uses a 250 m radius near the Nande campus (18.5436, 73.7328), based on https://www.isbmcoe.org/pdf/criteria2/4.1.1.pdf pages 31 and 34. Confirm with campus staff before deployment. Browser coordinates, timestamps and uploaded photos are not proof of identity or classroom presence. Admissions and placement activity is simulated. The placement dashboard uses Pune (Nande) data and posted compensation, not realized salaries.

Run `node check.mjs` after building to check the main workflows in Edge with simulated locations.
