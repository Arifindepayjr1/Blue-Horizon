# Blue Horizon

A blogging platform for writing, reading, liking and saving stories.

**[Open the live site](https://blue-horizon-five-gamma.vercel.app/dashboard)**. The API runs on a free server that sleeps, so the first load can take up to a minute.

![Latest stories](docs/stories.webp)

## What it does

- Read every story without an account
- Register, sign in and stay signed in after a refresh
- Write posts with a rich text editor, a thumbnail and images
- Like posts and save them for later
- Edit your profile and delete your own posts

## Built with

| Part | Tools | Hosted on |
| --- | --- | --- |
| Frontend | React, Vite, Tailwind CSS, Tiptap | Vercel |
| Backend | Node.js, Express, JWT, bcrypt, Multer | Render |
| Database | PostgreSQL with hand-written SQL | Neon |
| Images | Cloudinary | Cloudinary |

The backend follows routes, controllers, services and models. Changing or deleting something requires a signed-in user, who must own it or be an admin.

## Run it

You need Node.js 20 or newer, a PostgreSQL database and a Cloudinary account. The database tables are not created by this repository yet, so you need an existing Blue Horizon database.

```bash
git clone https://github.com/Arifindepayjr1/Blue-Horizon.git
cd Blue-Horizon/Blue-Horizon-Backend
npm install
cp .env.example .env   # then fill in the values
npm run dev            # http://localhost:3005
```

In a second terminal:

```bash
cd Blue-Horizon/Blue-Horizon-Frontend
npm install
npm run dev            # http://localhost:4000
```

To use another API address, set `VITE_API_URL`, for example `https://your-api.example.com/api`.

## Main API routes

All routes start with `/api`.

| Route | What it does |
| --- | --- |
| `POST /users/register`, `POST /users/login` | Create an account, sign in |
| `GET /post`, `GET /post/:id` | List stories, read one |
| `POST /post/create`, `PUT /post/:id`, `DELETE /post/:id` | Write, edit, delete |
| `/comments`, `/like`, `/savedLater` | Comments, likes, saved posts |
| `/category`, `/tags` | Categories and tags |

`Insomnia_2025-07-26.yaml` holds a request collection you can import into Insomnia.

## Team

Built as a school project by [Arifindepayjr1](https://github.com/Arifindepayjr1) (lead full stack developer) and [Bunheng30](https://github.com/Bunheng30).
