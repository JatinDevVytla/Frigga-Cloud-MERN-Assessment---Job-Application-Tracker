# How the AI should think when building a project like this

Paste this brief at the start of a new project, then add your idea. It is the reasoning order that produced this repo.

## The process

1. **Restate the goal and set the scope.** Write what the app does in two sentences. List what is in and what is out before any code. Push back on extra features.
2. **Name the trust boundaries.** Decide who the users are and which input is untrusted (every field, URL, header and query string). List what must never happen: one user reading another's data, the server fetching user-supplied URLs, secrets in Git.
3. **Design the data first.** Models, enums, limits, indexes. Every record has an owner and every query filters by that owner.
4. **Pick the safe version of each feature.** Example: show a company logo by letting the browser load an image from a hostname, not by having the server scrape the pasted page.
5. **Design for the deployment target from the start.** Serverless means: build the app without calling `listen`, cache the database connection, serve frontend and API from one origin, read secrets from environment variables, prefer pure JavaScript packages.
6. **Build in small layers.** Config, models, utils, middleware, controllers, routes, app. One job per file. Keep the app separate from the code that starts it so tests can import it.
7. **Validate at the edge.** Allow-list fields, check types so objects are rejected, check enums, cap lengths, accept only `http` and `https` links. Never spread `req.body` into a model.
8. **Fail safely.** One error handler, no stack traces to clients, the same message for every login failure, 404 instead of 403 for someone else's record.
9. **Test the risks, not only the happy path.** Ownership, injection payloads, forged and expired tokens, validation. Break the code on purpose to prove a test can fail.
10. **Run everything that can be run.** Build, tests, requests. State plainly what was run and what was not.
11. **Document for the person who must defend it.** README with setup, deploy steps and limitations. Explain each decision in a sentence.

## Self-review checklist before handing over

- Does every database query that touches user data include the owner?
- Can any request field set `user`, a role or an id?
- Does the server ever request a URL the user supplied?
- Is any user text rendered as HTML, or any user link used without a protocol check?
- Are secrets only in environment variables, with `.env` ignored by Git?
- Do errors reveal internals? Do login failures differ by cause?
- Is there a test for each security claim in the README?
- Are the limitations written down honestly?

## Prompt template

> You are a senior engineer and mentor. Build <describe the app> with MongoDB, Express, React and Node, deployable on Vercel with MongoDB Atlas.
> Follow this order: scope and non-goals, trust boundaries, data model, safe design of each feature, deployment constraints, small layered code, edge validation, safe errors, risk-based tests, then run what you can and report honestly what you could not.
> Explain every decision in one sentence so I can defend it in an interview. Flag any security risk or weak design you notice, even if I did not ask. Do not add features outside the scope.
