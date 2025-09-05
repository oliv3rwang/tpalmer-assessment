# T Palmer Agency - Full-Stack Web Developer Assessment

A modern, responsive web application built with Next.js 15, TypeScript, and Tailwind CSS, featuring WordPress REST API integration for dynamic content management.

## 🚀 Features

### Landing Page
- **Modern Design**: Clean, professional landing page matching the provided design mockup
- **Responsive Layout**: Fully responsive across desktop, tablet, and mobile devices
- **Interactive Header**: Navigation with dropdown menus and mobile hamburger menu
- **Hero Section**: Eye-catching hero section with call-to-action buttons
- **Decorative Elements**: Abstract line patterns for visual appeal

### Blog System
- **WordPress Integration**: Seamless integration with WordPress REST API
- **Dynamic Content**: Real-time fetching of blog posts from `https://futureoffounders.com/wp-json/wp/v2/posts`
- **Search Functionality**: Full-text search across blog posts
- **Category Filtering**: Filter posts by WordPress categories
- **Pagination**: Efficient pagination for large content sets
- **Individual Post Pages**: Detailed post views with featured images and metadata

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Next.js 15**: Latest Next.js with App Router for optimal performance
- **Responsive Design**: Mobile-first approach with breakpoints for all devices
- **SEO Optimized**: Proper meta tags and semantic HTML structure

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Backend**: WordPress REST API
- **Deployment**: Vercel (recommended)

## 📦 Installation & Setup

### Prerequisites
- Node.js 18.0 or later
- npm or yarn package manager

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tpalmer-assessment
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

1. **Build the application**
   ```bash
   npm run build
   # or
   yarn build
   ```

2. **Start the production server**
   ```bash
   npm start
   # or
   yarn start
   ```

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── blog/              # Blog pages
│   │   ├── [slug]/        # Dynamic blog post pages
│   │   └── page.tsx       # Blog listing page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable React components
│   ├── Header.tsx         # Navigation header
│   └── Hero.tsx           # Hero section
└── lib/                   # Utility functions and services
    └── wordpress.ts       # WordPress API integration
```

## 🔌 WordPress API Integration

The application integrates with the WordPress REST API to fetch dynamic content:

- **Posts Endpoint**: `https://futureoffounders.com/wp-json/wp/v2/posts`
- **Categories Endpoint**: `https://futureoffounders.com/wp-json/wp/v2/categories`
- **Features**:
  - Search functionality
  - Category filtering
  - Pagination
  - Featured image support
  - Metadata extraction

### API Functions

- `fetchPosts()`: Retrieve paginated blog posts with search and filter options
- `fetchPost(slug)`: Get individual post by slug
- `fetchCategories()`: Get all available categories
- `stripHtml()`: Utility to remove HTML tags from content
- `formatDate()`: Format dates for display

## 📱 Responsive Design

The application is fully responsive with breakpoints for:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Key Responsive Features

- Mobile-first navigation with hamburger menu
- Responsive typography scaling
- Flexible grid layouts
- Touch-friendly interactive elements
- Optimized images for different screen sizes

## 🎨 Design System

### Color Palette
- **Primary Green**: `#10B981` (green-500)
- **Text Dark**: `#111827` (gray-900)
- **Text Medium**: `#374151` (gray-700)
- **Text Light**: `#6B7280` (gray-500)
- **Background**: `#FFFFFF` (white)

### Typography
- **Font Family**: Geist Sans (system font fallback)
- **Headings**: Bold, scalable typography
- **Body Text**: Readable line heights and spacing

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Configure build settings**:
   - Build Command: `npm run build`
   - Output Directory: `.next`
3. **Deploy**: Automatic deployments on push to main branch

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Heroku
- AWS Amplify

## 🔧 Development Notes

### Assumptions Made

1. **WordPress API**: Used the provided API endpoint without authentication
2. **Design Fidelity**: Implemented the landing page design based on the provided description
3. **Mobile Responsiveness**: Created responsive versions based on standard breakpoints
4. **Content Structure**: Assumed standard WordPress post structure with featured images and categories

### Extra Features Implemented

1. **Search Functionality**: Real-time search across blog posts
2. **Category Filtering**: Filter posts by WordPress categories
3. **Pagination**: Efficient content pagination
4. **Loading States**: Skeleton loading for better UX
5. **Error Handling**: Graceful error handling for API failures
6. **SEO Optimization**: Proper meta tags and semantic HTML
7. **Accessibility**: ARIA labels and keyboard navigation support

## 📋 Future Enhancements

- **Authentication**: User login and content management
- **Comments System**: WordPress comments integration
- **Advanced Search**: Filters by date, author, tags
- **Content Caching**: Redis or similar for improved performance
- **Analytics**: Google Analytics or similar integration
- **PWA Features**: Offline support and app-like experience

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is part of the T Palmer Agency coding assessment.

## 📞 Contact

For questions about this project, please contact the development team.

---

**Live Demo**: [Deploy to Vercel for live preview]

**Repository**: [GitHub Repository URL]