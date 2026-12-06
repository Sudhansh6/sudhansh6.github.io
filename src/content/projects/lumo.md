---
title: Lumo
description: "A proactive AI assistant that becomes your phone's interface. One bar to search or ask, and a Home that shows only what needs you right now."
category: Open Source
importance: 1
img: /assets/img/lumo/lumo-card.webp
logo: /assets/img/lumo/lumo-mark.webp
demos: lumo
repo: "https://github.com/Sudhansh6/lumo-android"
---

## The idea

Phones still work the way they did before AI: a grid of separate apps and a home screen of icons. Getting one thing done often means opening three apps and remembering the rest yourself. AI can help with much of that, but today it mostly lives inside a chat app.

Lumo is an experiment in a new interface for the phone, built around AI. It replaces the home screen with a proactive assistant that knows your context, notices what matters, and puts the right thing in front of you at the right moment. The goal is to make powerful things simple, so more people can use them.

<div data-demo="day"></div>

## One bar for everything

There is one bar, for searching or asking. Behind it is an agent that searches your apps, messages, mail, calendar, notes and the web at once, and can act in them for you. As you type, it recognizes what you mean: airports, places, dates, times, people, apps and amounts. So "flights sfo to portland next friday" already knows the route and the day before you press enter.

## A Home that changes with your day

Home is not a grid of apps. It shows only what needs you now: the next meeting, a message waiting on you, a package arriving, a return to drop off, the apps you usually open at this time. As the day moves, cards come and go. Lumo reads the time, your calendar, notifications and other signals on the phone to decide what to show, and everything else waits quietly in the Notification Center.

You can add Focuses, one page for each part of life, like Work or an upcoming trip. Each Focus gathers what belongs to it from every app, so a trip page holds the boarding pass, the hotel, the plans and the messages about it.

## Notes that become context

Double-press the side key and talk, and Lumo saves a voice note. You can also have a live conversation with Lumo. Notes, chats, messages, mail, notifications and events on the phone all become context Lumo can search and reason over together. That shared context is what lets Lumo be proactive: the gift idea you mentioned on Thursday is there when you need it on Saturday.

<div data-demo="context"></div>

## Answers you can use

When you ask something, the answer comes back as a small card made for that question, not a wall of text: a conversion, flights with prices you can change, a ride with the fare and one tap to book. Lumo fills in what it can and opens the right app with everything set. You stay in charge of what gets sent: messages and wishes are written by you.

## Any app or website can be a source

Lumo connects to the usual apps, and it can also learn new ones. Add any website you use, sign in once, and Lumo works out how to read it, saving that as a small recipe. If the site changes and the recipe stops working, Lumo notices and repairs it. That is how it reads flight prices, ride fares or your library holds without anyone writing an integration first.

## Private by design

Most of Lumo runs on the phone. When it needs a cloud model, names, phone numbers, card numbers and booking codes are masked on the phone first, and one-time codes and passwords never leave it. Requests go through OpenRouter with zero data retention, so the model provider doesn't store them or train on them. You choose which sources Lumo may use with cloud AI.

## What's next

Lumo is a base prototype. It runs every day on my own phone, and many parts are still rough. The code is on [GitHub](https://github.com/Sudhansh6/lumo-android).

The next step is to iron out those rough edges, then help Lumo write its own skills, so that it learns new things by itself the more it is used.

If you have ideas or suggestions, or want to build something on top of it, I'd love to hear from you.
