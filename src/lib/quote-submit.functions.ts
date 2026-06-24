import * as React from "react";
import { render as renderAsync } from "@react-email/components";
import { createClient } from "@supabase/supabase-js";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import QuoteConfirmationEmail, {
  template as quoteConfirmationTemplate,
} from "./email-templates/quote-confirmation";

const SITE_NAME = "Curran Concrete & Masonry";
const SENDER_DOMAIN = "notify.curranconcrete.com";
const FROM_DOMAIN = "curranconcrete.com";


const AIRTABLE_BASE_ID = "app9QgUtU9370rDeG";
const AIRTABLE_TABLE_ID = "tblT2ui8Z2B0MtzyJ";
const GATEWAY_URL = "https://connector-gateway.lovable.dev/airtable";

const QuoteSchema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(200),
  phone: z.string().min(1).max(50),
  address: z.string().min(1).max(300),
  projectType: z.string().min(1).max(100),
  workType: z.string().max(100).optional().default(""),
  timeline: z.string().max(100).optional().default(""),
  contactMethod: z.string().max(50).optional().default(""),
  description: z.string().min(1).max(5000),
});

export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => QuoteSchema.parse(input))
  .handler(async ({ data }) => {
    const lovableKey = process.env.LOVABLE_API_KEY;
    const airtableKey = process.env.AIRTABLE_API_KEY;
    if (!lovableKey || !airtableKey) {
      throw new Error("Server is not configured to receive submissions.");
    }

    const detailsBlock = [
      data.description,
      data.workType ? `\nWork Type: ${data.workType}` : "",
      data.contactMethod ? `Preferred Contact: ${data.contactMethod}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const res = await fetch(
      `${GATEWAY_URL}/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_ID}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${lovableKey}`,
          "X-Connection-Api-Key": airtableKey,
        },
        body: JSON.stringify({
          records: [
            {
              fields: {
                Name: data.name,
                Email: data.email,
                Phone: data.phone,
                Address: data.address,
                "Project Type": data.projectType,
                Timeline: data.timeline,
                Details: detailsBlock,
                Status: "New",
              },
            },
          ],
          typecast: true,
        }),
      },
    );

    if (!res.ok) {
      const body = await res.text();
      console.error("Airtable error", res.status, body);
      throw new Error("Could not save your request. Please call us directly.");
    }

    return { ok: true as const };
  });
