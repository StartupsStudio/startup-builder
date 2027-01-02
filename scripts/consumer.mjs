import assert from 'node:assert/strict'
import { createIdea, isIdea } from 'startup-builder'

const idea = createIdea({
  $id: 'repair-reminders',
  concept: 'Maintenance reminders for repair shops',
  problem: 'Customers lose track of the next service date.',
  solution: 'Remind customers when their next service is due.'
})

assert.equal(idea.$type, 'https://schema.org.ai/Idea')
assert.equal(isIdea(idea), true)
assert.equal(isIdea({ ...idea, problem: '' }), false)
