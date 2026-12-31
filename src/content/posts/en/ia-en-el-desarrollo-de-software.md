---
title: "Artificial intelligence in development: from prompt to process"
description: "A practical look at context, verification and learning when bringing AI into software development."
date: "2026-12-30"
tags: [artificial intelligence, software development, learning]
draft: false
---

Artificial intelligence has become part of many conversations about software development. Sometimes the focus is on how much code a tool can generate or how quickly it responds. To me, a more interesting question is: **how do we incorporate these tools into our work so that the results are useful and reliable?**

Writing an instruction and accepting the result is only one part of the process. We also need to understand the problem, provide context, review decisions and verify that the solution behaves as expected.

## Context changes the conversation

Asking someone to “add validation to the form” might produce a reasonable response, but it leaves many questions open. Which business rules apply? Where should errors appear? Are there existing components and conventions to follow? What tests are already available?

A more useful request includes the goal, constraints and a way to check the result. For example:

> In the registration form, add email validation. Use the existing error component, leave the backend contract unchanged and cover empty, invalid and valid email cases. Before making changes, identify the related files and tests.

This example does not guarantee a correct solution, but it provides concrete information to guide the work and makes the result easier to evaluate. Context should also be relevant: sharing more files does not necessarily help if we introduce noise or sensitive information that is not needed.

## Generating code is one part of the work

A tool can help us explore alternatives, locate related code or propose an implementation. We are still responsible for understanding what changed and why.

Before integrating a change, I think it is useful to review at least these points:

- **Behavior:** Does it solve the problem and handle error cases?
- **Design:** Does it respect the application's conventions and boundaries?
- **Verification:** Do the tests cover important behavior, and were they actually run?
- **Security and privacy:** Are permissions and data handled correctly? Did the tool receive only information it was authorized to process?
- **Maintainability:** Will the team be able to understand and modify the solution later?

A successful test run provides evidence, but it does not replace review. Requirements may be missing from the tests, or the tests may fail to catch a regression.

## Experiment, measure and learn

To evaluate a way of working, it helps to start with a small task and compare results. For example, we can choose a frontend task with clear criteria and record the total time, the tests performed, the changes needed after review and the problems found.

When comparing it with a similar task completed without assistance, remember that two tasks are rarely equally difficult. Measuring generation time alone is not enough: preparing context, reviewing and correcting also take time. A small comparison can help us learn and adjust the process; on its own, it is not enough to draw broad conclusions.

## A practice to try

For your next task, try this approach:

1. Write down the goal and two or three verifiable acceptance criteria.
2. Provide technical constraints and the minimum relevant context, leaving out information you should not share.
3. Ask for a proposal and review its assumptions before applying changes.
4. Review the code, run the relevant tests and try both the main and error cases.
5. Note what worked, what you had to correct and what information was missing.

I want to keep exploring these tools in depth, understand them, share what I learn and build better development processes. Technology evolves quickly; our judgment about how to use it and evaluate its results deserves just as much attention.
