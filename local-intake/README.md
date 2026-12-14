# Local intake sandbox

This standalone development tool exercises synthetic estimate and inquiry contracts with a local SQLite store. It is not connected to the public site's contact form or production intake services.

Use Node 22.13 or later in this directory. Run `npm test` for the synthetic HTTP, RPC and storage checks, or `npm start` to open the loopback-only demo. Runtime records are kept in the ignored `runtime/` directory. Included estimation examples are synthetic fixtures, not real customer jobs or pricing evidence.

The demo's public authorization marker is only a local transport convention. It must not be reused as a production credential or deployed as an externally accessible service. Any production integration requires its own authentication, authorization and delivery configuration.
