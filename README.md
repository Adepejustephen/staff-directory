# StaffHub - Employee Directory Application

A modern, responsive staff directory web application built with Next.js, TypeScript, and Tailwind CSS. This application provides comprehensive employee management features with an intuitive user interface.

## 🚀 Features

### Core Functionality

- **Employee Management**: Full CRUD operations (Create, Read, Update, Delete)
- **Employee Profiles**: Detailed view of employee information
- **Grade Level System**: Create and manage employee grade levels
- **Advanced Filtering**: Search by name, role, department, or filter by grade level
- **Country/State/City Selection**: Integration with world cities API for accurate location data
- **Persistent Storage**: All data saved to browser's localStorage

### Technical Features

- **Authentication System**: Simple login screen with session management
- **Responsive Sidebar**: Collapsible sidebar with real-time statistics and department overview
- **Responsive Design**: Mobile-first approach, works on all screen sizes
- **State Management**: React Context API for global state
- **Type Safety**: Full TypeScript implementation
- **Reusable Components**: Modular component architecture
- **Clean UI**: Modern, minimal design with small fonts and appealing aesthetics

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **State Management**: React Context API
- **Data Persistence**: localStorage
- **API Integration**: World Cities API

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v18 or higher)
- npm or yarn package manager

## 🏃 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd staff-directory
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Development Server

```bash
npm run dev
```

The application will start at [http://localhost:3000](http://localhost:3000)

### 4. Build for Production

```bash
npm run build
npm start
```

## 📱 Application Structure

```
staff-directory/
├── app/                      # Next.js app directory
│   ├── dashboard/           # Dashboard page
│   ├── employees/           # Employees management page
│   ├── login/              # Login page
│   ├── layout.tsx          # Root layout with providers
│   └── page.tsx            # Home page (redirects)
├── components/             # React components
│   ├── layout/            # Layout components
│   │   └── Navbar.tsx     # Navigation bar
│   ├── ui/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── Select.tsx
│   ├── EmployeeCard.tsx   # Employee card component
│   ├── EmployeeDetail.tsx # Employee detail view
│   ├── EmployeeForm.tsx   # Employee create/edit form
│   └── GradeLevelManager.tsx # Grade level management
├── contexts/              # React contexts
│   └── AppContext.tsx     # Global app state
├── lib/                   # Utility functions
│   └── api.ts            # API functions
├── types/                # TypeScript types
│   └── index.ts          # Type definitions
└── public/               # Static assets
```

## 🎯 User Guide

### First Time Setup

1. **Login**: Enter any name and email on the login screen
2. **Dashboard**: View overview statistics and manage grade levels
3. **Add Employees**: Click "Add Employee" to create new employee records
4. **Manage Grade Levels**: Create grade levels like LVL1, LVL2, Senior, Junior, etc.

### Employee Management

#### Adding an Employee

1. Navigate to the Employees page
2. Click "Add Employee"
3. Fill in the required fields:
   - Name
   - Country, State, and City
   - Address
   - Role and Department
   - Optional: Grade Level, Email, Phone
4. Click "Add Employee" to save

#### Editing an Employee

1. Find the employee in the list
2. Click "Edit" button on their card
3. Update the information
4. Click "Update Employee"

#### Viewing Employee Details

- Click "View" on any employee card to see full details

#### Deleting an Employee

- Click the trash icon on an employee card
- Confirm the deletion

### Grade Level Management

#### Creating Grade Levels

1. Go to Dashboard
2. Scroll to "Grade Levels" section
3. Click "+ Add Grade Level"
4. Enter name and description
5. Click "Add"

#### Assigning Grade Levels

- Edit an employee and select a grade level from the dropdown

#### Deleting Grade Levels

- Click the trash icon on a grade level card
- Note: This will unassign all employees from that grade level

### Filtering & Search

**Search Bar**: Type to search by:

- Employee name
- Role
- Department

**Grade Level Filter**: Filter employees by their assigned grade level

## 🔑 Key Features Explained

### Employee Fields

- **Required**: Name, Country, State, Address, Role, Department
- **Optional**: Grade Level, City, Email, Phone

### Data Persistence

All data is stored in your browser's localStorage:

- Employees data
- Grade levels
- User session

**Note**: Clearing browser data will reset the application.

### Responsive Design

The application is fully responsive:

- **Mobile**: Single column layout
- **Tablet**: Two column grid
- **Desktop**: Three column grid with enhanced navigation

## 🎨 Design Features

- Clean, modern interface with subtle shadows
- Small, readable fonts for professional appearance
- Color-coded grade level badges
- Smooth transitions and hover effects
- Intuitive iconography
- Consistent spacing and alignment
- **Collapsible Sidebar**: Can be collapsed to maximize screen space
- **Live Statistics**: Sidebar shows real-time employee counts and department breakdown
- **Quick Navigation**: Easy access to all major sections from sidebar

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [Vercel](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and deploy

### Deploy to Other Platforms

The application can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- AWS Amplify
- DigitalOcean App Platform

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 🔧 Configuration

### Tailwind CSS

Configuration can be modified in `tailwind.config.js`

### TypeScript

TypeScript settings in `tsconfig.json`

### API Endpoint

World cities API URL is configured in `lib/api.ts`

## 🤝 Contributing

This is a demonstration project. Feel free to fork and modify as needed.

## 📄 License

MIT License - feel free to use this project for learning or as a template.

## 🐛 Known Limitations

- Data is stored locally (localStorage)
- No backend server or database
- No user authentication validation (demo mode)
- Cities API fetched on-demand (may have loading delay)

## 💡 Future Enhancements

Potential features for expansion:

- Backend API integration
- Database storage
- User authentication with JWT
- Employee photo uploads
- Export to CSV/PDF
- Email notifications
- Advanced reporting
- Department hierarchy
- Performance reviews

## 📞 Support

For issues or questions, please create an issue in the GitHub repository.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
