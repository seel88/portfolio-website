# Portfolio

Personal portfolio site in English and Arabic, built with React, Vite and Tailwind CSS.

Live site: https://aseel-bawazir.pages.dev

## Run it

You need Node.js 22.12 or later.

```sh
npm install
npm run dev     # work on the site
npm run build   # make the final files in dist/
```

## Change it

| To change                   | Edit                                              |
| --------------------------- | ------------------------------------------------- |
| English or Arabic text      | `src/content/en.js` or `src/content/ar.js`        |
| Email, LinkedIn, GitHub     | `src/content/links.js`                            |
| Link picture                | Replace `public/share.jpg` (1200 x 630)           |
| Resume                      | Replace `public/Aseel_Bawazir_Resume.pdf`         |
| Colours and font            | `src/index.css`                                   |
| A section's layout          | The matching file in `src/components/`            |

## Branch workflow

`main` always holds the working version of the site. Make every change on its own branch.

1. Start from the latest `main`:

   ```sh
   git switch main
   git pull
   git switch -c feature/projects-section
   ```

2. Commit your work and push the branch:

   ```sh
   git push -u origin feature/projects-section
   ```

3. Open a pull request into `main`, review it, and merge it.
4. Delete the branch after the merge.

### Branch names

| Prefix     | Use it for                        |
| ---------- | --------------------------------- |
| `feature/` | New sections or features          |
| `fix/`     | Bug fixes                         |
| `chore/`   | Setup, dependencies and clean-up  |

## After a merge

Cloudflare Pages builds `main` and updates the live site. The code is also copied to the public repository [portfolio-website](https://github.com/seel88/portfolio-website), after `scripts/check-private.sh` has looked for phone numbers and keys.

## Privacy

Do not commit phone numbers, home addresses or `.env` files.

Git ignores resume PDFs, except `public/Aseel_Bawazir_Resume.pdf`, which visitors download. That copy must not contain a phone number.
