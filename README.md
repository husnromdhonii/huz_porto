# Huz portfolio

A Jekyll site for GitHub Pages. Project entries live in `_projects` and use the `project` layout. Add a thumbnail, optional cover, title, date, description, and Markdown body. Images in the body are centered automatically.

## CMS setup

The Decap CMS interface is at `/admin/`. Before using it, set `backend.repo` in `admin/config.yml` to the GitHub owner and repository, and configure a GitHub OAuth provider with `base_url` as described in https://decapcms.org/docs/github-backend/. The GitHub account must have push access. For a project-site base path, set `public_folder` to include that base path. Enable GitHub Pages with Jekyll on the repository's main branch. CMS commits trigger a Pages rebuild.
