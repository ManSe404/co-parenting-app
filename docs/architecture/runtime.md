---
flows:
  - name: "A change that needs consent"
    steps:
      - text: "A parent proposes a calendar change; the site calls a database function through rpc"
        components: ["parent", "site", "database"]
        status: ok
      - text: "The function checks the caller and writes a request; a trigger queues a notification"
        components: ["database"]
        status: ok
      - text: "The other parent accepts; the function checks again and only then writes the calendar"
        components: ["parent", "site", "database"]
        status: ok
  - name: "A notification e-mail"
    steps:
      - text: "The schedule reads the address and the key from Vault and POSTs to the sender"
        components: ["database", "sender"]
        status: ok
      - text: "The sender reads what is due, sends one e-mail per recipient and marks the rows"
        components: ["sender", "database", "resend"]
        status: ok
  - name: "A document"
    steps:
      - text: "The browser redraws a photo and uploads the file to the private bucket"
        components: ["site", "storage"]
        status: ok
      - text: "The site registers the file with a database function that checks its size and type"
        components: ["site", "database"]
        status: ok
---
# Runtime flows

The flows that matter, with their steps in the header above for the notebook. They are described in full, with the
sign-in and the live update, in [overview.md](overview.md#runtime-flows), and drawn in
[proposal-flow](../diagrams/proposal-flow.md) and [notification-flow](../diagrams/notification-flow.md).
