# E commerce Application - Frontend - React.js

## Features Implemented
- User registration - role based access
- Product catelog, View product
- Add product, edit product, delete product - only for admins
- Add to cart, edit cart items, remove cart items
- Place order, track order(History)
- Real time notification
    For admin - Every new checkout pop notification triggered
    For Customer - New products added by admin, pop notification triggered
- Catergory adding - admin only

## Technology Stack
- Frontend: React.js, React Router, Axios
- Backend: Express.js, Node.js, MySQL, JWT

## Setup Instructions
1. Clone the git repository (https://github.com/AKSHAY-KR99/Texol-Assessment-Frontend.git)

2. Enter into project root directory

3. run the command - npm install

4. create a .env file in root directory and paste the following details
    
    VITE_BASE_URL=http://localhost:3000
  
5. Then run the command to start the server - npm run dev
    server will run in http://localhost:5173/
   
## Test Accounts (if applicable)
- Admin credentials
    email - admin@user.com
    password - admin

- Sample user credentials
    You can create a user easily from the UI

## Assumptions Made
- I actually focus core backend modules, so design are not perfect. but i can ensure that backend APIs are perfectly working.