# Blog Platform

This is a modern, responsive blog application built with React and Vite, styled with Tailwind CSS, and powered by Appwrite for authentication, database, and file storage. It is designed to support a clean reading experience for visitors and a simple content management flow for authors.

The project typically includes user sign-in, post publishing, image uploads, a public blog feed, and a dashboard for managing content from one place.

## Features

- Authentication with Appwrite: Users can register, log in, and log out securely through Appwrite Authentication.
- Create, edit, and delete posts: Authorized users can manage blog posts from a dedicated content workflow.
- Blog feed: Readers can browse published posts in a structured listing view.
- Single post view: Each blog post has its own detail page for the full article content.
- Image upload: Featured images can be uploaded to Appwrite Storage and attached to posts.
- User dashboard: Logged-in users can access a dashboard for managing their posts and profile-related actions.

### Feature Screenshots

![Feature Screenshot](public/images/feature-1.png)
<!-- Replace this image -->

![Feature Screenshot](public/images/feature-2.png)
<!-- Replace this image -->

![Feature Screenshot](public/images/feature-3.png)
<!-- Replace this image -->

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Redux Toolkit, React Hook Form
- Backend as a Service: Appwrite Authentication, Appwrite Database, Appwrite Storage
- Editor and utilities: TinyMCE, html-react-parser, ESLint

## Prerequisites

Before getting started, make sure you have the following installed or available:

- Node.js
- npm or yarn
- Git
- An Appwrite account and a configured Appwrite project

## Installation & Setup

Follow these steps to run the application locally.

1. Clone the repository:

```bash
git clone https://github.com/your-username/your-repository.git
cd your-repository
```

2. Install dependencies:

```bash
npm install
```

3. Set up your Appwrite project:

- Create a project in the Appwrite console.
- Enable Authentication for the sign-up and login flow.
- Create a database for blog posts.
- Create a collection for storing post documents.
- Create a storage bucket for featured images.
- Add the required permissions so authenticated users can create and manage content.

4. Configure environment variables:

Create a `.env` file in the project root and add the required Appwrite values.

5. Start the frontend development server:

```bash
npm run dev
```

## Environment Variables

Use the following sample `.env` structure:

```env
VITE_APPWRITE_URL=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
VITE_APPWRITE_BUCKET_ID=your_bucket_id
```

If your project also uses a TinyMCE API key, you can include it as well:

```env
VITE_TINY_MCE_API_KEY=your_tinymce_api_key
```

## Running the Application

Start the frontend locally with:

```bash
npm run dev
```

Then open the local development URL shown in the terminal, usually `http://localhost:5173`.

## Project Structure

```text
src/
├── appwrite/
├── components/
├── conf/
├── pages/
├── store/
├── App.jsx
├── index.css
└── main.jsx
```

## Future Improvements

- Add post comments and moderation tools
- Add likes, bookmarks, or reactions
- Improve SEO with metadata, structured data, and social previews
- Expand the rich text editor with more formatting options
- Add tags, categories, and search filters
- Add analytics for post views and author activity

## Contributing

Contributions are welcome. If you want to improve Your Blog Platform, follow a standard GitHub workflow:

1. Fork the repository.
2. Create a new branch for your change.
3. Make your updates and test them locally.
4. Commit your changes with a clear message.
5. Open a pull request describing what changed and why.
