# Updating the company data (Impressum)

The company data shown on the site lives in `src/config/company.json`. It feeds:

- the **Impressum** on `/legal` (§ 5 DDG, § 18 Abs. 2 MStV) and the "Stand" date there;
- the **Organization JSON-LD** on every page (`legalName` once a legal form is set);
- the maker name of the products on the home page (name + legal form).

You do not need to edit code to change it. A form in GitHub Actions writes the
file, rebuilds the site and publishes it.

## How to update it (5 steps)

1. Open the repository on GitHub and go to the **Actions** tab.
2. In the list on the left, choose **Update company data**.
3. Click **Run workflow** (on the right). Leave the branch on `main`.
4. Fill in the fields you want to set. Leave the others empty: an empty field keeps
   its current value. Keep **Dry run** ticked and click **Run workflow**.
   Open the run when it finishes: the "Write company.json from the form" step shows
   every change or explains what is wrong; the job summary shows a before/after
   table and how many fields are still missing on `/legal`.
5. If the dry run is green and the changes are right, run the workflow again with the
   **same values** and **Dry run unticked**. This commits the new
   `src/config/company.json` to `main` (author `github-actions[bot]`, message
   "Update company data (Impressum)") and deploys the site. Check `/legal` a few
   minutes later.

If a value is rejected, nothing is written. Fix the field and run again.

## What each field means

| Field | Shown on /legal as | Required for the Impressum |
|---|---|---|
| `companyName` | Name of the provider ("Anbieter"), as in the commercial register, without the legal form | Yes (cannot be cleared) |
| `legalForm` | Legal form after the name, e.g. `GmbH`, `UG (haftungsbeschränkt)` | Yes (§ 5 Abs. 1 Nr. 1 DDG) |
| `street` | Street and house number of the registered address (no P.O. box) | Yes (§ 5 Abs. 1 Nr. 1 DDG) |
| `postcode` | Postcode; must be 5 digits when the country is Deutschland | Yes |
| `city` | City | Yes |
| `country` | Country line of the address; default `Deutschland` | Yes (cannot be cleared) |
| `managingDirector` | "Vertreten durch – Geschäftsführung": full name(s) of the managing director(s) | Yes, for a GmbH/UG (§ 5 Abs. 1 Nr. 1 DDG) |
| `email` | Contact email; must be a mailbox that is read | Yes (§ 5 Abs. 1 Nr. 2 DDG) |
| `phone` | Contact phone; shown only when filled in | Recommended (a second fast contact channel) |
| `registerCourt` | "Registergericht", e.g. `Amtsgericht Charlottenburg` | Yes, once registered (§ 5 Abs. 1 Nr. 4 DDG) |
| `registerNumber` | "Registernummer", e.g. `HRB 123456 B` | Yes, once registered (§ 5 Abs. 1 Nr. 4 DDG) |
| `vatId` | "Umsatzsteuer-Identifikationsnummer (§ 27a UStG)"; `DE` + 9 digits, spaces are removed | Yes, if one has been issued (§ 5 Abs. 1 Nr. 6 DDG) |
| `responsibleName` | "Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV)": name of the responsible person | Yes, for editorial content (§ 18 Abs. 2 MStV) |
| `responsibleAddress` | Address of that person (one line, e.g. `Street 1, 10115 Berlin`) | Yes, together with the name |

`lastReviewed` (the "Stand" date) is not in the form: it is set to the run's date
whenever at least one field changes.

While a required field is empty, `/legal` shows a visible "noch nicht angegeben"
marker in its place and a notice that the company is being founded. Nothing is
ever filled in with sample data.

This table explains the page; it is not legal advice. The Impressum stays marked
as a draft until counsel has reviewed it.

## Input rules

- Leading and trailing spaces are removed.
- Not allowed: line breaks, tabs and invisible characters, `<` and `>`, values longer
  than 200 characters.
- Format checks: postcode (5 digits in Germany), VAT ID (`DE` + 9 digits), email
  (`name@domain.tld`).
- All problems are listed at once; on any problem nothing is written.

## Clearing a field

Type a single `-` (minus) in the field. The field becomes empty and `/legal` shows
"noch nicht angegeben" again. `companyName` and `country` cannot be cleared.

## Rolling back

Every published change is one commit on `main` by `github-actions[bot]` with the
message "Update company data (Impressum)". To undo it:

- **Easiest:** run the form again with the previous values (the commit and the
  earlier run's summary show what they were). Use `-` for fields that were empty.
- **With git:** `git revert <commit>` and push the revert to `main` (or merge it
  through a pull request). A push to `main` redeploys the site.

## Notes

- Only people with write access to the repository can run the workflow.
- The run uses the repository's existing deploy settings; no new secret is needed.
- If `main` is protected against direct pushes, the commit step fails; allow
  `github-actions[bot]` to push to `main`, or edit `src/config/company.json`
  in a pull request instead.
- The JSON file can also be edited by hand in a normal commit; the same page logic
  applies, but the form's checks do not run.
