import express from 'express';

const app = express();

app.use(express.json());


// routes import

import UserRouter from './routes/user.route.js'
import PostRouter from './routes/post.route.js'


// routes declaration

app.use("/api/v1/users", UserRouter);
app.use("/api/v1/posts", PostRouter);
// app.use("/api/v1/posts", postRouter);

export default app;




