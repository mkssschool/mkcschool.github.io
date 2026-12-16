# Mahakavi Kumaranasan Central School — GitHub Pages Website

This is a multi-page static website made with HTML, CSS and JavaScript.

## Publish on GitHub Pages
1. Create a new GitHub repository, e.g. `mkcs-school-website`.
2. Upload **the contents of this folder** to the repository root: all `.html` files, the `assets` folder and this README.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then select **Save**.
6. After publishing, the site address will be `https://YOUR-USERNAME.github.io/mkcs-school-website/`.

For a user/organisation site repository named `YOUR-USERNAME.github.io`, the address is `https://YOUR-USERNAME.github.io/`.

## Included pages
Home, About Us, Leadership, Academics, Admissions, Student Life, Achievements, News & Events, Gallery, Mandatory Public Disclosure and Contact Us.

## Before launch
- Replace placeholder phone number, email and office hours with school-approved details.
- The Gallery now includes the school photographs supplied for this update. Review photo permissions before publication.
- The homepage and inner-page banners use the supplied main campus photograph.
- Add approved disclosure PDFs inside `assets/documents/` using the folder guide and filenames shown on `disclosure.html`.
- Verify the exact school map pin.
- Upload only current, verified CBSE/public-disclosure documents, if applicable.
- Confirm school affiliation, curriculum and all official information before publication.
- Ensure required permissions are in place before publishing student photographs.

The home-page banner uses an online Unsplash image and the contact page embeds Google Maps. Both require internet access. Replace these with school-owned media and the verified school map pin when available.


## Adding mandatory disclosure PDFs
The `assets/documents/` folder is organised into subfolders for school information, affiliation and recognition, safety certificates, academics and fees, management and staff, and reports and finance. Each folder contains a `README.txt`. Upload approved PDFs to the matching folder, then edit `disclosure.html` to change the relevant “PDF not uploaded yet” text into a link. Example: `<a href="assets/documents/safety-certificates/fire-safety-certificate.pdf" target="_blank" rel="noopener">View / Download PDF</a>`. Use the exact filename and path.
