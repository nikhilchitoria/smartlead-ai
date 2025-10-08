# SmartLead AI — Lead Enrichment & Scoring Demo

A small demo app that simulates an AI-style lead scoring system. Built with Flask (backend) and plain HTML/CSS/JS (frontend). Designed for quick demonstration of lead prioritization and export workflow.

## Demo Preview
![SmartLead Dashboard Screenshot](assets/demo.png)

## Why this exists

This project demonstrates how a small leadgen tool can prioritize business leads using transparent, rule-based scoring that mimics an ML/LLM evaluator. It's intentionally simple, auditable, and easy to extend to real APIs or an LLM later.

## Features

- Search companies by keyword (name, industry, description, funding stage)
- Rule-based scoring (1–10) with human-readable reasons
- Sorted results and "Top leads" highlights
- Filter by minimum score (All, 6+, 8+)
- Export visible results to CSV
- Local JSON dataset (easy to swap for real API)

## Tech stack

- Python + Flask (backend)
- HTML + CSS + Vanilla JavaScript (frontend)
- Data: `companies.json` (local sample data)

## Quickstart (local)

1. Create a Python virtual environment and activate it:
   ```bash
   python3 -m venv venv
   source venv/bin/activate   # macOS / Linux
   # or on Windows (PowerShell): venv\Scripts\Activate.ps1
   ```
2. Install Requirements:
    ```bash
    pip install -r requirements.txt
    ```

3. Run:
    ```bash
    python app.py
    ```
    open http://127.0.0.1:5000/ (after running upper command)

## Author

    Built by **Nikhil** — demonstrating AI-style reasoning for business lead scoring.
