# FinanceHub

A clean, modern personal finance management application built with Next.js 15, TypeScript, Tailwind CSS, and Prisma SQLite.

## Features

- 📊 **Dashboard** - Visualize your net worth and spending patterns
- 💰 **Account Management** - Manage multiple bank accounts
- 📈 **Transaction Tracking** - Track income and expenses
- 📋 **Categories** - Organize transactions by category
- ⚙️ **Settings** - Customize your app experience
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile
- 🎨 **Modern UI** - Built with Tailwind CSS and shadcn/ui

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Lucide Icons
- **Database**: SQLite with Prisma ORM
- **Charts**: Recharts
- **Date Handling**: date-fns
- **Linting**: ESLint

## Getting Started

### Prerequisites

- Node.js 18+ (tested with v18.20.4)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd financehub
```

2. Install dependencies
```bash
npm install
```

3. Set up the database
```bash
npx prisma db push
npx prisma generate
```

4. Start the development server
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
financehub/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with sidebar
│   │   ├── page.tsx            # Dashboard page
│   │   ├── accounts/           # Accounts management
│   │   ├── transactions/       # Transaction tracking
│   │   └── settings/           # Settings page
│   └── components/
│       ├── Sidebar.tsx         # Navigation sidebar
│       ├── DashboardContent.tsx # Dashboard page content
│       └── ui/
│           └── card.tsx        # Card component
├── prisma/
│   └── schema.prisma           # Database schema
├── public/                     # Static assets
└── package.json
```

## Database Schema

### Account
- `id` - Unique identifier
- `name` - Account name
- `type` - Account type (checking, savings, etc.)
- `balance` - Current balance
- `currency` - Currency code (default: USD)

### Transaction
- `id` - Unique identifier
- `date` - Transaction date
- `description` - Transaction description
- `amount` - Transaction amount
- `type` - Type (income, expense)
- `category` - Category
- `accountId` - Foreign key to Account
- `notes` - Optional notes

### Category
- `id` - Unique identifier
- `name` - Unique category name
- `type` - Category type
- `color` - Color code
- `budget` - Optional budget limit

## Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Open Prisma Studio (database GUI)
npm run db:studio
```

## Environment Variables

Create a `.env.local` file based on `.env.example`:

```env
DATABASE_URL="file:./dev.db"
NODE_ENV=development
```

## Database Management

### View Database GUI
```bash
npm run db:studio
```

### Migrate Database
```bash
npx prisma db push
```

### Generate Prisma Client
```bash
npx prisma generate
```

## Contributing

This project is open for contributions. Please feel free to submit issues and enhancement requests.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, please open an issue in the repository.

---

Built with ❤️ using Next.js 15
