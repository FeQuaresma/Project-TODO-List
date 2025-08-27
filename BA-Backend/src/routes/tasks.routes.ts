import { Router } from "express";
import {
    createTask,
    deleteTask,
    getAllTasks,
    updateTask
} from '../controllers/TaskController'

const router = Router();

router.post('/tasks', createTask)
router.get('/tasks', getAllTasks)
router.put('/tasks/:id', updateTask)
router.delete('/tasks/:id', deleteTask)

export default router;
