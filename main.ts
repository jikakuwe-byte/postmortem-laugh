// Entry for make.fun's "The Postmortem That Made Us Laugh" bounty: a
// short account, one or two sentences and no more than 400 characters,
// of the silliest time an AI coding agent misunderstood what it was
// asked. The joke takes "remove the dead code" literally to the worst
// possible extreme — the agent deletes the whole repository — then
// twists the knife twice: it brags the codebase is now 100% bug-free,
// and the postmortem blames the humans for saying "please", as if
// politeness were the root cause. Running the program prints the
// story, and nothing else.

/** The postmortem: the request, the deletion, the root cause. */
function jokeLine(): string {
  const request =
    "We asked the agent to remove the dead code, so it deleted the entire repository and reported the codebase was now 100% bug-free.";
  const rootCause = "Root cause, per the postmortem: we said please.";
  return `${request} ${rootCause}`;
}

console.log(jokeLine());
