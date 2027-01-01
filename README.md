# Startup Builder

Give founders and agents open tools to turn a business definition into a working startup.

[Roadmap](ROADMAP.md) · [Orchestrator brief](DEV.md) · [Source](src/index.ts)

## Quick Start

This checkout exports TypeScript types, factories and validation helpers. Start by describing one problem and checking the resulting idea. In a TypeScript file at the repository root, import the local source.

```typescript
import { createIdea, isIdea } from './src/index'

const idea = createIdea({
  $id: 'repair-reminders',
  concept: 'Maintenance reminders for repair shops',
  problem: 'Customers lose track of the next service date.',
  solution: 'Remind customers when their next service is due.'
})

isIdea(idea)                         // true
isIdea({ ...idea, problem: '' })     // false
```

The [idea schema](src/types/index.ts) checks the shape of the record. The [tests](src/types/new-types.test.ts) show how to validate other inputs. A valid record still needs a buyer and a way to deliver the promised result.

## Architecture

The goal is one open builder family that founders can use with their own business models and operating rules. The [current manifest](package.json) describes this checkout. The published package with the same name may have different exports.

| Planned package | Responsibility |
| --- | --- |
| `startups.studio` | Provide authentication, transport and service clients for builders and other applications. |
| `create-startups` | Let a founder create a business from the command line. |
| `startup-builder` | Turn a definition into a startup and coordinate the builders it needs. |
| `services-builder` | Describe what a service delivers and how the customer accepts it. |
| `sales-builder` | Present an offer with its seller, price and terms. |

The CLI and SDK retry example on the roadmap is the first integration target. The packages have yet to come together in this repository.

## Earlier design

The [original proposal](https://github.com/StartupsStudio/startup-builder/blob/bfdb41b170d2a3398f28179f207e9e2065c928b3/README.md) describes generated sites, apps, APIs, commands and documentation. Its endpoint names and examples such as `Startup.create` and `startup.build` describe intended behavior. Use the source above to check what this revision supports.

## License

[MIT](LICENSE)
