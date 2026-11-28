NEXUS TUTORIALS - HOMEPAGE SEO & SECURITY PACKAGE

Upload these files to the root of the website repository:
- index.html
- menu.js
- robots.txt
- sitemap.xml

Also place the official logo image at:
- logo.png

Keep the future linked pages in the same root folder:
- login.html
- sign up.html
- about.html
- contact.html
- terms.html
- faq.html

The canonical domain used in metadata is:
https://nexustutorials.online/

After deployment:
1. Confirm https://nexustutorials.online/ loads over HTTPS.
2. Confirm https://nexustutorials.online/logo.png opens publicly.
3. Confirm https://nexustutorials.online/robots.txt and /sitemap.xml load.
4. Add the domain property in Google Search Console and verify ownership.
5. Submit https://nexustutorials.online/sitemap.xml.
6. Inspect the homepage URL and request indexing.

SECURITY NOTE:
The HTML includes a Content-Security-Policy meta policy that limits scripts and resources to the same site, while retaining inline CSS for the approved design. Browser security response headers such as Strict-Transport-Security, X-Content-Type-Options, frame protections, and a full Permissions-Policy must be configured by the hosting/CDN platform; static HTML meta tags cannot replace those HTTP headers. If hosted on GitHub Pages, enable Enforce HTTPS in repository Pages settings. Do not put passwords, API secrets, private keys, or privileged credentials in static HTML or JavaScript.
