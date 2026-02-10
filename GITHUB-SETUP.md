# Add this project to GitHub

**Your repo:** [mohammadalmestrah/lv-projectForPerson](https://github.com/mohammadalmestrah/lv-projectForPerson)

---

## Quick way: double-click the batch file

1. Double-click **`push-to-github.bat`** in this folder.
2. A window will run: init → add → commit → connect to your repo → push.
3. If it asks for login, use your GitHub username and a **Personal Access Token** as the password.

Your project will be at: **https://github.com/mohammadalmestrah/lv-projectForPerson**

---

## Manual way (terminal)

1. Open **File Explorer** and go to:  
   `C:\Users\MohammadTouficAlmest\Desktop\قصة حب`
2. In the address bar, type **cmd** and press Enter.  
   A Command Prompt window will open in this folder.

   **Or:** If you have **Git Bash**, right‑click inside the folder → **Git Bash Here**.

---

## Step 2: Initialize Git and make the first commit

In the terminal, run these commands **one by one**:

```bash
git init
git add .
git commit -m "Initial commit: love story website"
```

If Git asks you to set your name and email first, run (use your real name and GitHub email):

```bash
git config user.name "Your Name"
git config user.email "your-email@example.com"
```

Then run `git add .` and `git commit -m "Initial commit: love story website"` again.

---

## Step 3: Create a new repository on GitHub

1. Go to **https://github.com** and sign in.
2. Click the **+** (top right) → **New repository**.
3. Fill in:
   - **Repository name:** e.g. `love-story` or `qissat-hob` (no spaces).
   - **Description:** optional, e.g. `A small bilingual love story website`.
   - Choose **Public**.
   - **Do not** check “Add a README” (you already have one).
4. Click **Create repository**.

---

## Step 4: Connect your folder to GitHub and push

Use your repo URL:

```bash
git remote add origin https://github.com/mohammadalmestrah/lv-projectForPerson.git
git branch -M main
git push -u origin main
```

If GitHub asks for login, use your GitHub username and a **Personal Access Token** as the password (not your normal password).  
To create a token: GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Generate new token**.

---

## Done

Your project is now on GitHub:

**https://github.com/mohammadalmestrah/lv-projectForPerson**

You can turn on **GitHub Pages** in the repo **Settings** → **Pages** → Source: **main** branch → Save, to get a live link:

**https://mohammadalmestrah.github.io/lv-projectForPerson/**

Then you can share that link so anyone can open the love story in their browser.
