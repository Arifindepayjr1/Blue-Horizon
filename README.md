# Blue Horizon

A blogging platform for writing, reading, liking and saving stories.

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
| Frontend | React, Vite, Tailwind CSS, Tiptap | Your computer |
| Backend | Node.js, Express, bcrypt, Multer | Your computer |
| Database | MySQL with hand-written SQL | Your computer |
| Images | Cloudinary | Cloudinary |

The backend follows routes, controllers, services and models. Passwords are hashed with bcrypt. The API does not check who is calling, so run it on your own computer only.

## Run it

You need Node.js 20 or newer, MySQL 8 and a Cloudinary account. Create the tables first by running `Blue-Horizon-Backend/schema.sql` in MySQL.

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
