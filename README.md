# PromaSMS

A modern virtual number platform for receiving OTP and SMS verification codes. Built with React, Vite, and Tailwind CSS.

## Features

- 🌍 Global virtual numbers from multiple countries
- ⚡ Real-time OTP delivery
- 🔒 Secure and private sessions
- 💳 Wallet-based payment system
- 📱 Mobile-responsive design
- 🎨 Modern UI with Framer Motion animations
- 🔐 Authentication with 2FA support

## Tech Stack

- **Frontend**: React 19, React Router v7
- **Styling**: Tailwind CSS v4, Framer Motion
- **Build Tool**: Vite
- **UI Components**: Radix UI, Lucide React
- **HTTP Client**: Axios

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd promasms

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

### Linting

```bash
# Run ESLint
npm run lint
```

## Project Structure

```
src/
├── Pages/           # Page components
├── components/      # Reusable components
│   ├── landing-page/
│   ├── profile/
│   └── ui/
├── contexts/        # React contexts
├── layouts/         # Layout components
├── lib/            # Utility functions
└── styles/         # Theme and global styles
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=your_api_url
```

## Deployment

This project is optimized for deployment on Vercel. See `vercel.json` for configuration.

## License

Private
