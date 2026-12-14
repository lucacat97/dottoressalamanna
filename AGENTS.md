# Architecture rules

- Course edition reads are enforced by database policies: listed states are public; other states require admin or confirmed course access, preserving both public landing pages and participant access.

- Clinical consultation clients share `src/lib/consultation-stream.ts`: stop at DONE/normal finish, reject partial or empty results, bound request duration, and never auto-retry because each request can consume a credit.

- Automatic cephalometry visibility and ruler requests require `can_use_automatic_cephalometry()`, backed by an RLS-protected email allowlist; fail closed without implicit admin or plan bypasses to keep access explicitly assigned.

- Cephalometric landmark proposal runs in the browser with the public CC BY 4.0 HRNet CEPHA29 ONNX model (`src/lib/cephalometry/landmark-*`, Web Worker, pinned Hugging Face revision, attribution shown in UI); the `cephalometric-landmarks` edge function is used only for the ruler scale. Radiographs are letterboxed to a square (never stretched) and read at several whole-image and face-centred crops; Go, the model's least stable channel, is the median of only anatomically plausible readings (`selectGonion`) because a geometric vertex reconstruction tested worse than clinician marks. Deterministic geometry (including Jarabak) stays in `src/lib/cephalometry/geometry.ts`, and proposed points are always professional-verified before measures are confirmed.
- Automatic cephalometry uses device-exported analysis files, not a new remote clinical archive; only confirmed numerical measurements are sent to the existing MILA function and any input change invalidates its report.

- Keep the digital questionnaire in the existing CheckupTool and expose it from both the tools list and MILA clinical input; this preserves the full question schema, saved records and MILA import without duplicate forms.

- Keep displayed MILA per-consultation rates in `src/lib/mila-pricing.ts` and test their numeric values; this prevents offer copy from drifting between plans.
- AMCOP device catalogue, mapping and brochure instructions live in `supabase/functions/_shared/amcop.ts`; both the external API cephalometry and the site's `orthodontic-diagnosis` function append its prompt addendum and post-process output with `applyAmcopTemplate`, so device data has one source. The site function buffers the AI stream, applies the template, rewrites the device photo to the `amcop-image` URL, and re-emits one SSE chunk.
- AMCOP document layouts live in `supabase/functions/_shared/amcop-docx.ts` (Word, fallback `markdownToDocx`) and `amcop-pdf.ts` (PDF with independently measured vertical columns); device/logo images are local copies in private `amcop-assets`, never fetched live from amcop.it, so documents remain available and PDF layout is preserved across readers. In markdown consultations (check-up), device photos are embedded via the `amcop-image` edge function, which 302-redirects a device key to a short-lived signed URL (public buckets are blocked by workspace policy).
- API patient initials and known-name redaction live in `_shared/patient-privacy.ts`, applied before clinical generation and output persistence without restoring names; keep tests for minimization and distinguish raw-PDF handling from structured-field redaction.
- API cephalometry `processing_mode: retrieval_rules` uses `_shared/amcop-retrieval.ts` for deterministic rules and curated AMCOP passage retrieval; return documents inline before clinical storage/email/model calls, preserving the legacy flow until the experimental result is approved.

- App emails are sent only from each feature's own edge function through `_shared/transactional-email-templates/send-logged.ts` (managed send + `email_send_log` row); the browser never picks a template or recipient, and bounce/complaint/unsubscribe records are written by `handle-email-events`, whose name must not change.
