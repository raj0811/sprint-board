# Sprint Board

Sprint planning app built with Next.js, Tailwind CSS, and MongoDB.

## Features

- **Overview** (`/`): project, completed sprint and completed feature totals, with a card per project. A sprint counts as completed when it has tasks and all of them are Done.
- **Board** (`/?project=<id>`): sprint tabs, three columns (To do, In progress, Done), drag and drop, a table view when filtered, and a status pie chart for the selected sprint that also shows overdue tasks.
- **Task search**: the sidebar box (Ctrl/⌘+K) finds tasks by title or key across all your projects. Ctrl/⌘+B collapses the sidebar.
- **Statuses**: `To do`, `In progress`, `Done`, `Blocked`, `Hold`, `Review`, `QA`. The last four sit in the In progress column.
- **Assigning**: pick a team member on a task card, table row or task page.
- **Roles and history**: see below.

## Run locally

Create a `.env` file in the root. These are server-only values and `.env` is ignored by Git.

| Variable | Needed for |
|---|---|
| `DB` | MongoDB connection string (required) |
| `SESSION_SECRET` | signing login sessions: a random value of at least 32 characters (required) |
| `DB_NAME` | database name, if not the one in the connection string |
| `IMGBB_API_KEY` | image and logo uploads |
| `SITE_URL` | public address for search engines, e.g. with a custom domain (Vercel's production domain is used automatically) |

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm start`, `npm run lint`.

Open [http://localhost:3000](http://localhost:3000). The first visit redirects to `/login`. Create an account or sign in; passwords are stored as scrypt hashes in MongoDB.

## Who can do what

| Action | Allowed |
|---|---|
| Edit or delete a task | project owner, admin, task creator, sprint creator, assignee |
| Edit or delete a subtask | anyone who can edit its task, or the subtask creator |
| Assign a task | project owner, admin, task creator, sprint creator |
| Edit or delete a sprint | project owner, sprint creator |
| Invite or remove people, grant admin, delete the project | project owner |

Every project member can view everything, comment, and create sprints and tasks. The owner grants admin from the **Team** button. The server enforces these rules; the screens hide or disable what you can't do.

## Version history

Changes to sprints, tasks and subtasks are logged with the person, the old and new values, the time and a per-item version number. A task page shows its own history; the clock button on the sprint header shows the sprint's. Deleted tasks and subtasks keep their last content in the log (not their images, comments or canvases). Reordering and drawing inside a canvas are not logged, and there is no restore.

## MongoDB collections

- `users`: created by registration with `name`, normalized `email`, and `passwordHash`.
- `projects`: project creation stores `name`, `description`, `ownerId`, and timestamps. The board lists projects where `ownerId`, `userId`, `owner_id`, or `memberIds` matches the signed-in user's ObjectId or string id.
- `sprints`: created within a project with `projectId`, `name`, `description`, `status`, `startDate`, `deadline` (also written as `endDate` for older board data), and timestamps. The board lets users switch between sprints for the selected project; sprint title, description, and dates can be edited.
- `tasks`: created within the selected sprint with `projectId`, `sprintId`, `key`, `title`, `description`, `startDate`, `deadline`, `type`, `priority`, `status`, `assigneeId`, `assigneeName`, `createdBy`, and timestamps.
- `subtasks`: created from a task's page (`/tasks/<id>`) with `projectId`, `taskId`, `title`, `status` (same values as tasks), `createdBy`, and timestamps. Deleting a subtask deletes its comments.
- `invites`: pending team invites with `projectId`, normalized `email`, `invitedBy`, and `createdAt`. The project owner invites people from the **Team** button; an existing user is added to the project's `memberIds` straight away, otherwise the invite waits and is turned into membership when someone signs up (or signs in) with that email. Members can leave. Admins are listed in the project's `adminIds`.
- `canvases`: whiteboards attached to a task (`projectId`, `taskId`, `title`, Excalidraw `elements` and `files`, `viewBackgroundColor`, a `previewSvg` thumbnail, `updatedByName`, and timestamps). Created from the task page and edited full-screen at `/canvas/<id>` with autosave (also Ctrl+S). Scenes are capped at 8 MB. Deleting a task deletes its canvases.
- `features`: a project's key features checklist with `projectId`, `title`, `done`, `completedAt`, `order`, and timestamps. Add them in the **New project** form or in the **Key features** card on the board, where any team member can tick them off, rename, or delete them.
- `history`: the change log, with `projectId`, `kind` (`sprint`, `task`, `subtask`), `itemId`, `itemTitle`, `taskId`, `sprintId`, `action`, `changes` (`field`, `from`, `to`), `userId`, `userName`, and `at`. Deleting a project deletes its history.
- `comments`: posted on a task or one of its subtasks with `projectId`, `taskId`, `subtaskId` (null for task-level comments), `body`, `authorId`, `authorName`, and `createdAt`. Only the author can delete a comment. Deleting a task deletes its subtasks and comments.

Sprints, tasks, subtasks, key features, and sidebar projects can be rearranged by dragging (sprint tabs sideways; everything else by its ⋮⋮ handle — press and hold on touch screens). The sequence is stored in an `order` field on each sprint, task, subtask, and feature; dragging a task to another column also updates its `status` (a Blocked, Hold, Review or QA task keeps its status while it stays in In progress). Project order is personal, saved as `projectOrder` on the user, because shared projects appear in several sidebars.

The board data is read from MongoDB on the server. When no project belongs to the signed-in user, the app shows an empty workspace instead of sample data.
