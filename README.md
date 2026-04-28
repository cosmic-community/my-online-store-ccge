# My Online Store

![App Preview](https://imgix.cosmicjs.com/26416110-42ec-11f1-a221-11ee6e4fa60d-autopilot-photo-1514228742587-6b1558fcca3d-1777371744666.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive e-commerce storefront built with Next.js 16 and Cosmic CMS, featuring products, categories, variants, and customer reviews.

## Features

- 🏠 Beautiful homepage with featured products and categories
- 🛍️ Complete product catalog with detail pages
- 🗂️ Category browsing
- 🎨 Product variants display
- ⭐ Customer reviews with star ratings
- 📱 Fully responsive modern design
- ⚡ Fast server-side rendering

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69f08a09a8e2350086569ad4&clone_repository=69f08b07a8e2350086569b1a)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews.
> 
> User instructions: An e-commerce store with products, categories, variants, and customer reviews"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Online Store". The content is managed in Cosmic CMS with the following object types: categories, products, variants, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: An e-commerce store with products, categories, variants, and customer reviews

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) - React framework with App Router
- [React 19](https://react.dev) - UI library
- [TypeScript](https://www.typescriptlang.org) - Type safety
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Cosmic SDK](https://www.cosmicjs.com/docs) - Content management

## Getting Started

### Prerequisites
- Bun or Node.js 18+
- A Cosmic account with bucket configured

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all products with related data
const { objects } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1);

// Fetch reviews for a product
const { objects: reviews } = await cosmic.objects
  .find({ type: 'reviews', 'metadata.product': productId })
  .depth(1);
```

## Cosmic CMS Integration

The app integrates with these object types:
- **Products**: Main product catalog
- **Categories**: Product categorization
- **Variants**: Product variations
- **Reviews**: Customer feedback

## Deployment Options

Deploy to Vercel or Netlify with environment variables: `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`.

<!-- README_END -->