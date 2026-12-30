import type { NextApiRequest, NextApiResponse } from "next";
import { supabase, isSupabaseConfigured } from "../../lib/supabase";

type Body = {
  name?: string;
  phone?: string;
  telegram?: string;
  email?: string;
  country?: string;
  currency?: string;
  ageGroup?: string;
  need?: string;
  level?: string;
  goal?: string;
  preferredTime?: string;
  timezone?: string;
  guardianName?: string;
  consent?: boolean;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = req.body as Body;
  const name = body.name?.trim();
  const phone = body.phone?.trim();

  if (!name || !phone) {
    return res.status(400).json({ error: "الاسم ورقم الهاتف مطلوبان" });
  }
  if (!body.consent) {
    return res.status(400).json({ error: "الموافقة على التواصل مطلوبة" });
  }
  if (body.ageGroup === "طفل" && !body.guardianName?.trim()) {
    return res.status(400).json({ error: "اسم ولي الأمر مطلوب للأطفال" });
  }

  const lead = {
    name,
    phone,
    telegram: body.telegram?.trim() || null,
    email: body.email?.trim() || null,
    country: body.country?.trim() || null,
    currency: body.currency || null,
    age_group: body.ageGroup || null,
    need: body.need || null,
    level: body.level || null,
    goal: body.goal?.trim() || null,
    preferred_time: body.preferredTime?.trim() || null,
    timezone: body.timezone?.trim() || null,
    guardian_name: body.guardianName?.trim() || null,
    consent: true,
    source: req.headers.referer || "website",
    status: "جديد",
  };

  if (!isSupabaseConfigured || !supabase) {
    console.log("[lead] Supabase غير مُهيأ — بيانات الاستفسار:", lead);
    return res.status(200).json({ ok: true, stored: false });
  }

  const { error } = await supabase.from("leads").insert(lead);
  if (error) {
    console.error("[lead] insert error:", error.message);
    return res.status(500).json({ error: "تعذر حفظ الطلب، حاول مرة أخرى" });
  }

  return res.status(200).json({ ok: true, stored: true });
}
