# 1. Use an official lightweight Node runtime base image
FROM node:20-alpine

# 2. Set the working directory inside the container
WORKDIR /usr/src/app

# 3. Copy package files first to leverage Docker caching for dependencies
COPY package*.json ./

# 4. Install production dependencies
RUN npm install

# 5. Copy the rest of your backend source code
COPY . .

# 6. Expose the port your Express app runs on
EXPOSE 5000

# 7. Start the backend application
CMD ["node", "index.js"]