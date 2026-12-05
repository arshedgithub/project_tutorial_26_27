# 🚀 Day 1: Getting Started with Node.js

> **Branch:** `day-1/basic-nodejs-app`
> **Goal:** Set up the dev environment, understand what Node.js really is, and build a first API **without any framework**.

---

## 📋 Lesson Checklist

Tick these off as you review. Every box should be checked before Day 2.

- [ ] Installed **Node.js** (check with `node -v` and `npm -v`)
- [ ] Installed **Git** (check with `git --version`)
- [ ] Installed **Visual Studio Code**
- [ ] Created the project folders (`frontend/` and `backend/`)
- [ ] Understand `npm init` vs `npm init -y`
- [ ] Can explain why Node.js is a **runtime environment**, not a framework
- [ ] Know the difference between `node` and `nodemon`
- [ ] Know the difference between a local install and a global (`-g`) install
- [ ] Can explain what an **API** is
- [ ] Built and ran a basic API with Node's built-in `http` module

---

## 🧭 Table of Contents

1. [Tools Installed](#1--tools-installed)
2. [Project Structure](#2--project-structure)
3. [`npm init` vs `npm init -y`](#3--npm-init-vs-npm-init--y)
4. [Node.js: Runtime, Not a Framework](#4--nodejs-runtime-not-a-framework)
5. [`node` vs `nodemon`](#5--node-vs-nodemon)
6. [Local vs Global Install (`-g`)](#6--local-vs-global-install--g)
7. [What is an API?](#7--what-is-an-api)
8. [Building an API with Node.js](#8--building-an-api-with-nodejs)
9. [Quiz Yourself](#9--quiz-yourself)
10. [Next Up: Express](#10--next-up-express)

---

## 1. 🛠 Tools Installed

| Tool | Why we need it | Verify it works |
|------|----------------|-----------------|
| **Node.js** | Runs JavaScript outside the browser. It ships with **npm**. | `node -v` / `npm -v` |
| **Git** | Version control: tracks changes and lets us use branches like this one. | `git --version` |
| **VS Code** | Code editor with a built-in terminal. | Open it, then press `` Ctrl + ` `` for the terminal |

<details>
<summary>💡 <b>Tip:</b> what if <code>node -v</code> says "command not found"?</summary>

<br>

Close and reopen your terminal (or VS Code) after installing. The terminal only reads the updated `PATH` when it starts. If it still fails, reinstall Node.js and make sure **"Add to PATH"** is checked.

</details>

---

## 2. 📁 Project Structure

We created two folders, one for each side of the app:

```
project_day1/
├── frontend/          # the UI (later lessons)
└── backend/           # our Node.js server
    ├── app.js         # the API we wrote today
    ├── package.json   # project info + dependencies
    ├── package-lock.json
    └── .gitignore     # tells Git to skip node_modules/
```

<details>
<summary>🤔 Why is <code>node_modules/</code> in <code>.gitignore</code>?</summary>

<br>

`node_modules/` can hold thousands of files, and anyone can rebuild it by running `npm install`, which reads `package.json` and `package-lock.json`. So we commit the **recipe**, not the ingredients.

</details>

---

## 3. 📦 `npm init` vs `npm init -y`

Both create a `package.json` file, the "ID card" of a Node project.

| Command | What happens |
|---------|--------------|
| `npm init` | **Asks you questions** one by one: name, version, description, entry point, author, license… |
| `npm init -y` | **Skips the questions** and says "yes" to every default. |

```bash
cd backend
npm init        # interactive
# or
npm init -y     # instant, with defaults
```

<details>
<summary>👀 What does the generated <code>package.json</code> look like?</summary>

<br>

```json
{
  "name": "abc-backend",
  "version": "1.0.0",
  "description": "backend for my final project",
  "main": "app.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "license": "ISC"
}
```

You can always edit this file by hand later, so `-y` loses nothing. It just saves time.

</details>

---

## 4. ⚙️ Node.js: Runtime, Not a Framework

> **Node.js is a JavaScript _runtime environment_.** It lets JavaScript run **outside the browser**, on your computer or a server.

Before Node.js, JavaScript could only run inside browsers. Node takes Google Chrome's **V8 engine** and adds access to things browsers don't allow: the file system, the network, processes, and so on.

| | Runtime environment (Node.js) | Framework (e.g. Express) |
|---|---|---|
| **What it is** | The place where your code **runs** | A set of tools and rules for **how you structure** your code |
| **Gives you** | V8 engine + built-in modules (`http`, `fs`, `path`…) | Shortcuts for routing, middleware, and so on |
| **Can you run JS without it?** | ❌ Not outside a browser | ✅ Yes, it's optional |
| **Analogy** | 🏟️ The stadium | 📖 The playbook |

<details>
<summary>🧠 Quick check: is Express a runtime or a framework?</summary>

<br>

**A framework.** Express is built *on top of* Node.js. You need Node to run Express, but you don't need Express to run Node. Today's API proves that: we used only Node.

</details>

---

## 5. 🔁 `node` vs `nodemon`

| | `node` | `nodemon` |
|---|---|---|
| **Comes with Node.js?** | ✅ Yes | ❌ No, install it separately |
| **Runs your file?** | ✅ | ✅ |
| **Restarts when you save?** | ❌ You stop it (`Ctrl + C`) and run it again | ✅ Automatically |
| **Use it for** | Production / one-off runs | Development |

```bash
node app.js       # run once
nodemon app.js    # run, and restart on every file save
```

<details>
<summary>💡 Make it even easier with npm scripts</summary>

<br>

Add these to `package.json`:

```json
"scripts": {
  "start": "node app.js",
  "dev": "nodemon app.js"
}
```

Then run `npm start` or `npm run dev`.

</details>

---

## 6. 🌍 Local vs Global Install (`-g`)

| | Local: `npm install <pkg>` | Global: `npm install -g <pkg>` |
|---|---|---|
| **Installed into** | `./node_modules/` in **this project** | A system-wide folder on your computer |
| **Added to `package.json`?** | ✅ Yes, under `dependencies` | ❌ No |
| **Available in** | Only this project | Every terminal, every project |
| **Best for** | Libraries your code `require`s (e.g. `express`) | Command-line tools (e.g. `nodemon`) |

```bash
npm install express       # local: our app depends on it
npm install -g nodemon    # global: a tool we run from the terminal
```

<details>
<summary>🤔 What does plain <code>npm install</code> (no package name) do?</summary>

<br>

It reads `package.json` and installs **everything listed** in it. That's how a teammate who clones this repo gets all the dependencies back, even though `node_modules/` was never committed.

</details>

---

## 7. 🔌 What is an API?

> **API = Application Programming Interface.** It's a contract that lets one program ask another program for data or actions.

🍽️ **The restaurant analogy:**

```
 You (Client / Frontend)  ──order──▶  Waiter (API)  ──▶  Kitchen (Server / Database)
          ▲                                                        │
          └─────────────────────  food (response)  ◀───────────────┘
```

You never walk into the kitchen. You ask the **waiter**, using the **menu**, and get a response back.

Every API request has:

| Part | Example | Meaning |
|------|---------|---------|
| **Method** | `GET`, `POST`, `PUT`, `DELETE` | *What* you want to do |
| **URL / Endpoint** | `/students` | *Which* resource you want |
| **Response** | `200 OK` + JSON data | What comes back |

<details>
<summary>📖 The common HTTP methods</summary>

<br>

| Method | Action | Example |
|--------|--------|---------|
| `GET` | Read data | Get all students |
| `POST` | Create data | Add a new student |
| `PUT` / `PATCH` | Update data | Change a student's age |
| `DELETE` | Remove data | Delete a student |

</details>

---

## 8. 🧪 Building an API with Node.js

We used only Node's **built-in `http` module**: no frameworks, no installs.

```js
const port = 5000;
const http = require("http");

const students = [
    { id: 1, name: "John Doe", age: 20 },
    { id: 2, name: "Jane Smith", age: 22 },
    { id: 3, name: "Alice Johnson", age: 19 },
];

const server = http.createServer((req, res) => {
    if (req.url === "/students" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify(students));
    }
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello, this is my first Node application");
});

server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
```

### ▶️ Try it yourself

```bash
cd backend
node app.js        # or: nodemon app.js
```

Then open these in your browser:

| URL | You should see |
|-----|----------------|
| http://localhost:5000/ | `Hello, this is my first Node application` |
| http://localhost:5000/students | The list of students as JSON |

<details>
<summary>🔍 Line-by-line breakdown</summary>

<br>

| Code | What it does |
|------|--------------|
| `require("http")` | Loads Node's built-in HTTP module |
| `http.createServer((req, res) => {...})` | Creates a server. The function runs on **every** request. |
| `req.url`, `req.method` | Which endpoint and which method the client asked for |
| `res.writeHead(200, {...})` | Sets the status code and headers |
| `JSON.stringify(students)` | Converts the JS array into a JSON string |
| `res.end(...)` | Sends the response and finishes it |
| `server.listen(port, ...)` | Starts listening on port 5000 |

</details>

<details>
<summary>🐛 Challenge: why is there a <code>return</code> before <code>res.end(...)</code> in the <code>/students</code> block?</summary>

<br>

Without `return`, the code **keeps running** after sending the student list and tries to call `res.writeHead` a second time. Node throws:

```
Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client
```

A response can only be sent **once**. `return` stops the function right there.

</details>

<details>
<summary>😓 Notice the pain points</summary>

<br>

With plain Node, **every** route needs a manual `if` check on `req.url` and `req.method`, plus manual headers and `JSON.stringify`. With 20 endpoints, this gets messy fast. That's exactly the problem **Express** solves.

</details>

---

## 9. 🎯 Quiz Yourself

Try to answer before you click.

<details>
<summary><b>Q1.</b> What's the difference between <code>npm init</code> and <code>npm init -y</code>?</summary>

<br>

`npm init` asks questions interactively. `npm init -y` accepts all the defaults instantly. Both create `package.json`.

</details>

<details>
<summary><b>Q2.</b> Why is Node.js called a runtime environment and not a framework?</summary>

<br>

It *runs* JavaScript outside the browser (V8 engine + built-in modules). It doesn't dictate how you structure your app. That's what frameworks like Express do.

</details>

<details>
<summary><b>Q3.</b> You edit <code>app.js</code> but the browser still shows the old response. What's wrong?</summary>

<br>

You're probably using `node`, which doesn't restart on changes. Restart it with `Ctrl + C` then `node app.js`, or use `nodemon` instead.

</details>

<details>
<summary><b>Q4.</b> Should <code>express</code> be installed with <code>-g</code>?</summary>

<br>

**No.** Express is a library your code `require`s, so install it **locally** (`npm install express`) so it's saved in `package.json`. Global installs are for CLI tools like `nodemon`.

</details>

<details>
<summary><b>Q5.</b> In <code>GET /students</code>, what is the method and what is the endpoint?</summary>

<br>

Method: `GET`. Endpoint: `/students`.

</details>

<details>
<summary><b>Q6.</b> Which status code means "success"?</summary>

<br>

`200 OK`.

</details>

---

## 10. ⏭️ Next Up: Express

Next lesson, we rebuild this API with **Express**, a minimal web framework for Node.js. (It's already installed in `backend/`.)

Here's a preview of how much simpler the same API becomes:

```js
const express = require("express");
const app = express();

app.get("/students", (req, res) => {
    res.json(students);
});

app.listen(5000);
```

No manual `if` checks, no `writeHead`, no `JSON.stringify`. 🎉

---

<p align="center"><i>Day 1 complete ✅ See you on Day 2!</i></p>
