# ✅ Yes-as-a-Service

<p align="center">
  <img src="./assets/imgs/yaas-banner.png" width="260" alt="Yes-as-a-Service Banner" />
</p>

Ever needed a funny, enthusiastic, or chaotically optimistic way to say **"yes"**?  
**Yes-as-a-Service (YaaS)** is the bright, upbeat counterpart to [No-as-a-Service](https://github.com/hotheadhacker/no-as-a-service) — a lightweight API that returns random, witty, and delightfully hyped acceptance reasons for any moment: personal plans, bold ideas, team chats, bots, or just injecting a little optimism into your apps.

Built for humans, hype squads, and good vibes.

---

## 🚀 API Usage

**Base URL**

```
https://yes-as-a-service-1019354093712.us-east1.run.app/yes
```

**Endpoints**

| Method | Path | Description | Rate Limited |
| :--- | :--- | :--- | :--- |
| `GET` | `/yes` | Returns a random optimistic acceptance reason | Yes (`120 req/min/IP`) |
| `GET` | `/health` | Returns service health and total reason count | No |

### 🔄 Example Request

```http
GET /yes
```

```bash
curl https://yes-as-a-service-1019354093712.us-east1.run.app/yes
```

### ✅ Example Response

```json
{
  "reason": "Future Me just sent a postcard from next week saying: 'Thank you for saying yes to this.'"
}
```

### 💚 Health Check

```http
GET /health
```

```json
{
  "status": "ok",
  "service": "yes-as-a-service",
  "reasons": 300
}
```

Use it in apps, Discord/Slack bots, landing pages, hype buttons, or anywhere you need an enthusiastic (and slightly dramatic) **yes**.

---

## 🛠️ Self-Hosting

Want to run it yourself? It's tiny, fast, and takes seconds to spin up.

### 1. Clone this repository

```bash
git clone https://github.com/A-PerfectStranger/yes-as-a-service.git
cd yes-as-a-service
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
npm start
```

The API will be live at:

```
http://localhost:3000/yes
```

You can change the port using the `PORT` environment variable:

```bash
PORT=5000 npm start
```

### 🐳 Run with Docker

```bash
docker build -t yes-as-a-service .
docker run -p 3000:3000 yes-as-a-service
```

---

## 🧪 Running Tests

Run the built-in Node.js test suite (zero extra test dependencies required):

```bash
npm test
```

---

## 📁 Project Structure

```
yes-as-a-service/
├── assets/
│   └── imgs/
│       └── yaas-banner.png   # Banner image
├── test/
│   └── api.test.js           # Automated API & dataset tests
├── index.js                  # Express API server
├── reasons.json              # Curated funny & optimistic acceptance reasons
├── package.json
├── Dockerfile                # Production container setup
├── .dockerignore
├── .devcontainer.json        # VS Code / GitHub Codespaces devcontainer
├── LICENSE                   # MIT License
└── README.md
```

---

## ⚓ Devcontainer

If you open this repo in **GitHub Codespaces**, it will automatically use `.devcontainer.json` to set up Node.js 22 and install dependencies. In **VS Code**, accept the prompt to reopen in a container.

---

## 🙌 Contributing

Got a hilarious, warm, or chaotic-good reason to say **yes**?

1. Fork the repository
2. Add your reason(s) to `reasons.json` (no duplicates!)
3. Run `npm test` to verify everything passes
4. Open a pull request — odds are high we'll say **yes**!

---

## 💡 Inspiration

Inspired by [hotheadhacker/no-as-a-service](https://github.com/hotheadhacker/no-as-a-service) — because every grumpy *"no"* deserves an unreasonably optimistic *"yes"* cheering it on from across the internet.

---

## 👤 Author

Created with relentless optimism by [A-PerfectStranger](https://github.com/A-PerfectStranger).

---

## 📄 License

[MIT](./LICENSE) — do whatever you like, and say yes to cool things.

---

## 🐧 Testimonials

> "I hooked Yes-as-a-Service up to my pull request review bot and now it approves everything with confetti and snacks. Productivity is up 400%, stability is a vibe. 10/10, dangerously encouraging."
>
> — **Definitely Someone Real** (probably)
