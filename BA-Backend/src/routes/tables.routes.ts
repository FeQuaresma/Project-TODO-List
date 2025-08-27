import { Router } from "express";
import {
    createTable,
    deleteTable,
    getAllTables,
    updateTable
} from '../controllers/TableController'

const router = Router();

router.post('/tables', createTable)
router.get('/tables', getAllTables)
router.put('/tables/:id', updateTable)
router.delete('/tables/:id', deleteTable)

export default router;
