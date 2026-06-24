import * as React from "react";
import { render as renderAsync } from "@react-email/render";
import { createClient } from "@supabase/supabase-js";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import QuoteConfirmationEmail, {
  template as quoteConfirmationTemplate,
} from "./email-templates/quote-confirmation";
import QuoteNotificationEmail, {
  template as quoteNotificationTemplate,
} from "./email-templates/quote-notification";

const INTERNAL_NOTIFY_EMAIL = "hello@curranconcrete.com";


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


    // Best-effort: enqueue confirmation email to the customer.
    // Failures here must NOT fail the form submission (Airtable already saved).
    try {
      const supabaseUrl = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
      const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
      if (supabaseUrl && supabaseServiceKey) {
        const supabase = createClient(supabaseUrl, supabaseServiceKey);
        const messageId = crypto.randomUUID();
        const templateData = {
          name: data.name,
          projectType: data.projectType,
          address: data.address,
          timeline: data.timeline,
        };
        const element = React.createElement(QuoteConfirmationEmail, templateData);
        const html = await renderAsync(element);
        const text = await renderAsync(element, { plainText: true });

        await supabase.from("email_send_log").insert({
          message_id: messageId,
          template_name: "quote-confirmation",
          recipient_email: data.email,
          status: "pending",
        });

        const rawSubject: unknown = quoteConfirmationTemplate.subject;
        const subject =
          typeof rawSubject === "function"
            ? (rawSubject as (d: Record<string, unknown>) => string)(templateData)
            : (rawSubject as string);


        const { error: enqueueError } = await supabase.rpc("enqueue_email", {
          queue_name: "transactional_emails",
          payload: {
            message_id: messageId,
            to: data.email,
            from: `${SITE_NAME} <noreply@${FROM_DOMAIN}>`,
            sender_domain: SENDER_DOMAIN,
            subject,
            html,
            text,
            purpose: "transactional",
            label: "quote-confirmation",
            queued_at: new Date().toISOString(),
          },
        });
        if (enqueueError) {
          console.error("Failed to enqueue quote confirmation email", enqueueError);
        }

        // Internal notification to the company
        const notifyMessageId = crypto.randomUUID();
        const notifyData = {
          name: data.name,
          email: data.email,
          phone: data.phone,
          address: data.address,
          projectType: data.projectType,
          workType: data.workType,
          timeline: data.timeline,
          contactMethod: data.contactMethod,
          description: data.description,
        };
        const notifyElement = React.createElement(QuoteNotificationEmail, notifyData);
        const notifyHtml = await renderAsync(notifyElement);
        const notifyText = await renderAsync(notifyElement, { plainText: true });

        await supabase.from("email_send_log").insert({
          message_id: notifyMessageId,
          template_name: "quote-notification",
          recipient_email: INTERNAL_NOTIFY_EMAIL,
          status: "pending",
        });

        const rawNotifySubject: unknown = quoteNotificationTemplate.subject;
        const notifySubject =
          typeof rawNotifySubject === "function"
            ? (rawNotifySubject as (d: Record<string, unknown>) => string)(notifyData)
            : (rawNotifySubject as string);

        const { error: notifyError } = await supabase.rpc("enqueue_email", {
          queue_name: "transactional_emails",
          payload: {
            message_id: notifyMessageId,
            to: INTERNAL_NOTIFY_EMAIL,
            from: `${SITE_NAME} <noreply@${FROM_DOMAIN}>`,
            reply_to: data.email,
            sender_domain: SENDER_DOMAIN,
            subject: notifySubject,
            html: notifyHtml,
            text: notifyText,
            purpose: "transactional",
            label: "quote-notification",
            queued_at: new Date().toISOString(),
          },
        });
        if (notifyError) {
          console.error("Failed to enqueue quote notification email", notifyError);
        }
      }
    } catch (err) {
      console.error("Quote confirmation email error", err);
    }

    return { ok: true as const };

  });

