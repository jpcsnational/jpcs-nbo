# Local setup

You need [Node.js 24](https://nodejs.org) (check with `node --version`), [Git](https://git-scm.com), and access to the repository on GitHub.

## First time

```bash
git clone https://github.com/jpcsnational/jpcs-nbo.git
cd jpcs-nbo
npm run setup
npm run dev
```

Open http://localhost:3000. The page updates when you save a file. Press `Ctrl + C` to stop.

`npm run setup` installs the packages, the two browsers used by the tests, and the git hooks. It is safe to run again.

## When something goes wrong

| Problem                                      | Fix                                                                     |
| -------------------------------------------- | ----------------------------------------------------------------------- |
| Odd install errors                           | Install Node 24, then run `npm run setup` again                         |
| Port 3000 is in use                          | Use the address it prints, or close the other terminal running the site |
| A browser test says an executable is missing | Run `npx playwright install chromium webkit`                            |
| A browser test says port 4329 is used        | A test server is still running. Close its terminal                      |
| A commit is refused on `testing` or `main`   | Make a branch: `git switch -c feat/<name>`                              |
| A commit is refused for formatting           | Run `npm run format:fix`, then stage the files again                    |
