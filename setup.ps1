npm init -y
npm i concurrently
npx create-vite client --template react
cd client
npm install
npm install react-router-dom @reduxjs/toolkit react-redux axios tailwindcss@3 postcss autoprefixer framer-motion react-hook-form @hookform/resolvers zod swiper recharts react-hot-toast react-image-lightbox @heroicons/react
npx tailwindcss init -p
cd ..
mkdir server
cd server
npm init -y
npm install express mongoose bcrypt jsonwebtoken multer cloudinary nodemailer express-validator razorpay stripe helmet express-rate-limit compression morgan cors dotenv connect-mongo
npm install nodemon --save-dev
