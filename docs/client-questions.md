# Questions sent to the client (Farhan Qureshi)

Sent by Sajid Kelkar, Team 2. Answers go in docs/decision-log.md by question number.

## A. BRD gaps
1. Can a job longer than one slot (e.g. 3 h) take two back-to-back slots with the same technician? (BRD open point 3)
2. Must the whole slot fit inside the technician's hours (is 5-7 hidden for someone working 9-6)?
3. How many days ahead can a customer book?
4. Latest time before a slot that a same-day booking is allowed?
5. PIN codes for the eight areas?
6. May the test server show the OTP on screen (no SMS provider)?
7. When several technicians qualify, assign the one with the fewest jobs that day? (open point 1)
8. Which exceptions may the Manager make? Assumed: nobody overrides the certificate rule.
9. Does Release 1.0 include yearly plans (AMC)?
10. If yes: coverage, cost, free visits included, visit fee waived?
11. What counts as an emergency, and what response time applies?
12. May an emergency override booked slots or use a busy technician? Extra fee?
13. Status order: Booked, Assigned, On the way, Started, Estimate sent, Approved, Completed; exits Cancelled and No-show?
14. Can a customer approve only some estimate items? Does an open estimate expire?
15. Should the bill show GST?
16. Evening-before reminder as must-have? May we collect customer email for it?

## B. Data formats
17. Is "1.5 hr" 90 minutes? Time to use where blank?
18. "Rs 299" and "299/-" mean 299. Fee to use for "on visit"?
19. One service appears twice with two prices. Which to keep? (open point 4)
20. "A/C" = AC, "Electric" = Electrical, "Washing machine etc" = Appliances? Four trades?
21. Blank off day = no weekly off? "9-6" = 9:00-18:00?
22. Are all dates day-first (02-10-2026 = 2 October)?
23. JOBS sheet for testing only? Keep unclear slots, "yes on call" approvals and bills without approval as flagged history?
24. "Completed" = "Done". How to handle "Reopened" and "Pending part"?
25. Acceptance point 5 says 16 services; merging the duplicate gives 15. Row report: 16 read, 15 created?
26. Problem rows: load with flag or reject? Downloadable CSV report OK?
27. Job card "Time in / out" = arrival/departure? Day sheet "Desk" meaning, and why 14 rows for 26 technicians?

## C. Client rules
28. Which technicians with skills but a blank certificate are certified? Treat blank as not certified until told? (open point 2)
29. Do certificates expire? Check an expiry date?
30. Are plumbing and appliance jobs free of any certificate rule?
31. Is 30-minute travel a hard stop? Same for every pair of areas? 10 min within an area?
32. Free revisit by "same service at same address" (Rule 5), not "same problem" (R17)?
33. If original technician is off/busy, may another certified technician take the revisit? Are parts on a free revisit charged?
34. Late cancel/move inside 2 h and no-show: visit fee recorded as due, collected later? Rebooking after no-show free?
35. Rule 4 vs R16: fee Rs 299, first hour Rs 500: bill Rs 500 or Rs 799?
