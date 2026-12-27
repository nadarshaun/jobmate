# JobMate India — Version 3

Static responsive website. No build command, database, paid service or API key is required.

## Deploy with the existing Netlify + GitHub connection
1. Replace the contents of the `jobmate-india` directory in your `nadarshaun/jobmate` repository with these files and folders.
2. Preserve the Google Search Console verification HTML file at this same directory root (do not rename it).
3. Commit to the `main` branch.
4. Netlify should automatically deploy from the connected repository. Confirm the new deployment commit in Netlify → Deploys.
5. Test the homepage, `/sitemap.xml`, each guide and the Google verification URL.

Netlify settings: base directory `jobmate-india`; build command blank; publish directory `.` relative to the base directory.

## Included
- Responsive homepage and client-side resume keyword comparison tool
- Three original career guides
- About, Contact and Privacy pages
- Sitemap, robots.txt, 404 page and Netlify headers

The checker is a basic keyword coverage estimate, not an ATS score or hiring prediction. Resume text is processed in the browser. Contact email is intentionally omitted until a monitored address is supplied.
