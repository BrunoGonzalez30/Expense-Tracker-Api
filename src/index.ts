import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import dotenv from 'dotenv';
import errorHandler from './middlewares/errorHandler.js';
import userRoutes from './routes/user.routes.js';
import expenseRoutes from './routes/expense.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/users', userRoutes);
app.use('/expenses', expenseRoutes);
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
}); 


app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`);
})