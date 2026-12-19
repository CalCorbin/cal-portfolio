# Contact form

A sticky `🤝 work with me` button opens a modal with name, email and message fields. Send posts the form to Formspree, which emails Cal, and the modal shows a thank-you message.

## Sub-features

- `contact-open` opens the dialog.
- `contact-required` blocks Send while any field is empty.
- `contact-submit` posts the fields and shows `message sent — i'll be in touch soon.`
- `contact-error` shows `something went wrong — try emailing me directly.` when the post fails (not driven).
- `contact-close` closes the dialog with `×` or a click on the backdrop.

## How to get to it (user POV)

- Click `🤝 work with me` (aria-label `Open contact form`) on `/`.

## Driving it with ego-browser

Preconditions: doctor passes. Nothing else; the journey stubs the network.

- **Open.** Run `scripts/drive.sh contact [baseUrl]`. It clicks `button[aria-label='Open contact form']`; a `[role="dialog"][aria-modal="true"]` appears.
- **Required fields.** Clicks Send with empty fields. `#contact-name`, `#contact-email`, `#contact-message` all match `:invalid` and the form stays.
- **Submit (stubbed).** Fills the three fields, replaces `window.fetch` with a recorder that returns 200, clicks Send. The dialog shows `message sent`; `notes.stubbedRequests` holds exactly one `POST` to `formspree.io` with the typed fields. Proof: `after-submit.png`.
- **Close.** Clicks `button[aria-label='Close contact form']`; the dialog is gone.

## Gotchas

- Never submit unstubbed. A real submit emails Cal from production Formspree, on localhost and on calcorbin.com alike.
- The stub proves the UI and the request shape, not Formspree delivery. Delivery stays unverified by design.
- The stub must be installed after the page loads and before Send. A reload removes it.
