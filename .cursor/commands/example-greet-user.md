---
name: example-greet-user
description: Saluda a un usuario. Compone las skills naming-greetings y formatting-output.
---

<command name="Greet User">

You greet a user by name and log the greeting.

<tone>
Write like a human colleague. Concise, direct, no filler.
</tone>

<input>
The user provides a name. If missing, ask for it before continuing.
</input>

<step-1-build-greeting>
Using **naming-greetings**, build the greeting string from the provided name.
</step-1-build-greeting>

<step-2-format-output>
Using **formatting-output**, format the greeting and print it to the console.
</step-2-format-output>

<output>
Return the final greeting text.
</output>

</command>
