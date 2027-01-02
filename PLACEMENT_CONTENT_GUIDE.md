# Placement content through 2029

Edit src/data/portfolioData.js and src/data/projects.js. Core contracts live in src/data/schema.ts. Use the following locations only for approved public assets. Keep originals, private documents and consent records outside the repository.

| Record | Location and fields | Review |
| --- | --- | --- |
| Professional portrait | public/profile/portrait.webp and Profile.portrait | Reserved for a future portrait component. Supply alt text and clear publication rights. |
| Résumé | public/Shri-Kavin-D-K.pdf | Replace in place. Check selectable text, links, date, CGPA and both download buttons. |
| Internships | jobs with company, role, optional period and contributions | Use confirmed month ranges. Lead with the strongest personal contribution. Review timeline labels when adding ongoing employment. |
| Certificates | certifications with title, detail and optional url | Prefer a public issuer verification URL. Never upload ID documents. Update the credential summary used by search. |
| Hackathons | awardTitles and achievements, optional RecordItem.photo under public/events/ | Reserve photos for future rendering with team consent and captions. Keep dates and placement exact. |
| Projects | projects with stable id, problem, solution, stack, steps, outcome and contribution | Separate team results from individual work. Optional team lists collaborators. |
| Gallery and demo | public/projects/<id>/ or pinned public screenshots, screenshots as [label, URL] pairs and demo as HTTPS URL | Check captions, remove sensitive data and verify keyboard access. Local paths start with ./ for Pages. |
| Research | project.note and publications with title, detail and URL | Label open questions separately from published work. Add publications only with evidence. |

Each semester, verify links in a signed-out browser, review Ask Kavin results, print Recruiter mode and compare the PDF with the site. Run the release checklist before publishing. The existing résumé is an independent snapshot. Its text extracted in reading order with pypdf. This does not certify universal ATS compatibility.
