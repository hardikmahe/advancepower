import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { storagePut } from "./storage";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  careers: router({
    submitApplication: publicProcedure
      .input(
        z.object({
          name: z.string().min(1),
          email: z.string().email(),
          phone: z.string().min(1),
          position: z.string().min(1),
          coverLetter: z.string().optional(),
          resumeBase64: z.string().optional(),
          resumeFileName: z.string().optional(),
          resumeMimeType: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        let resumeUrl = "";

        // Upload resume to S3 if provided
        if (input.resumeBase64 && input.resumeFileName) {
          try {
            const buffer = Buffer.from(input.resumeBase64, "base64");
            const suffix = Math.random().toString(36).substring(2, 10);
            const fileKey = `career-applications/${Date.now()}-${suffix}-${input.resumeFileName}`;
            const result = await storagePut(
              fileKey,
              buffer,
              input.resumeMimeType || "application/pdf"
            );
            resumeUrl = result.url;
          } catch (err) {
            console.warn("[Careers] Resume upload failed:", err);
          }
        }

        // Build notification content
        const content = [
          `**New Job Application Received**`,
          ``,
          `**Name:** ${input.name}`,
          `**Email:** ${input.email}`,
          `**Phone:** ${input.phone}`,
          `**Position:** ${input.position}`,
          input.coverLetter ? `\n**Cover Letter:**\n${input.coverLetter}` : "",
          resumeUrl ? `\n**Resume:** ${resumeUrl}` : "\n*No resume attached*",
          ``,
          `---`,
          `Please forward this to info@apcpl.com if needed.`,
        ]
          .filter(Boolean)
          .join("\n");

        // Send notification to project owner
        try {
          await notifyOwner({
            title: `Job Application: ${input.position} - ${input.name}`,
            content,
          });
        } catch (err) {
          console.warn("[Careers] Notification failed:", err);
        }

        return {
          success: true,
          message: "Application submitted successfully. We will review your application and get back to you.",
          resumeUrl,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
