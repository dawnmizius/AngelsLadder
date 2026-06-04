import { Router, type IRouter } from "express";
import { db, quotesTable } from "@workspace/db";
import { desc, eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/quotes", async (req, res): Promise<void> => {
  const quotes = await db.select().from(quotesTable).orderBy(desc(quotesTable.createdAt));
  res.json(quotes);
});

router.post("/quotes", async (req, res): Promise<void> => {
  const { name, phone, email, address, service, message } = req.body;

  if (!name || !phone || !email || !address || !service) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const [quote] = await db
    .insert(quotesTable)
    .values({ name, phone, email, address, service, message: message ?? null })
    .returning();

  req.log.info({ quoteId: quote.id }, "New quote request submitted");
  res.status(201).json(quote);
});

router.patch("/quotes/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);

  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const { status, notes } = req.body;

  const updateFields: Record<string, unknown> = {};
  if (status !== undefined) {
    if (!["new", "contacted", "completed"].includes(status)) {
      res.status(400).json({ error: "Invalid status" });
      return;
    }
    updateFields.status = status;
  }
  if (notes !== undefined) {
    updateFields.notes = notes;
  }

  if (Object.keys(updateFields).length === 0) {
    res.status(400).json({ error: "No fields to update" });
    return;
  }

  const [updated] = await db
    .update(quotesTable)
    .set(updateFields)
    .where(eq(quotesTable.id, id))
    .returning();

  if (!updated) {
    res.status(404).json({ error: "Quote not found" });
    return;
  }

  req.log.info({ quoteId: id, status }, "Quote status updated");
  res.json(updated);
});

router.delete("/quotes/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);

  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [deleted] = await db.delete(quotesTable).where(eq(quotesTable.id, id)).returning();

  if (!deleted) {
    res.status(404).json({ error: "Quote not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
