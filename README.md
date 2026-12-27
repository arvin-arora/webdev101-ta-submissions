# WebDev 101 (Section D) — TA Project Submissions Hub

TA-managed repository for **Scaler WebDev 101 — Section D**, coordinating student project submissions, Git/Pull Request workflows, and code reviews for class projects.

> **Maintained by:** Mahak Agarwal (Teaching Assistant, Section D)
> **Source Curriculum:** [`harshscaler/webdev101-group-c/class-projects`](https://github.com/harshscaler/webdev101-group-c/tree/main/class-projects)

---

## Projects

| Project | Folder Name | Starter Code & Spec | Overview |
| --- | --- | --- | --- |
| **Type Master** *(Monkeytype Clone)* | `type-master` | [`starter/type-master/`](starter/type-master/) · [Requirements](starter/type-master/REQUIREMENTS.md) | Fix DOM/typing edge cases, generate dynamic words, add countdown timer, WPM & accuracy stats, and reset functionality. |
| **Task Management App** *(Enhancements)* | `task-management` | [`starter/task-management/`](starter/task-management/) · [Requirements](starter/task-management/REQUIREMENTS.md) | 10 feature enhancements: validation, edit/delete tickets, search, priority filter, completion tracking, rename/delete projects, and `localStorage` persistence. |

---

## Repository Structure

```text
webdev101-ta-submissions/
├── .github/
│   ├── pull_request_template.md     # Checklist filled out on every student PR
│   └── workflows/
│       └── validate-pr.yml          # Automated PR check (enforces folder rules)
├── starter/                         # READ-ONLY starter code & requirements
│   ├── type-master/
│   └── task-management/
├── submissions/                     # Student submissions (one folder per student)
│   └── <rollno-firstname-lastname>/
│       ├── type-master/
│       └── task-management/
├── CONTRIBUTING.md                  # PR rules, naming conventions & review rubric
└── README.md
```

> **Important:** Never edit files inside `starter/` or another student's folder. An automated GitHub Actions check runs on every PR to verify your submission path.

---

## How to Submit (Step-by-Step for Students)

### 1. Fork & Clone
Click **Fork** (top right of this repo), then clone **your fork** locally:
```bash
git clone https://github.com/<your-github-username>/webdev101-ta-submissions.git
cd webdev101-ta-submissions
```

### 2. Create a New Branch
Use `<rollno>-<project>` as the branch name (e.g., `24bcs001-type-master`):
```bash
git checkout -b <rollno>-<project>
```

### 3. Copy the Starter Code into Your Submission Folder
Replace `<rollno-firstname-lastname>` with your actual details in lowercase with hyphens (e.g., `24bcs001-aarav-sharma`).

**For Type Master:**
```bash
mkdir -p submissions/<rollno-firstname-lastname>/type-master
cp starter/type-master/* submissions/<rollno-firstname-lastname>/type-master/
```

**For Task Management App:**
```bash
mkdir -p submissions/<rollno-firstname-lastname>/task-management
cp starter/task-management/* submissions/<rollno-firstname-lastname>/task-management/
```

*(You can remove `REQUIREMENTS.md` from your submission folder or leave it — either is fine.)*

### 4. Build, Test, Commit & Push
Complete all required tasks inside your folder, test `index.html` in the browser with DevTools open (check for zero console errors), then push:
```bash
git add submissions/<rollno-firstname-lastname>/<project>
git commit -m "feat(<project>): add submission by <rollno-firstname-lastname>"
git push -u origin <rollno>-<project>
```

### 5. Open a Pull Request
1. Open your fork on GitHub and click **Compare & pull request**.
2. Base repository: `mahakagarwal7/webdev101-ta-submissions`, branch: `main`.
3. Title format:
   - `[<RollNo>] <Full Name> - Type Master`
   - `[<RollNo>] <Full Name> - Task Management`
4. Fill out the PR template checklist (and attach screenshots or a live demo link if available).
5. Wait for the automated **Validate PR Submission** check to pass and for TA review.

---

## What the TA Reviews
- Only your own folder under `submissions/<rollno-firstname-lastname>/<project>/` is modified.
- All required tasks in `REQUIREMENTS.md` work cleanly in the browser without console errors.
- Edge cases are handled (e.g., Backspace/empty input in Type Master; validation, Escape/cancel, combined filters, and `localStorage` persistence after refresh in Task Management).
- Code is readable and organized using HTML, CSS, and Vanilla JavaScript.

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the full review rubric and troubleshooting tips.
