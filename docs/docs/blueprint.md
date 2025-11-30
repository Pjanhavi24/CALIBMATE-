# **App Name**: CALIBMATE

## Core Features:

- Secure User Authentication: Secure sign-up and login functionality using Firebase Auth or JWT for each company.
- Instrument Management: Add instruments manually or via CSV upload. Allows viewing, editing and deletion of instruments.
- Calibration History: Upload calibration reports (PDF) or input data manually.
- Automated Reminders: A scheduled job system that checks calibration expiry dates and sends out alerts.
- Alert System: Send notifications via email (AWS SES), SMS (Twilio, Fast2SMS), or WhatsApp (Twilio API) about calibration expiry dates.
- Dashboard Overview: Presents a visual overview of instruments, categorized by calibration status (nearing expiry, expired, active).
- Dynamic Billing: Auto-calculates costs based on the number of instruments added, offering tiered pricing (Basic, Pro, Enterprise).

## Style Guidelines:

- Primary color: Deep sky blue (#4169E1), chosen for its balance of technical precision and trustworthiness.
- Background color: Light gray (#E0E0E0), provides a neutral backdrop to ensure legibility and focus.
- Accent color: Electric violet (#8F00FF), highlights calls to action with an unconventional twist.
- Body font: 'Inter', a sans-serif typeface chosen for its modern, machined look and suitability for digital interfaces.
- Headline font: 'Space Grotesk', a sans-serif typeface, suitable for short amounts of body text; use 'Inter' for body text when needed.
- Crisp, modern icons representing instruments, calibration status, and alert types.
- Clean, data-dense layouts that make it easy to grasp an instrument's calibration status.