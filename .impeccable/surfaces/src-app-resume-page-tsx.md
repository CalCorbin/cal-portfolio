---
version: 1
slug: "src-app-resume-page-tsx"
primary_target: "src/app/resume/page.tsx"
related_targets: ["src/components/Resume/Resume.tsx","src/components/Landing/Landing.tsx"]
---

# Résumé page

Issue: CalCorbin/cal-portfolio#732.
Scope: new `/resume` page plus a résumé link in the landing header.
Mode: read. Audience: hiring managers and recruiters skimming in under a minute, often after a profile or application link.
Job: give the full résumé as a readable web page, offer the PDF, and lead back to the projects.
Proof: facts from Cal's own PDF résumé only (`public/cal-corbin-resume.pdf`, copied from Cal's file 2026-12-28). Phone number stays off the web page by Cal's choice; the PDF carries it.
Constraints: static export, no comments, 200-line files, 80-line functions. No invented metrics or claims.

## Direction contract

THESIS: The résumé is a sheet on the site, not a web app about a résumé. One framed sheet carries the whole document in the PDF's own order, so a recruiter reads it as they would the PDF. It refuses the category default of a hero, skill bars, and icon cards.

OWN-WORLD: The landing's world: white ground, black monospace, wide letterspacing, lowercase headings, and the asymmetric black frame (thin top and left, heavy right and bottom) around the whole sheet. Section heads sit on a thin black rule. Dates use tabular numerals. #1e90ff appears only on hover and as the focus ring.

STORY: The reader sees name, title, and contact, scans roles and dates, reads the bullets, and downloads the PDF or goes back to the projects.

FIRST VIEWPORT: A top bar with the back link on the left and the framed download button on the right. Below it the centered sheet, up to 52rem wide, opens with a lowercase name, the title, and one contact line. The first role starts in the first viewport. On phones the frame thins and the sheet goes full width.

FORM: Framed sheet, structure 7 of 7 in the grounded list. seed:95849caadbce2a20

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Open decisions: none.
