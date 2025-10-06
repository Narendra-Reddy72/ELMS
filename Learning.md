# setup of Backend installation
 1. open vs code
 2. create a folder server or anything
 3. Move to inside folder cd folder
 4. npm install express
set up of frontend installation with vite
   1. open vs code terminal
   2. install npm create vite@latest
   3. set a project name
   4. select a framework
   5. select a variant
   6. Move to inside folder cd folder
   7. npm install
   8. npm run dev 
# set up for tailwind installation with vite inside cd folder
 1. Move to inside folder cd folder
 2. npm install tailwindcss @tailwindcss/vite
 3. vite .config.js/ts inside enter these two 
 import tailwindcss from '@tailwindcss/vite'
  plugins: [
    tailwindcss(),
  ]
# folders creating for backend
    /backend/
    ├── src/
    │   ├── controllers/         # Route logic (e.g., authController.js, bookController.js)
    │   ├── routes/              # Express route definitions (e.g., authRoutes.js, bookRoutes.js)
    │   ├── models/              # Mongoose schemas (User.js, Book.js, Issue.js)
    │   ├── middlewares/         # Auth, error handling, RBAC
    │   ├── services/            # Redis, Email, AWS S3, etc.
    │   ├── validators/          # Zod/Joi schemas for input validation
    │   ├── utils/               # Helper functions (e.g., dateCalc.js, fineCalc.js)
    │   ├── config/              # DB connection, Redis setup, AWS config
    │   ├── app.js               # Express app setup
    │   └── server.js            # Server entry point
    ├── .env                     # Environment variables
    ├── .env.example             # Sample env file for reference
    ├── package.json             # Dependencies
    ├── jest.config.js           # Testing config
    └── README.md                # Project documentation

# folders creating for frontend
    my-react-app/
    ├── public/                  # Static assets
    │   └── favicon.ico
    ├── src/
    │   ├── assets/              # Images, fonts, icons
    │   ├── components/          # Reusable UI components
    │   │   ├── ui/              # Buttons, Inputs, Modals
    │   │   ├── layout/          # Sidebar, Header, Footer
    │   ├── features/            # Redux slices + feature logic
    │   │   ├── auth/            # Login, signup, auth slice
    │   │   ├── books/           # Book listing, CRUD
    │   │   ├── users/           # User management
    │   │   ├── transactions/    # Issue/return logic
    │   │   ├── analytics/       # Dashboard stats
    │   ├── hooks/               # Custom React hooks
    │   ├── pages/               # Route-based pages
    │   │   ├── Dashboard.tsx
    │   │   ├── Books.tsx
    │   │   ├── Transactions.tsx
    │   │   ├── Members.tsx
    │   │   ├── Analytics.tsx
    │   ├── services/            # RTK Query API services
    │   ├── store/               # Redux store setup
    │   │   ├── index.ts
    │   │   ├── slices/
    │   ├── types/               # TypeScript interfaces
    │   ├── utils/               # Helper functions
    │   ├── App.tsx              # Main app component
    │   ├── main.tsx             # Vite entry point
    │   ├── index.css            # Tailwind directives
    ├── .env                     # Environment variables
    ├── tailwind.config.js       # Tailwind config
    ├── postcss.config.js        # PostCSS config
    ├── vite.config.ts           # Vite config
    ├── tsconfig.json            # TypeScript config
    └── package.json             # Dependencies


<!-- PORT = 3000
Mongo_URI = "mongodb+srv://tasks_123:tasks_123@cluster0.polbbwg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
JWT_SECRET = "NR@1234" -->