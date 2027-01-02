# Startup Builder roadmap

[Vision and example](README.md) · [Orchestrator brief](DEV.md) · [Current exports](src/index.ts)

## Create one business, even when a reply goes missing

- [ ] Compare the [manifest](package.json), source exports and published package. Identify which installation each example targets and test the existing type helpers before changing exports.
- [ ] Give the CLI and builders one `startups.studio` client for authentication, transport and service calls. Keep the SDK usable independently of every builder.
- [ ] Pack the public packages and install them in a fresh project. Check published dependencies and reject unresolved workspace references.
- [ ] Create a fictional business in Test through the CLI. Drop the reply after creation. Retry through the SDK with the same account, definition and request key. Verify the same business ID and exactly one creation.
- [ ] Repeat with a changed definition under the same key. Reject the conflict and preserve the original business.

### Check the local package root

After installing dependencies, run `npm run test:packed-root`. It builds and packs the checkout, installs the tarball in a temporary project and runs the [repair reminder example](scripts/consumer.mjs) through `import ... from 'startup-builder'`. The consumer accepts the original idea and rejects an empty problem.

At 0.1.0, this local check passes for the root. The manifest also advertises `startup-builder/api` and `startup-builder/db`. Their source files are missing, and tsup 8.5.1 skips them even when the build succeeds. On January 2, 2027, `npm view startup-builder@latest version exports --json` returned 0.3.0 with only the root export. The published package’s behavior and the intended API and database entry points remain unverified.

## Reuse the tools independently

- [ ] Use `services-builder` and `sales-builder` with one definition. Show that the promise, acceptance check and quoted terms agree.
- [ ] Let a second founder supply a different operating model using the same packages. Verify isolation of business records and credentials.

Record the tested package versions, inputs and observed outcome with each completed check. Release approval is separate.
