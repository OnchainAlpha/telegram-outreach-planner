# Telegram outreach planner by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/telegram-outreach-planner/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Ten people attended a workshop. Five asked for invitations to the next one, two requested reminders and three need no further contact. **How many days will your team need to review the messages?**

[Explore Wirebrain campaign playbooks ↗](https://wirebrain.onchainbureau.com/campaigns.html) · [Read the planner](model.js) · [See the tests](model.test.cjs)

![Seven reviews spread over three days. Raj opted out, Liv never opted in and Sam already replied.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20telegram-outreach-planner) to request access. Mention `telegram-outreach-planner` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/telegram-outreach-planner/archive/refs/heads/main.zip), unzip it and open `index.html`. The examples work offline without an install, login or API key.

The default plan allows three reviews per day. Kit received an invitation four days ago and Ana received one two days ago. With a three-day wait, Kit qualifies today and Ana tomorrow. The five first invitations take the earliest available slots.

| Review day | Invitations | Reminders |
| --- | --- | --- |
| 1 · Today | Bea, Amir, Tao | — |
| 2 | Mia, Noor | Kit |
| 3 | — | Ana |

Set **Reminder after** to seven days. Kit now qualifies on day four and Ana on day six. Turn reminders off and the team can review all five remaining invitations in two days.

## Adapt the planner

```js
const { sampleAttendees, planReviews } = require("./model.js");
const plan = planReviews(sampleAttendees(), { capacity: 5, gap: 7 });
console.log(plan.batches.map(batch => batch.day)); // [1, 4, 6]
```

Each fictional attendee has a unique name. The planner excludes opt-outs, missing consent, replies and prior reminders. A reminder requires its own permission. It fills review slots in order of eligibility and preserves input order for ties. Days without work stay off the calendar.

Run `node --test model.test.cjs` with Node.js 22 from this folder. The planner never connects to Telegram or queues messages. Before real outreach, verify the intended person, current permission and exact text.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos)

Explore [Wirebrain](https://wirebrain.onchainbureau.com/) for team campaign planning and review, or visit [Onchain Bureau](https://onchainbureau.com/).
