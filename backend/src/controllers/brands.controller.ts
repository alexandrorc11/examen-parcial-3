import type { Request, Response } from "express";
import { Brand } from "../models/index.ts";

export class BrandController {
  public async getBrands(req: Request, res: Response) {
    try {
      const page = Number(req.query.page ?? 1);
      const limit = Number(req.query.limit ?? 10);
      const offset = (page - 1) * limit;

      const brands = await Brand.findAll({
        attributes: ["id", "name", "description"],
        order: [["id", "ASC"]],
        limit,
        offset,
      });
      const total = await Brand.count();

      return res.status(200).json({
        brands,
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "internal server error" });
    }
  }

  public async createBrand(req: Request, res: Response) {
    try {
      const { name, description } = req.body;
      const brand = await Brand.create({ name, description });

      return res.status(201).json({
        id: brand.id,
        name: brand.name,
        description: brand.description,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "internal server error" });
    }
  }
}