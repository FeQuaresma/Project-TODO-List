import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const createTable = async (req: Request, res: Response) => {
  try {
    console.log(req.body);
    const { table_name } = req.body;
    const newTable = await prisma.table.create({
      data: {
        table_name,
      },
    });
    res.status(201).json(newTable);
  } catch (error) {
    res.status(500).json({ error: "Erro ao criar a tabela" });
  }
};

export const getAllTables = async (req: Request, res: Response) => {
  try {
    const tables = await prisma.table.findMany();
    res.status(200).json(tables);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Erro ao listar as tabelas." });
  }
};

// PUT /tasks/:id
export const updateTable = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    let { table_name } = req.body;
    const updatedTable = await prisma.task.update({
      where: { id },
      data: {
        table_name,
      },
    });
    console.log(updatedTable);
    res.status(200).json(updatedTable);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Erro ao atualizar a tabela." });
  }
};

// DELETE /tasks/:id
export const deleteTable = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    console.log(id);
    await prisma.table.delete({
      where: { table_name: id },
    });
    res.status(204).send();
  } catch (error) {
    console.log(error)
    res.status(500).json({ error: "Erro ao excluir a tabela." });
  }
};
