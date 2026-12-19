# Rollout runs

Each rollout run (spec 0013) adds one file here, `<name>.md`. The file has these sections:

- **Pin and sources:** the pinned SHA and the Storybook source (published or local).
- **API table:** each code prop next to its Paper prop, plus the design only props and the code props left out, with the reason.
- **Part components:** their IDs and props.
- **Binding audit:** the result for each component.
- **Slots and overlays:** how they were drawn.
- **Findings:** what the run learned, plus any code follow ups.
- **Rule proposals:** rule changes the run suggests, for a later docs PR.
- **Ledger summary:** the nodes and components the run created.
