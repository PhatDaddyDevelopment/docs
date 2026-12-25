# Working in this repo

Several projects work in this repo, so every pull request says which project owns it.

## PR tagging

- **Title:** `[project-name] summary`
- **Body:** the first line after any required attribution lines is `Owner project: project-name`
- `project-name` is the name of the project opening the PR, for example `pdd_docs`.
- Branch names stay as they are.

## Docs standards

These apply to every script's docs, whichever project writes them. The pages are customer-facing.

### Design and style

- New docs stay within the current design and style of the live pages as a whole. No single script is the template.
- Before writing a page, read a current page of the same type and match its layout, components and tone.
- What the live pages use today: `title` and `description` front matter, a version line under the heading on overview pages, `CardGroup` feature cards, dependency tables, `Step N` install headings, and `Check`, `Note`, `Info`, `Warning` and `Accordion` components.
- Put a new script in its own folder and add it to `docs.json` under the `Scripts` group. PDD Bridge stays first. Never add a `mint.json`.
- List every new page in the `docs.json` navigation, in reading order. Unlisted pages get no Previous/Next.
- Never add custom Previous/Next links. Mintlify already adds them across all scripts.
- In tables, names and code values must never break mid-word. Wrap them in `<span style={{ whiteSpace: 'nowrap' }}>`.

### Every script's section includes

- Current version and the required `pdd_bridge` version, if it uses the bridge
- Install steps with no manual config edits
- A config key table
- Commands and exports
- A link to its update log

### Content rules

- The brand is "PhatDaddy Development", with no "LLC" (legal and tax pages excepted).
- American spelling. No personal names in page text.
- Never show database IDs, table or column names, internal paths, real IP addresses, webhooks, tokens or license keys. Use placeholders.
- Screenshots and diagrams must be colorblind-safe: contrast first, never color as the only signal, everything labeled.

### Changes

- Docs change only when the script's version changes or the owner asks. Version numbers match the shipped build (0.x until the 1.0.0 Tebex upload).
- Work on a branch and open a pull request. Nothing merges until the owner says "approved".
- Commit as `PhatDaddy Development <noreply@phatdaddydevelopment.com>`. Never commit secrets.
