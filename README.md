📱 StudentHub

A React Native (Expo) application for managing students, courses, and attendance.


🚀 Features
- Login with hard coded login credentials
- View list of students and their details with adding short notes feature
- Search and filter students
- View list of courses
- View students per course
- Attendance calculation
- Clean UI with theming support

🔐 Login Credentials

This app uses mock authentication with hard coded credentials.

You can use the following credentials to log in:

👤 Admin User
Email: admin
Password: 123456


🏗️ Project Structure
src/
 ├── components/    # Reusable UI components (button, input)
 ├── screens/       # App screens
 ├── hooks/         # Custom hooks (data fetching & logic)
 ├── store/         # Zustand state management
 ├── navigation/    # Navigation setup
 ├── utils/         # Helper functions
 ├── data/          # Mock data
 ├── theme/         # Scalable fonts and theme colors
 ├── types/         # Reusable types
 ├── services/      # Mock api service
 ├── context/       # Theme and Auth handling context
 ├── schemas/       # Schema using zod


📦 Tech Stack
React Native (Expo)
TypeScript
Zustand (State Management)
React Navigation


📊 Data Handling
This project uses mock data instead of real APIs.

- Data is stored inside /data folder
- Simulated API calls using async functions with random delay using setTimeout
- Zustand is used to manage global state

⚙️ Setup Instructions
Clone the repo:

git clone git@github.com:PrabinKa/StudentHub.git
cd StudentHub

Install dependencies:
npm install

Run the app:
npx expo start

Install Expo Go:
Intall Expo Go app from playstore.
Scan QR provided by metro after expo start with Expo Go app


🎥 Demo

### Login

![Login Screen](./src/assets/screenshots/login.jpg)

### Student List

![Student List](./src/assets/screenshots/studentslist.jpg)

### Student Details

![Student Details](./src/assets/screenshots/studentdetails.jpg)

### Attendance

![Attendance Screen](./src/assets/screenshots/attendance.jpg)

### Courses List

![Courses List](./src/assets/screenshots/courses.jpg)

### Course's Student List

![Course's Student List](./src/assets/screenshots/coursedetails.jpg)

### Settings

![Settings Screen](./src/assets/screenshots/settings.jpg)





