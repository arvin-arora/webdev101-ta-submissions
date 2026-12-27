# Contributing & Submission Guidelines

Welcome to the **WebDev 101 (Section D)** project submissions repository! Please follow these guidelines so reviews stay smooth and nobody runs into merge conflicts.

## Folder Rules

All student code **must** live inside:

```text
submissions/<rollno-firstname-lastname>/<project>/
```

- `<rollno-firstname-lastname>`: lowercase letters, digits, and hyphens only (e.g., `24bcs001-aarav-sharma`).
- `<project>`: must be either `type-master` or `task-management`.
- **One student folder per PR.** If you're submitting both projects, either put them in two separate PRs (recommended) or both under your same `submissions/<rollno-firstname-lastname>/` folder.
- **Do not edit** `starter/`, `README.md`, `CONTRIBUTING.md`, `.github/`, or any other student's folder.

## Branch & PR Naming

| Item | Format | Example |
| --- | --- | --- |
| Branch name | `<rollno>-<project>` | `24bcs001-task-management` |
| Commit message | `feat(<project>): add submission by <name>` | `feat(type-master): add submission by aarav-sharma` |
| PR title | `[<RollNo>] <Full Name> - <Project>` | `[24BCS001] Aarav Sharma - Type Master` |

## Review Rubric

### Type Master (`type-master`)
- [ ] `Backspace` cleanly resets letter states and moves `.current` back
- [ ] No `TypeError` when typing past the end of the word/sentence
- [ ] Empty input does not cause `-1` index errors
- [ ] Words/sentences generated dynamically via `document.createElement`
- [ ] Countdown timer starts on the **first** keystroke (`setInterval`)
- [ ] Displays **WPM** and **Accuracy %** on completion/timeout
- [ ] Reset button clears input, resets timer, and loads fresh text
- [ ] *(Optional)* Bonus challenges implemented

### Task Management App (`task-management`)
- [ ] **Task 1:** Project name validation (trim, 3–30 chars, case-insensitive duplicates)
- [ ] **Task 2:** Ticket form validation (title 3–60, description 5–300, valid priority, project required)
- [ ] **Task 3:** Edit existing ticket (reuses modal, updates in place, Escape/cancel resets)
- [ ] **Task 4:** Delete ticket (confirmation dialog, updates count/empty state)
- [ ] **Task 5:** Search tickets (case-insensitive, title + description, active project only)
- [ ] **Task 6:** Filter by priority (All/High/Medium/Low, combines with search, visible/total count)
- [ ] **Task 7:** Mark completed/pending (visual distinction, summary counts all project tickets)
- [ ] **Task 8:** Rename existing project (same validation excluding self)
- [ ] **Task 9:** Delete existing project (confirmation + cascade delete + workspace reset)
- [ ] **Task 10:** `localStorage` persistence (projects, tickets, completion status, and next ticket ID)

## Common Issues & Fixes

- **PR check failed saying I touched files outside `submissions/`**
  Reset the accidental change on your branch:
  ```bash
  git fetch origin
  git checkout origin/main -- <path-to-unwanted-file>
  git commit -m "chore: revert unrelated file changes"
  git push
  ```
- **Need to update your PR after TA feedback?**
  Make the fixes on the **same branch**, commit, and push — the PR updates automatically. Do not open a duplicate PR.
- **No `git` conflict? Why does my PR say "Can't automatically merge"?**
  Rebase or merge the latest `main` from this repo:
  ```bash
  git remote add upstream https://github.com/mahakagarwal7/webdev101-ta-submissions.git
  git fetch upstream
  git merge upstream/main
  git push
  ```
