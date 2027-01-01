# FixRight (QuickMend) project context

User: Sajid Kelkar. 2-month web dev internship at LogicVeda Technologies. Phase 1 (month 1) = release v1.0.0.
Client: QuickMend Home Services Pvt. Ltd., Hyderabad (26 technicians, 8 areas). Contact: Farhan Qureshi (Operations Manager).
Goal: customer books a slot that is really free, the right (certified) technician comes, nobody pays what they did not approve.
Repo: https://github.com/SajidKelkar/fixright-quickmend (local: c:\dev\fixright). Never commit to main; branch per task, PR, one review.

## Stack (fixed by LogicVeda)
React 18 + TS, Node 22 + TS (Express or NestJS), PostgreSQL + Prisma, Redis, BullMQ, Socket.io, Docker, GitHub Actions, Render.

## Hard rules
- Electrical and AC jobs only to certified technicians, enforced on the server (also via direct API calls).
- Slots: 9-11, 11-1, 1-3, 3-5, 5-7. Travel 30 min between areas, 10 min within an area.
- Work above the visit fee starts only after customer approval in the system. Bill = visit fee + approved items, computed on the server.
- Multi-tenant: another company's record returns "not found".
- Free revisit: within 30 days of completion, same service, same address, linked to first job, same technician first.
- Cancel/move free until 2 h before slot. No-show: wait 15 min, photo of door.
- Personal data (names, phones, addresses) never in logs, outputs, screenshots or git. Client xlsx never committed. Test data uses invented people.
- Every client number/date/decision goes in docs/decision-log.md.

## Fixed API addresses
POST /api/v1/auth/login; GET /api/v1/slots?serviceId=&pincode=&date=; POST /api/v1/bookings; GET /api/v1/bookings/{id};
POST /api/v1/bookings/{id}/status; POST /api/v1/bookings/{id}/estimates; POST /api/v1/estimates/{id}/decision;
GET /api/v1/technicians/{id}/day?date=; POST /api/v1/imports/services; GET /api/v1/health

## Data quirks (QUICKMEND_services_technicians_jobs.xlsx: 16 services, 26 technicians, 954 jobs)
Mixed formats for time/fee/trade/skills/off day/hours/slot/status; one service has two prices; some certificates blank; some jobs billed without approval.
Open points: 1 tie-break when several techs free (LT, day 7); 2 blank certificates (FQ, before load); 3 3-hour job across slots (SK, day 7); 4 two prices for one service (LT, before load).

## Timeline
Day 3 questions; Day 7 design doc (client written approval before build passes first slice); Day 10 first slice; Day 9-11 one change request (reply in 2 working days: impact, effort, risk); Day 14 data load + row report; Day 20 booking to approval working; Day 24 UAT; Day 27-30 walkthrough; last day release. Status note every Friday 6 pm.
Deliverables: tagged source, live URL with test login per role, row report, design doc, release note, one-page staff guide, test + security scan results, demo video (max 8 min).

## Progress
- Done: first list of client questions sent (in an earlier session).
- Task in progress: repo + Docker + Postgres/Redis/Node 22 dev environment. Repo exists with API skeleton, compose file, CI, decision log (1 commit on main).


- Update: the 35 client questions (sections A BRD gaps, B data formats, C client rules) were sent; full list in docs/client-questions.md. Awaiting answers; record each in docs/decision-log.md by question number.
- Dev environment verified: Node v22.24.0 (installed directly; nvm-windows fails because the username has a space), Docker Desktop 29.10.2 with WSL 2, Postgres and Redis containers healthy, GET /api/v1/health returns {"status":"ok"}, npm test passes. Remaining for this task: commit on a branch and open a PR.

## How to work with Sajid
- Kiro does the hands-on work (code, commands, docs, git) and explains each step in plain language: what it did, why, and how to check it.
- Sajid sends task details from the LogicVeda Team Workspace and handles things only he can do: browser logins, sending messages to the client, accepting invites, meetings.
- At the final presentation Sajid must explain his part and make a small change live, so explanations must teach him enough to do that.
