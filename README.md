# Prisma to Draw.io ERD Generator 🚀

A lightweight, fast, and dependency-free Node.js utility to convert your Prisma Schema (`schema.prisma`) directly into a fully interactive and editable Entity-Relationship Diagram (ERD) for **Draw.io (diagrams.net)**.

Unlike other generators, this tool **does not require database connections or heavy Prisma CLI/Rust engines**, avoiding common schema validation errors (like `P1012` native type errors). It parses the schema using an optimized Regex parser and generates native Draw.io XML.

---

## ✨ Features

- **Zero Heavy Dependencies:** No need for `@prisma/internals` or Prisma engines. It just works!
- **Rich ERD Layout:**
  - 🔑 **Primary Keys** are automatically marked with a key icon.
  - 🔗 **Foreign Keys** are marked with a link icon.
  - ★ **Unique Fields** are marked with a star.
- **Dynamic Relations (Edges):** Table relationships (One-to-Many, One-to-One) are drawn dynamically. If you move a table in Draw.io, the lines stretch and move with it!
- **Auto-Layout:** Tables are automatically arranged in a clean grid layout upon import.
- **Nullability & Arrays:** Clearly shows optional fields (`?`) and array types (`[]`).

---

## 🛠️ How to Use

### 1. Installation
Clone the repository and install the dependencies (only standard Node.js is required, but you can run `npm install` just in case):

```bash
git clone https://github.com/YOUR_USERNAME/prisma-drawio-generator.git
cd prisma-drawio-generator
npm install