# Portfolio — GitHub Pages

The portfolio is a static HTML, CSS, and JavaScript site. The workflow at `.github/workflows/deploy-pages.yml` stages only the files used by the public site and deploys them to GitHub Pages on pushes to `master`.

For the first deployment, open the repository's **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The expected site address is:

<https://zouhairsa.github.io/sabyoud_zohair/>

The workflow keeps the CV at a repository-relative URL, so its download works under the `/sabyoud_zohair/` path. It serves Unicons locally and excludes unused PDFs and personal image/video files from the Pages artifact.
