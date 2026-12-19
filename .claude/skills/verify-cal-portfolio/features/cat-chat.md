# Cat Chat

A chat window where the visitor types a message and an ornery virtual cat answers with a random phrase about two seconds later.

## Sub-features

- `chat-empty` shows `Say something to the cat...` and disables Send while the box is empty.
- `chat-send` appends the visitor's message with author and time and clears the box.
- `chat-reply` appends a cat phrase after about 2 s.
- `chat-code-link` links the source on GitHub.

## How to get to it (user POV)

- Click the `Cat Chat` card on `/`.
- Open `/catchat`.

## Driving it with ego-browser

Preconditions: doctor passes. Fully client-side.

- **Enter.** Run `scripts/drive.sh cat-chat [baseUrl]`. Heading `Cat Chat`; `[data-testid="send-button"]` disabled; `View the code for Cat Chat on GitHub` links into `CalCorbin/cal-portfolio`.
- **Send.** Fills `[data-testid="chat-input"]` with `hello cat` and presses Enter. `[data-testid="You-0"]` contains `hello cat`; the input is empty. Proof: `after-send.png`.
- **Reply.** `[data-testid="Cat-1"]` appears within 8 s. Its text is in `notes.reply`.

## Gotchas

- The reply is random. Assert that it exists, not what it says.
- Message testids include the index, so a second message is `You-2`, not `You-1`.
