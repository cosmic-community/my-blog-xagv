# My Blog

![App Preview](https://imgix.cosmicjs.com/bfa738a0-6512-11f1-84a2-63186e9b3fd1-autopilot-photo-1461749280684-dccba630e2f6-1781126662362.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, and fully responsive blog and creative portfolio built with Next.js 16 and [Cosmic](https://www.cosmicjs.com). Browse posts, explore authors, and filter by categories — all powered by your existing Cosmic content.

## Features

- 📝 **Dynamic blog posts** with featured images, rich content, and tags
- 👤 **Author profiles** with avatars, bios, and their published posts
- 🏷️ **Category pages** for organizing and filtering content
- 🎨 **Beautiful, modern design** with smooth typography and responsive layouts
- ⚡ **Server-rendered** with Next.js 16 App Router for fast performance
- 🖼️ **Optimized images** via imgix
- 🔍 **SEO-friendly** with dynamic metadata
- 📱 **Mobile-first** responsive design

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=6a29d5c6b11b421e7c5f76fe&clone_repository=6a29d6aeb11b421e7c5f7723)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories.
>
> User instructions: A blog with posts, authors, and categories"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Blog". The content is managed in Cosmic CMS with the following object types: authors, categories, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A blog with posts, authors, and categories

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with a bucket containing `authors`, `categories`, and `posts` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all posts with connected author & category data
const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single post by slug
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post' })
  .depth(1)

// Fetch posts by author id
const { objects } = await cosmic.objects
  .find({ type: 'posts', 'metadata.author': authorId })
  .depth(1)
```

## Cosmic CMS Integration

This app reads from three object types in your Cosmic bucket:

- **Posts** — `title`, `content`, `featured_image`, `tags`, `author` (connected object), `category` (connected object)
- **Authors** — `name`, `bio`, `avatar`
- **Categories** — `name`, `description`

Connected objects (author/category) are resolved using the `depth(1)` parameter. See the [Cosmic docs](https://www.cosmicjs.com/docs) for more.

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add your environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import the project in [Netlify](https://netlify.com)
3. Add the environment variables
4. Deploy

<!-- README_END -->