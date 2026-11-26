# build_skripsi_html.py
# Python builder for complete, publication-grade academic Skripsi report for Booknail project
# Following Pedoman Penulisan Skripsi 2026 FTI UNTAR and PROPOSAL_SKRIPSI_LEON_compressed.pdf

import sys
import os

print("Starting generation of Skripsi Booknail Complete Academic Report HTML...")

def get_html_head():
    return """<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SKRIPSI - PERANCANGAN SISTEM INFORMASI RESERVASI LAYANAN NAIL ART BERBASIS WEB PADA NAIL GLAM STUDIO</title>
<style>
    @page {
        size: A4 portrait;
        margin: 30mm 25mm 25mm 30mm;
        @bottom-center {
            content: counter(page);
            font-family: "Times New Roman", Times, serif;
            font-size: 11pt;
        }
    }

    @page:first {
        @bottom-center {
            content: "";
        }
    }

    * {
        box-sizing: border-box;
    }

    body {
        font-family: "Times New Roman", Times, serif;
        font-size: 12pt;
        line-height: 1.5;
        color: #111;
        margin: 0;
        padding: 0;
        background-color: #fff;
    }

    p {
        text-align: justify;
        text-justify: inter-word;
        margin-top: 0;
        margin-bottom: 0.8rem;
        text-indent: 1.25cm;
    }

    p.no-indent {
        text-indent: 0;
    }

    .page-break {
        page-break-before: always;
        break-before: page;
    }

    .avoid-break {
        page-break-inside: avoid;
        break-inside: avoid;
    }

    /* Headings */
    h1.chapter-title {
        text-align: center;
        font-size: 14pt;
        font-weight: bold;
        text-transform: uppercase;
        margin-top: 0;
        margin-bottom: 2rem;
        line-height: 1.4;
    }

    h2.section-title {
        font-size: 12pt;
        font-weight: bold;
        margin-top: 1.6rem;
        margin-bottom: 0.6rem;
        line-height: 1.3;
    }

    h3.subsection-title {
        font-size: 12pt;
        font-weight: bold;
        margin-top: 1.2rem;
        margin-bottom: 0.4rem;
        line-height: 1.3;
    }

    h4.subsubsection-title {
        font-size: 12pt;
        font-weight: bold;
        margin-top: 1rem;
        margin-bottom: 0.3rem;
    }

    /* Tables */
    .table-container {
        margin: 1.2rem 0;
        page-break-inside: avoid;
        break-inside: avoid;
    }

    .table-caption {
        font-size: 11pt;
        font-weight: bold;
        margin-bottom: 6px;
        text-align: left;
    }

    table.academic-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 10.5pt;
        line-height: 1.35;
        margin-bottom: 0.8rem;
    }

    table.academic-table th {
        background-color: #f1f5f9;
        color: #0f172a;
        font-weight: bold;
        text-align: center;
        padding: 8px 10px;
        border: 1px solid #334155;
    }

    table.academic-table td {
        padding: 6px 10px;
        border: 1px solid #cbd5e1;
        vertical-align: top;
    }

    table.academic-table tr:nth-child(even) {
        background-color: #f8fafc;
    }

    /* Figures */
    .figure-container {
        margin: 1.4rem auto;
        text-align: center;
        page-break-inside: avoid;
        break-inside: avoid;
    }

    .figure-container img {
        max-width: 95%;
        height: auto;
        border: 1px solid #cbd5e1;
        border-radius: 4px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.06);
    }

    .figure-caption {
        font-size: 11pt;
        font-weight: bold;
        margin-top: 8px;
        text-align: center;
    }

    /* Code Blocks */
    .code-container {
        background-color: #1e293b;
        color: #f8fafc;
        border-radius: 6px;
        padding: 14px 16px;
        font-family: 'Consolas', 'Courier New', monospace;
        font-size: 9.5pt;
        line-height: 1.4;
        margin: 1.2rem 0;
        overflow-x: auto;
        box-shadow: 0 3px 6px rgba(0,0,0,0.12);
        page-break-inside: avoid;
        break-inside: avoid;
    }

    .code-title {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        font-size: 9pt;
        font-weight: bold;
        color: #94a3b8;
        border-bottom: 1px solid #334155;
        padding-bottom: 4px;
        margin-bottom: 8px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    .code-container pre {
        margin: 0;
        white-space: pre-wrap;
        word-break: break-all;
    }

    /* Mockups */
    .browser-mockup {
        border: 1px solid #cbd5e1;
        border-radius: 8px;
        background: #fff;
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        margin: 1.2rem auto;
        max-width: 95%;
        overflow: hidden;
        page-break-inside: avoid;
        break-inside: avoid;
    }

    .browser-header {
        background: #f1f5f9;
        padding: 8px 12px;
        display: flex;
        align-items: center;
        border-bottom: 1px solid #e2e8f0;
    }

    .browser-dots {
        display: flex;
        gap: 6px;
        margin-right: 14px;
    }

    .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
    }

    .dot-red { background: #ef4444; }
    .dot-yellow { background: #f59e0b; }
    .dot-green { background: #10b981; }

    .browser-address {
        background: #fff;
        border: 1px solid #cbd5e1;
        border-radius: 4px;
        padding: 2px 12px;
        font-family: 'Consolas', monospace;
        font-size: 8.5pt;
        color: #475569;
        flex-grow: 1;
        text-align: left;
    }

    .browser-content {
        padding: 14px;
        background: #ffffff;
        text-align: left;
    }

    /* WBS Gantt Spreadsheet Table */
    .spreadsheet-container {
        width: 100%;
        overflow-x: auto;
        margin: 1.2rem 0;
        page-break-inside: avoid;
    }

    table.spreadsheet-table {
        width: 100%;
        border-collapse: collapse;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        font-size: 8.5pt;
        border: 1px solid #94a3b8;
    }

    table.spreadsheet-table th {
        background: #0f172a;
        color: #ffffff;
        font-weight: 600;
        padding: 6px 4px;
        border: 1px solid #475569;
        text-align: center;
    }

    table.spreadsheet-table td {
        padding: 4px 6px;
        border: 1px solid #cbd5e1;
    }

    .week-cell {
        text-align: center;
        font-weight: bold;
    }

    .bar-filled {
        background-color: #3b82f6;
        color: #ffffff;
        border-radius: 3px;
    }

    .bar-review {
        background-color: #10b981;
        color: #ffffff;
        border-radius: 3px;
    }

    .bar-testing {
        background-color: #f59e0b;
        color: #ffffff;
        border-radius: 3px;
    }

    /* Status badges */
    .badge-success {
        display: inline-block;
        padding: 2px 8px;
        background-color: #dcfce7;
        color: #166534;
        font-weight: bold;
        font-size: 8pt;
        border-radius: 12px;
        border: 1px solid #86efac;
    }

    .badge-fcm {
        display: inline-block;
        padding: 2px 8px;
        background-color: #ffedd5;
        color: #c2410c;
        font-weight: bold;
        font-size: 8pt;
        border-radius: 12px;
        border: 1px solid #fdba74;
    }

    .badge-primary {
        display: inline-block;
        padding: 2px 8px;
        background-color: #e0e7ff;
        color: #3730a3;
        font-weight: bold;
        font-size: 8pt;
        border-radius: 12px;
        border: 1px solid #c7d2fe;
    }

    /* Cover Styling */
    .cover-page {
        text-align: center;
        padding-top: 1.5cm;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
    }

    .cover-title {
        font-size: 15pt;
        font-weight: bold;
        margin-top: 1.8cm;
        margin-bottom: 2cm;
        line-height: 1.4;
        text-transform: uppercase;
    }

    .cover-author {
        font-size: 12pt;
        font-weight: bold;
        margin-top: 2.2cm;
        margin-bottom: 2.5cm;
        line-height: 1.4;
    }

    .cover-footer {
        font-size: 13pt;
        font-weight: bold;
        text-transform: uppercase;
        line-height: 1.35;
        margin-bottom: 1.5cm;
    }

    /* List numbering */
    ol.academic-list, ul.academic-list {
        margin-top: 0;
        margin-bottom: 0.8rem;
        padding-left: 2rem;
        text-align: justify;
    }

    ol.academic-list li, ul.academic-list li {
        margin-bottom: 0.35rem;
        line-height: 1.45;
    }
</style>
</head>
<body>
"""

print("Writing HTML head complete.")

