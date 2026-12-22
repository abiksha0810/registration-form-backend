# Registration Form Backend

An Express.js API for the registration form frontend. It accepts registration details and profile picture uploads, and provides MongoDB-backed endpoints for students, parents, departments, and teachers.

## Technology and file handling

- **Express.js** handles HTTP requests and routes.
- **MongoDB and Mongoose** provide the database connection and schemas. The server reads its connection string from `MONGODB_URL`.
- **Multer** accepts a single profile image, limits it to 2 MB, and rejects non-image MIME types.
- **File System (`fs`)** creates the `uploads/` directory when needed.
- **Path (`path`)** builds the uploads directory path, extracts the original image extension, and serves stored files under `/uploads`.
- **Crypto (`crypto`)** generates a random filename for each uploaded image.

Profile images are saved locally in `uploads/` and are served at `/uploads/<filename>`. Real uploaded profile images are excluded from Git; the repository keeps only `uploads/.gitkeep`.

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/` | Check that the server is running |
| `POST` | `/register` | Submit registration fields and an image in the `profile` multipart form field |
| `POST` | `/students` | Create a student |
| `GET` | `/students` | List students |
| `POST` | `/parents` | Create a parent |
| `GET` | `/parents` | List parents |
| `POST` | `/departments` | Create a department |
| `GET` | `/departments` | List departments |
| `POST` | `/teachers` | Create a teacher |
| `GET` | `/teachers` | List teachers |
| `GET` | `/uploads/<filename>` | Retrieve a stored profile image |

The registration request accepts `name`, `email`, `gender`, `phone`, and the `profile` image. The frontend also submits a `password` field, but the current registration route does not store it or include it in the response. The other create endpoints accept JSON request bodies matching their Mongoose schemas.

## Configure MongoDB

Create a `.env` file in the backend project directory and set your own MongoDB connection string:

```dotenv
MONGODB_URL=your_mongodb_connection_string
```

Do not commit `.env` or share its credentials. The backend `.gitignore` excludes environment files, dependencies, and uploaded files.

## Install and run

Install Node.js and npm, then run these commands from the backend project directory:

```bash
npm install
npm run dev
```

The server listens on port `5000` after it connects to MongoDB. Start the frontend separately; its development server normally runs at `http://localhost:5173`.
