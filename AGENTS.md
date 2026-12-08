# Agent notes — ERP teaching repo

## Learner language (required)

This learner prefers **Chinese**. For every new or updated lesson:

- Body, quizzes, `reference/` pages, and post-lesson practice must be fully usable in Chinese.
- Do **not** assign English PDFs/articles as homework or「建议精读」.
- Point practice to Chinese materials in this repo (`reference/`, glossary).
- English primary sources may stay in `RESOURCES.md` for the agent to verify facts; in lessons, at most a one-line「出处供查证、非必读」note—never the main study task.
- Keep standard English terms (MES, ERP, ISA-95, MRP…) as labels beside Chinese explanations.

## Remotes

| Name | URL |
|------|-----|
| `github` | `https://github.com/LlcGo/ERP-LEARN.git` |
| `gitte` | `https://gitee.com/k71625/erp-learn.git` |

（远程名是用户配置的 `gitte`，不是 `gitee`。）

## After every lesson (required)

Whenever a **lesson chapter** is finished — new or updated file under `lessons/000N-*.html`, plus any linked `reference/` / `assets/` / `learning-records/` / `RESOURCES.md` / `MISSION.md` changes for that chapter:

1. `git status` / `git diff` — confirm what belongs in this chapter commit.
2. Stage only teaching materials (never secrets).
3. Commit with a short message focused on the chapter (e.g. `Add lesson 0004: MRP inputs and GIGO`).
4. **Push to both remotes**: `github` and `gitte`, current branch (usually `master`).
5. **Retry**: if a push fails, retry that remote up to **3** attempts total (initial try + 2 retries, or 3 tries — stop after 3 failures). Then report which remote failed and the error.

Do this at the end of the same turn that completes the chapter — do not leave pushes for a later session unless the user says so.

## Push command pattern

```bash
git push -u github HEAD
git push -u gitte HEAD
```

Use the repo’s actual branch name if not `master`/`main`. On failure, wait briefly and retry the same remote; do not skip the other remote if one fails.
