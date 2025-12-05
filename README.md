<p align="center">
  <img src="./web/public/cube.png" alt="F1Metrics Logo" width="80" />
</p>

<h1 align="center">adMINE</h1>

<p align="center">
  <img src="https://img.shields.io/badge/typescript-3178C6?style=flat&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/frontend-Vue.js-4FC08D?style=flat&logo=vuedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/backend-Express-009688?style=flat&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/socketdotio-010101?style=flat&logo=socketdotio&logoColor=white" />
  <img src="https://img.shields.io/badge/Drizzle-C5F74F?style=flat&logo=drizzle&logoColor=white" />
</p>

<p align="center">
  <img src="homepage.png" style="width : 75%"/>
</p>

# Overview

**adMINE** is a *lightweight*, *modern*, and *powerful* web interface to manage your *Minecraft Java Edition* servers. 

Whether you're hosting a small private server or managing multiple production instances, **adMINE** makes everything simple, stable, and enjoyable.

# Features 
- **Multi-Instance Management** — Create, start, stop, and delete as many Minecraft server instances as you want.  
- **Version Manager** — Automatically downloads and installs *all official Minecraft versions* from Mojang’s manifest.  
- **Live Console** — Real-time logs, command input, and instant feedback.  
- **System Monitoring** — CPU, RAM, and Disk usage charts.  
- **Player Management** — Kick / Ban / Unban, OP management, live online list, IP bans, username bans.  
- **Users & Roles** — Admin / Operator roles, user creation, deletion, password reset.  
- **Security** — JWT tokens, hashed passwords (bcrypt), secure middleware.
- Structured forms for configuration editing — no more broken text files.

# Getting Started

adMINE can run in **3 different ways**, depending on your needs.


<details>
<summary><h2>1 - All-in-One Docker Image (Recommended)</h2></summary>

This is the easiest installation, one lightweight Alpine-based container :

```sh
docker run -d \
    --name admine \
    -p 8080:80 \
    -p 25565:25565 \
    -v admine_data:/adMINE/data \
    -e JWT_SECRET="change_this_secret" \
    -e JWT_REFRESH_SECRET="change_this_secret_too" \
    aaairch/admine:0.1
```
</details>

<details>
<summary><h2>2 - Splitted docker setup</h2></summary>

For advanced or scalable environments :

1. Clone the repository:
```sh
git clone https://github.com/yourusername/admine.git
cd admine
```
2. Edit environment secret in `docker-compose.yml` 
3. Start the multi-container environment:
```sh
docker compose up -d --build
```
</details>

<details>
<summary><h2>3 - Development Setup</h2></summary>

If you want to contribute to the code.

### Requirements :
 - Node.js v22+
 - Java 21 (JRE or JDK)
 - npm 10.9+

### Steps :

1. Clone the repository:
```sh
git clone https://github.com/yourusername/admine.git
cd admine
```
2. Install dependencies:
```sh
npm install
```
3. Initialize the database:
```sh
npm run init
```
4. Start the development servers:
```sh
npm run dev
```
### Port mapping :
 - API → `3000`
 - Web UI → `5173`
 - Minecraft server → `25565`
</details>

# Default Credentials
On the very first launch, adMINE creates a default admin account:

| Field    | Value      |
| -------- | ---------- |
| Username | `admine`   |
| Password | `changeme` |

You will be required to change this password immediately after logging in.

# Contributing
Pull requests are welcome! If you have new ideas, improvements, or bug reports, feel free to open an issue.

# License
This project is licensed under the **MIT License with Commons Clause Restriction**.  
Commercial use is **not permitted**.  
See the [LICENSE](./LICENSE) file for details.