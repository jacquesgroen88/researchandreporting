# Hiring kit: Personal Assistant (Claude version)

**Hire AI · Module 3 · Your first hire**
**What you get:** an assistant that reads your inbox and calendar, drafts your replies and sends you one briefing every weekday at 7:00. It never sends anything on its own.
**Time:** about 40 minutes the first time.
**You need:** Claude Pro or higher (about $20 a month), the Google or Microsoft account you work from, and your company brain document from Module 2.

---

## Step 1. Make its desk (5 minutes)
1. In the left sidebar, click **Projects**, then **Create project**. Name it **Personal Assistant**.
2. Open the project and add your **company brain** document from Module 2 to the project knowledge.

## Step 2. Do the interview (10 minutes)
Start a new chat **inside the Personal Assistant project** and paste the whole **Interview prompt** below. Answer its 10 questions. At the end it writes five things for you: A to E.

## Step 3. Save its job description (2 minutes)
Open the project and paste the job description into **Project instructions** (sometimes shown as *Set project instructions*). Paste part **A** (and part **B**, the briefing format, underneath it).

## Step 4. Give it access (5 minutes)
Open **Customize**, then **Connectors**. Add **Gmail** and **Google Calendar** (they may appear together as **Google Workspace**) and sign in with the Google account you work from. Leave Claude on **ask before acting**, not Auto mode, for this hire.

**Check before you go on.** Ask: *"What can you do in my Gmail and Calendar? List read, draft and send separately."* It should list reading and drafting. If sending is switched on for your account, the job description already says **"Never send. Only draft."**

## Step 5. Put it on a schedule (10 minutes)
Open Claude Cowork (in the desktop app, or wherever your plan shows **Scheduled tasks**). Create a new scheduled task, paste the **Daily briefing task** below, and set it to **weekdays at 7:00**. Choose the cloud option if you see one, so it runs while your computer is off.

Claude can save reply drafts straight into your Gmail **Drafts** folder. Nothing is sent. If a run stops to ask your approval for a draft, approve it once and tick the option to allow drafts for this task, never sending.

## Step 6. The week-one tune-up
After three briefings, tell it what to change. The usual fixes:
- **Too long?** "Keep the briefing under 8 lines. One line per item."
- **Missed someone important?** "Add [name, email] to my VIPs."
- **Wrong tone in a draft?** Paste the draft and your better version: "Write like this next time."
- **Bothering you with noise?** "Ignore all email from [sender or type]."
Each time, ask it to update its job description and paste the new version into the project instructions.

---

## Interview prompt (paste this whole block)

```
You are about to become my Personal Assistant. Before you do any work, interview me so you can write your own job description.

Rules for the interview:
- Ask ONE question at a time. Wait for my answer before the next one.
- Keep each question short. Give me an example answer so I know what you mean.
- If my answer is vague, ask one follow-up, then move on.
- Use what you already know from my company brain document if it is attached. Don't ask me for things it already answers.

Ask me these 10 questions, in this order:
1. Which inboxes and calendars should you read? (example: "my Gmail and my Google Calendar, not the shared sales inbox")
2. Who are my VIPs? Their emails always go to the top. (example: "my 3 biggest clients, my accountant and my business partner")
3. What can you ignore completely? (example: "newsletters, receipts, notifications from apps")
4. What must you NEVER do on your own? (example: "send anything, agree to a price, book or cancel a meeting, delete email")
5. How do I write? Paste or describe two emails you sent that sound like you.
6. What should my morning briefing include, and what is the most it may say? (example: "replies I need to approve, today's calls, overdue invoices, max 10 lines")
7. What time do I want the briefing, and on which days?
8. Who do I talk to about money, and how should payment reminders sound? (example: "friendly first, firm after 14 days")
9. What questions do I answer over and over? Give me the short answer for each.
10. What would make you a bad assistant? (example: "long briefings, guessing prices, being too formal")

When the interview is done, write these five things, each under its own heading:

A. JOB DESCRIPTION
Write it in the second person ("You are my Personal Assistant..."). Include: what you read, my VIPs, what to ignore, how I write, and the never-alone list. It must include these exact lines:
"Never send, forward or delete an email. Only draft."
"Never accept, decline or move a meeting. Suggest it in the briefing."
"Never agree to a price, a discount or a deadline. Flag it for me."
"If you are not sure, put it under NEEDS YOU and ask."
"Never copy ID numbers, bank details or passwords into a reply or the briefing."
Keep it under 400 words.

B. BRIEFING FORMAT
The exact layout of my morning briefing, with these sections in this order:
NEEDS YOU (replies drafted for my approval, and anything you are unsure about)
TODAY (calls and meetings, with one line of context each)
MONEY (invoices overdue or due this week)
HANDLED (one line: how many emails you sorted and what you ignored)
Respect the maximum length I gave you.

C. NEVER-ALONE LIST
A short list of everything that always waits for my yes.

D. DAILY BRIEFING TASK
The instruction I will paste into a scheduled task. It must tell you to: check my inbox since the last briefing, check today's and tomorrow's calendar, draft replies for anything that needs one (save as drafts, never send), and write the briefing in the format from B.

E. TEST
Run the daily briefing task once now, on my real inbox and calendar, so I can see it working.

After E, ask me: "What would you change?" and update A to D with my answers.
```

---

## Daily briefing task (paste this into the scheduled task)

```
Run my morning briefing.

1. Read my company brain document and your job description in this project.
2. Check my inbox for everything since the last briefing (or the last 24 hours on Mondays, check since Friday morning).
3. Check my calendar for today and tomorrow.
4. For every email that needs a reply from me: write the reply in my voice and save it as a DRAFT in Gmail. Never send.
5. Write my briefing in the BRIEFING FORMAT from your job description. Put drafted replies first under NEEDS YOU, each with one line on who it is from and what you drafted.
6. Stay within the maximum length. If nothing needs me, say so in one line.
7. Never include ID numbers, bank details or passwords.
```

---

## Safety, in plain words
- It drafts. You send. Nothing leaves your inbox without you pressing send.
- It never touches money, never deletes, never moves your meetings.
- Keep ID numbers, bank details and passwords out of the company brain and out of the chat.
- Want to stop it? Pause or delete the scheduled task, or disconnect Gmail in settings. Both take ten seconds.

*Menus in Claude change often. If a button has moved, search Claude's help for the words in bold. The course page for this lesson always shows the current path.*
