import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth/session";
import { updateCostInvoices } from "@/services/cost-service";
import type { CostId } from "@/types/ids";

const schema = z.object({
  costIds: z.array(z.string().min(1)).min(1).max(100),
  invoices: z.array(z.object({ billingEntity: z.string().trim().min(1), currency: z.string().min(1), invoiceNumber: z.string().trim().max(100), applyToRelated: z.boolean().optional() }).strict()).min(1).max(100),
}).strict();

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Sign in to edit invoice numbers." }, { status: 401 });
  if (user.role !== "admin") return NextResponse.json({ message: "Only a Supplier Administrator can edit invoice numbers." }, { status: 403 });
  try {
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ message: "Check the invoice details and try again." }, { status: 400 });
    const costs = await updateCostInvoices(user.supplierId, parsed.data.costIds as CostId[], parsed.data.invoices, user.id);
    return NextResponse.json({ costs });
  } catch (error) {
    return NextResponse.json({ message: error instanceof Error ? error.message : "Unable to save invoice numbers." }, { status: 400 });
  }
}
