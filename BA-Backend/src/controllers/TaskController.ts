import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const createTask = async (req: Request, res: Response) => {
  try {
    console.log(req.body);
    const { title, description, table_name, final_date } = req.body;
    const newTask = await prisma.task.create({
      data: {
        title,
        description,
        creation_date: new Date(),
        final_date: new Date(final_date),
        concluded: false,

        table: {
          connect: {
            table_name: table_name, // Connect to the existing Table record
          },
        },
      },
    });
    res.status(201).json(newTask);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Erro ao criar a tarefa" });
  }
};

export const getAllTasks = async (req: Request, res: Response) => {
  try {
    const tasks = await prisma.task.findMany();
    console.log(tasks);
    res.status(200).json(tasks);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Erro ao listar as tarefas." });
  }
};

// PUT /tasks/:id
export const updateTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    let { title, description, table, final_date, concluded } = req.body;
    console.log(id, title, description, table, final_date, concluded);
    if (final_date) {
      final_date = new Date(final_date);
    }
    const updatedTask = await prisma.task.update({
      where: { id },
      data: {
        title,
        description,
        table,
        final_date,
        concluded,
      },
    });
    console.log(updateTask);
    res.status(200).json(updatedTask);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Erro ao atualizar a tarefa." });
  }
};

// DELETE /tasks/:id
export const deleteTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.task.delete({
      where: { id },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Erro ao excluir a tarefa." });
  }
};
