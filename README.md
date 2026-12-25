# Assessment Orchestrator – Intent-Based Coding Assessment Generator

**A web-based application that converts natural-language hiring requirements into structured coding assessments.**

 🚀 Live Demo

[Click here to try Assessment Orchestrator](https://intent-assessment.onrender.com)

 📌 About the Project

Assessment Orchestrator is a web application designed to simplify the process of creating technical coding assessments.

Users can enter hiring requirements in natural language, such as the required job role, technical skills, experience level, and assessment constraints.

The application analyzes the input using rule-based intent parsing and generates an assessment using a predefined question bank.

 ✨ Features

- **Natural Language Input:** Enter hiring requirements in plain English.
- **Intent Parsing:** Extracts technical skills, job roles, and seniority levels using keyword-based rules.
- **Question Selection:** Selects questions based on identified skills and difficulty.
- **Difficulty Distribution:** Organizes questions into Easy, Medium, and Hard levels.
- **Assessment Configuration:** Handles assessment duration and other configuration settings.
- **Validation:** Checks assessment settings, skill coverage, and difficulty balance.
- **Interactive Interface:** Displays parsed intent, generated questions, and assessment settings.

 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Building reusable UI components |
| TypeScript | Type safety and structured development |
| Vite | Development server and production build |
| Tailwind CSS | UI styling |
| shadcn/ui and Radix UI | UI components |
| Lucide React | Icons |
| Vitest | Testing |

⚙️ How It Works

1. User enters a hiring requirement.
2. The intent parser identifies relevant skills, role, and seniority.
3. The question selector searches the predefined question bank.
4. Questions are selected according to skill and difficulty.
5. The assessment generator prepares the assessment configuration.
6. Validation checks the generated assessment.


 🔍 Current Implementation

The current prototype uses rule-based intent parsing and a predefined question bank. It does not currently rely on an external AI API or a backend database.

 🎯 Project Objective

To simplify technical assessment creation by converting hiring requirements into structured assessments through intent extraction, question selection, and validation.


---

*Built as a learning project exploring frontend development, TypeScript, rule-based intent processing, and assessment generation.*
