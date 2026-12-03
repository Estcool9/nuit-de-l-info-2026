# Nuit de l'Info 2026

This is the main project folder in the repository.

## Purpose

Build a shared event application that can host independent partner challenge modules and separate subject projects. A challenge is a module inside the application, not a separate root repository.

## Read first

- AGENTS.md
- brief/NATIONAL-SUBJECT.md
- brief/WARMUP.md
- brief/CHALLENGE-MAP.md
- docs/INTEGRATION-PLAN.md
- docs/TPS-CHALLENGE.md at the repository root

## Original files

[Open the original PDFs in Nextcloud](https://nextcloud.est1.dev/apps/files/files/346656?dir=/Projet%20Perso/Nuit%20de%20l%27info)

The repository summaries are written in English for coding agents. The original source documents remain in Nextcloud.

## Module folders

- challenges/: self-contained partner challenge features
- integrations/: reusable technical adapters
- brief/: short summaries and research notes
- docs/: project-specific decisions and acceptance criteria

## Rules

- Do not build a second navigation shell inside a challenge.
- Keep each challenge inside its own folder.
- Do not edit the shared challenge registry while another agent owns it.
- Read the detailed partner brief before claiming a challenge is complete.
- The main event application must keep working when an optional module is disabled.
