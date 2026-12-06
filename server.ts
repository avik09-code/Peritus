import express from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Resend } from 'resend';
import { aiChatService } from './src/services/AIChatService.ts';
import {
  FIELD_LIMITS,
  validatePersonName,
  validateEmailAddress,
  validatePhoneForCountry,
  validateChallengeText,
  validateQualification,
  validateYearsOfExperience,
  validateLatestCTC,
  validateNoticePeriod,
} from './src/shared/utils/formValidation.ts';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);

app.use(express.json({ limit: '256kb' }));

// Baseline security headers compatible with AI Studio iframe & Render hosting
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob:",
      "connect-src 'self' https://generativelanguage.googleapis.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self' https://aistudio.google.com https://*.google.com https://*.googleusercontent.com https://*.usercontent.goog https://*.onrender.com http://localhost:* http://127.0.0.1:*",
    ].join('; ')
  );
  next();
});

// Configuration
const SITE_URL = (process.env.SITE_URL || '').trim().replace(/\/+$/, '');
const RECIPIENT_EMAIL = process.env.NOTIFICATION_EMAIL || 'aviksinghvi09@gmail.com';
const SENDER_EMAIL = process.env.SENDER_EMAIL || 'Peritus Notifications <onboarding@resend.dev>';
const rawResendApiKey = (process.env.RESEND_API_KEY || '').trim();
const isUsableResendKey =
  Boolean(rawResendApiKey) &&
  rawResendApiKey.startsWith('re_') &&
  rawResendApiKey.length > 20 &&
  !/123456789|abcdefg|placeholder|example|dummy|your_/i.test(rawResendApiKey);
const resend = isUsableResendKey ? new Resend(rawResendApiKey) : null;
const geminiApiKey = process.env.GEMINI_API_KEY;

// Render / Uptime Healthcheck
app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Dynamic robots.txt and sitemap.xml built cleanly from SITE_URL when configured
app.get('/robots.txt', (req, res) => {
  const baseUrl = SITE_URL || `${req.protocol}://${req.get('host')}`;
  res
    .status(200)
    .type('text/plain')
    .send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
});

app.get('/sitemap.xml', (req, res) => {
  const baseUrl = SITE_URL || `${req.protocol}://${req.get('host')}`;
  const urls = [
    { path: '/', priority: '1.0' },
    { path: '/about', priority: '0.8' },
    { path: '/services', priority: '0.9' },
    { path: '/services/accounting-cfo', priority: '0.85' },
    { path: '/services/consultancy', priority: '0.85' },
    { path: '/services/tax-services', priority: '0.85' },
    { path: '/services/corporate-services', priority: '0.85' },
    { path: '/life-at-peritus', priority: '0.7' },
    { path: '/careers', priority: '0.75' },
    { path: '/contact', priority: '0.9' },
    { path: '/security-compliance', priority: '0.7' },
    { path: '/privacy-policy', priority: '0.5' },
    { path: '/terms-of-use', priority: '0.5' },
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${escapeHtml(`${baseUrl}${u.path}`)}</loc><priority>${u.priority}</priority></url>`)
    .join('\n')}\n</urlset>\n`;
  res.status(200).type('application/xml').send(xml);
});

// Health / Status endpoint
app.get('/api/email-status', (req, res) => {
  res.json({
    configured: Boolean(resend),
    recipient: RECIPIENT_EMAIL,
    provider: resend ? 'Resend' : 'Direct Email Fallback (RESEND_API_KEY not configured)',
    timestamp: new Date().toISOString(),
  });
});

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isResendConfigError(emailError: { message?: string; name?: string; statusCode?: number | null }): boolean {
  const status = emailError.statusCode ?? 0;
  const name = (emailError.name || '').toLowerCase();
  const msg = (emailError.message || '').toLowerCase();
  return (
    status === 401 ||
    status === 403 ||
    name === 'validation_error' ||
    msg.includes('api key') ||
    msg.includes('unauthorized') ||
    msg.includes('not verified') ||
    msg.includes('testing emails')
  );
}

const rateLimitBuckets = new Map<string, { count: number; resetTime: number }>();

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0].trim();
  }
  return req.socket.remoteAddress || 'anonymous';
}

function checkRateLimit(bucketPrefix: string, req: express.Request, maxRequests: number, windowMs = 60000): boolean {
  const key = `${bucketPrefix}:${getClientIp(req)}`;
  const now = Date.now();

  if (rateLimitBuckets.size > 5000) {
    for (const [k, v] of rateLimitBuckets.entries()) {
      if (now >= v.resetTime) rateLimitBuckets.delete(k);
    }
  }

  const entry = rateLimitBuckets.get(key);
  if (!entry || now >= entry.resetTime) {
    rateLimitBuckets.set(key, { count: 1, resetTime: now + windowMs });
    return true;
  }

  if (entry.count >= maxRequests) {
    return false;
  }

  entry.count += 1;
  return true;
}

// 1. Contact Us / Enquiry Submission Endpoint
app.post('/api/contact', async (req, res) => {
  try {
    if (!checkRateLimit('contact', req, 10)) {
      return res.status(429).json({
        success: false,
        error: 'Too many submissions. Please wait a minute before trying again.',
      });
    }

    const body = req.body ?? {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const country = typeof body.country === 'string' ? body.country.trim().slice(0, 80) : '';
    const challenge = typeof body.challenge === 'string' ? body.challenge.trim() : '';
    const idealSolution = typeof body.idealSolution === 'string' ? body.idealSolution.trim() : '';
    const honeypot = body.honeypot;

    // Honeypot spam check
    if (honeypot) {
      return res.status(400).json({ success: false, error: 'Spam submission detected.' });
    }

    if (idealSolution.length > FIELD_LIMITS.idealSolution) {
      return res.status(400).json({
        success: false,
        error: `Desired outcome must be ${FIELD_LIMITS.idealSolution} characters or fewer.`,
      });
    }

    const nameRes = validatePersonName(name);
    if (!nameRes.valid) {
      return res.status(400).json({ success: false, error: nameRes.error });
    }

    if (!email && !phone) {
      return res.status(400).json({
        success: false,
        error: 'Please provide either a valid email address or phone number.',
      });
    }

    if (email) {
      const emailRes = validateEmailAddress(email);
      if (!emailRes.valid) {
        return res.status(400).json({ success: false, error: emailRes.error });
      }
    }

    if (phone) {
      const phoneRes = validatePhoneForCountry(phone, country);
      if (!phoneRes.valid) {
        return res.status(400).json({ success: false, error: phoneRes.error });
      }
    }

    const challengeRes = validateChallengeText(challenge);
    if (!challengeRes.valid) {
      return res.status(400).json({ success: false, error: challengeRes.error });
    }

    const submissionTime = new Date().toLocaleString('en-US', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'full',
      timeStyle: 'long',
    });

    const summaryData = {
      name,
      email: email || undefined,
      phone: phone || undefined,
      country: country || 'Not specified',
      challenge,
      idealSolution: idealSolution || 'Not provided',
      submittedAt: submissionTime,
    };

    // Check if Resend is configured
    if (!resend) {
      console.warn('[Peritus Server] Resend email dispatch unavailable; returning validated direct-email fallback.');
      return res.status(200).json({
        success: false,
        configured: false,
        error: 'Your enquiry passed all validation checks. Automated email dispatch is not configured yet—use the direct email option below.',
        recipientTarget: RECIPIENT_EMAIL,
        data: summaryData,
      });
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || 'Not provided');
    const safeCountry = escapeHtml(country || 'Not specified');
    const safeChallenge = escapeHtml(challenge);
    const safeIdealSolution = escapeHtml(idealSolution || 'None specified');

    // Compose HTML email
    const htmlContent = `
      <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 650px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; color: #252b30;">
        <div style="background-color: #1E2D3B; padding: 24px; color: #ffffff;">
          <h2 style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em;">Peritus Business Solutions</h2>
          <p style="margin: 4px 0 0 0; font-size: 13px; color: #C49A6C; text-transform: uppercase; letter-spacing: 0.05em;">New Website Client Enquiry</p>
        </div>
        <div style="padding: 24px;">
          <p style="font-size: 14px; color: #64748b; margin-top: 0;">A prospective client has submitted an enquiry through the official website.</p>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 14px;">
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px 0; font-weight: 600; color: #1E2D3B; width: 180px;">Client Name:</td>
              <td style="padding: 10px 0; color: #334155;">${safeName}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px 0; font-weight: 600; color: #1E2D3B;">Client Email:</td>
              <td style="padding: 10px 0; color: #334155;">${
                email
                  ? `<a href="mailto:${safeEmail}" style="color: #244A57; text-decoration: underline;">${safeEmail}</a>`
                  : 'Not provided'
              }</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px 0; font-weight: 600; color: #1E2D3B;">Phone Number:</td>
              <td style="padding: 10px 0; color: #334155;">${safePhone}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px 0; font-weight: 600; color: #1E2D3B;">Country / Region:</td>
              <td style="padding: 10px 0; color: #334155;">${safeCountry}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px 0; font-weight: 600; color: #1E2D3B; vertical-align: top;">Main Business Challenge:</td>
              <td style="padding: 10px 0; color: #334155; line-height: 1.5;">${safeChallenge}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-weight: 600; color: #1E2D3B; vertical-align: top;">Desired Outcome / Solution:</td>
              <td style="padding: 10px 0; color: #334155; line-height: 1.5;">${safeIdealSolution}</td>
            </tr>
          </table>

          <div style="margin-top: 24px; padding: 14px; background: #F5F3EE; border-radius: 6px; font-size: 12px; color: #475569;">
            <strong>Submission Details:</strong><br>
            • Form Type: Contact Us / General Enquiry<br>
            • Timestamp: ${escapeHtml(submissionTime)}<br>
            • Delivered to: ${escapeHtml(RECIPIENT_EMAIL)}
          </div>
        </div>
      </div>
    `;

    const { data: emailResult, error: emailError } = await resend.emails.send({
      from: SENDER_EMAIL,
      to: [RECIPIENT_EMAIL],
      ...(email ? { replyTo: email } : {}),
      subject: `[Peritus Enquiry] ${name} (${country || 'International'})`,
      html: htmlContent,
      text: `Peritus Client Enquiry\n\nName: ${name}\nEmail: ${email || 'N/A'}\nPhone: ${phone || 'N/A'}\nCountry: ${country || 'N/A'}\n\nMain Challenge:\n${challenge}\n\nIdeal Solution:\n${idealSolution || 'N/A'}\n\nSubmitted at: ${submissionTime}`,
    });

    if (emailError) {
      if (isResendConfigError(emailError)) {
        console.warn('[Peritus Server] Resend config/validation notice:', emailError.message);
        return res.status(200).json({
          success: false,
          configured: false,
          error: 'Your enquiry passed validation. Automated email dispatch requires a verified Resend key—use the direct email option below.',
          recipientTarget: RECIPIENT_EMAIL,
          data: summaryData,
        });
      }
      console.error('[Peritus Server] Resend dispatch error:', emailError);
      return res.status(502).json({
        success: false,
        error: `Email delivery failed: ${emailError.message}`,
        details: emailError,
      });
    }

    return res.json({
      success: true,
      messageId: emailResult?.id,
      recipient: RECIPIENT_EMAIL,
      submittedAt: submissionTime,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Internal server error processing enquiry';
    console.error('[Peritus Server] Error processing enquiry:', err);
    return res.status(500).json({ success: false, error: errorMsg });
  }
});

// 2. Careers / Job Application Submission Endpoint
app.post('/api/careers', async (req, res) => {
  try {
    if (!checkRateLimit('careers', req, 10)) {
      return res.status(429).json({
        success: false,
        error: 'Too many submissions. Please wait a minute before trying again.',
      });
    }

    const body = req.body ?? {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const country = typeof body.country === 'string' ? body.country.trim().slice(0, 80) : '';
    const gender = typeof body.gender === 'string' ? body.gender.trim().slice(0, 60) : '';
    const highestQualification = typeof body.highestQualification === 'string' ? body.highestQualification.trim() : '';
    const yearsOfExperience = typeof body.yearsOfExperience === 'string' ? body.yearsOfExperience.trim() : '';
    const latestCTC = typeof body.latestCTC === 'string' ? body.latestCTC.trim() : '';
    const noticePeriod = typeof body.noticePeriod === 'string' ? body.noticePeriod.trim() : '';
    const honeypot = body.honeypot;

    if (honeypot) {
      return res.status(400).json({ success: false, error: 'Spam submission detected.' });
    }

    const checks = [
      validatePersonName(name),
      validateEmailAddress(email),
      country ? { valid: true } : { valid: false, error: 'Country of residence is required.' },
      gender ? { valid: true } : { valid: false, error: 'Gender selection is required.' },
      validatePhoneForCountry(phone, country),
      validateQualification(highestQualification),
      validateYearsOfExperience(yearsOfExperience),
      validateLatestCTC(latestCTC),
      validateNoticePeriod(noticePeriod),
    ];

    for (const check of checks) {
      if (!check.valid) {
        return res.status(400).json({ success: false, error: check.error || 'Please check your application details.' });
      }
    }

    const submissionTime = new Date().toLocaleString('en-US', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'full',
      timeStyle: 'long',
    });

    const summaryData = {
      name,
      email,
      phone,
      country,
      gender,
      highestQualification,
      yearsOfExperience,
      latestCTC,
      noticePeriod,
      submittedAt: submissionTime,
    };

    if (!resend) {
      console.warn('[Peritus Server] Resend email dispatch unavailable for careers; returning validated direct-email fallback.');
      return res.status(200).json({
        success: false,
        configured: false,
        error: 'Your application passed all validation checks. Automated email dispatch is not configured yet—use the direct email button below.',
        recipientTarget: RECIPIENT_EMAIL,
        data: summaryData,
      });
    }

    const htmlContent = `
      <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 650px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; color: #252b30;">
        <div style="background-color: #1E2D3B; padding: 24px; color: #ffffff;">
          <h2 style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em;">Peritus Business Solutions</h2>
          <p style="margin: 4px 0 0 0; font-size: 13px; color: #C49A6C; text-transform: uppercase; letter-spacing: 0.05em;">New Job Application (Work-From-Home Model)</p>
        </div>
        <div style="padding: 24px;">
          <p style="font-size: 14px; color: #64748b; margin-top: 0;">A candidate has applied for a role in the distributed Peritus team.</p>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 14px;">
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 9px 0; font-weight: 600; color: #1E2D3B; width: 190px;">Candidate Name:</td>
              <td style="padding: 9px 0; color: #334155;"><strong>${escapeHtml(name)}</strong></td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 9px 0; font-weight: 600; color: #1E2D3B;">Email Address:</td>
              <td style="padding: 9px 0; color: #334155;"><a href="mailto:${escapeHtml(email)}" style="color: #244A57; text-decoration: underline;">${escapeHtml(email)}</a></td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 9px 0; font-weight: 600; color: #1E2D3B;">Phone Number:</td>
              <td style="padding: 9px 0; color: #334155;">${escapeHtml(phone)}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 9px 0; font-weight: 600; color: #1E2D3B;">Country of Residence:</td>
              <td style="padding: 9px 0; color: #334155;">${escapeHtml(country)}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 9px 0; font-weight: 600; color: #1E2D3B;">Gender:</td>
              <td style="padding: 9px 0; color: #334155;">${escapeHtml(gender)}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 9px 0; font-weight: 600; color: #1E2D3B;">Highest Qualification:</td>
              <td style="padding: 9px 0; color: #334155;"><strong>${escapeHtml(highestQualification)}</strong></td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 9px 0; font-weight: 600; color: #1E2D3B;">Years of Experience:</td>
              <td style="padding: 9px 0; color: #334155;">${escapeHtml(yearsOfExperience)}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 9px 0; font-weight: 600; color: #1E2D3B;">Latest / Current CTC:</td>
              <td style="padding: 9px 0; color: #334155;">${escapeHtml(latestCTC)}</td>
            </tr>
            <tr>
              <td style="padding: 9px 0; font-weight: 600; color: #1E2D3B;">Notice Period:</td>
              <td style="padding: 9px 0; color: #334155;">${escapeHtml(noticePeriod)}</td>
            </tr>
          </table>

          <div style="margin-top: 24px; padding: 14px; background: #F5F3EE; border-radius: 6px; font-size: 12px; color: #475569;">
            <strong>Application Metadata:</strong><br>
            • Form: Careers Job Application<br>
            • Submitted At: ${escapeHtml(submissionTime)}<br>
            • Destination: ${escapeHtml(RECIPIENT_EMAIL)}
          </div>
        </div>
      </div>
    `;

    const { data: emailResult, error: emailError } = await resend.emails.send({
      from: SENDER_EMAIL,
      to: [RECIPIENT_EMAIL],
      replyTo: email,
      subject: `[Peritus Careers Application] ${name} - ${highestQualification} (${yearsOfExperience})`,
      html: htmlContent,
      text: `Peritus Careers Application\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nCountry: ${country}\nGender: ${gender}\nHighest Qualification: ${highestQualification}\nExperience: ${yearsOfExperience}\nLatest CTC: ${latestCTC}\nNotice Period: ${noticePeriod}\n\nSubmitted at: ${submissionTime}`,
    });

    if (emailError) {
      if (isResendConfigError(emailError)) {
        console.warn('[Peritus Server] Resend careers config/validation notice:', emailError.message);
        return res.status(200).json({
          success: false,
          configured: false,
          error: 'Your application passed validation. Automated email dispatch requires a verified Resend key—use the direct email button below.',
          recipientTarget: RECIPIENT_EMAIL,
          data: summaryData,
        });
      }
      console.error('[Peritus Server] Resend careers dispatch error:', emailError);
      return res.status(502).json({
        success: false,
        error: `Email delivery failed: ${emailError.message}`,
        details: emailError,
      });
    }

    return res.json({
      success: true,
      messageId: emailResult?.id,
      recipient: RECIPIENT_EMAIL,
      submittedAt: submissionTime,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Internal server error processing job application';
    console.error('[Peritus Server] Error processing application:', err);
    return res.status(500).json({ success: false, error: errorMsg });
  }
});

// 3. AI Financial Intelligence & In-Site Navigator Chat Endpoints
function parseValidatedChatPayload(body: unknown): {
  error?: string;
  message: string;
  history: Array<{ role: 'user' | 'assistant' | 'model'; text: string }>;
  currentRoute?: string;
  pageTitle?: string;
} {
  const payload = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const rawMessage = typeof payload.message === 'string' ? payload.message.trim() : '';

  if (!rawMessage) {
    return { error: 'A message prompt is required.', message: '', history: [] };
  }

  if (rawMessage.length > 1000) {
    return { error: 'Message exceeds maximum length of 1000 characters.', message: '', history: [] };
  }

  const rawHistory = Array.isArray(payload.history) ? payload.history.slice(-12) : [];
  const history = rawHistory
    .filter((item): item is { role: 'user' | 'assistant' | 'model'; text: string } => {
      if (!item || typeof item !== 'object') return false;
      const entry = item as Record<string, unknown>;
      const validRole = entry.role === 'user' || entry.role === 'assistant' || entry.role === 'model';
      return validRole && typeof entry.text === 'string' && entry.text.trim().length > 0;
    })
    .map((item) => ({
      role: item.role,
      text: item.text.trim().slice(0, 1500),
    }));

  const currentRoute = typeof payload.currentRoute === 'string' ? payload.currentRoute.slice(0, 120) : undefined;
  const pageTitle = typeof payload.pageTitle === 'string' ? payload.pageTitle.slice(0, 160) : undefined;

  return {
    message: rawMessage,
    history,
    currentRoute,
    pageTitle,
  };
}

app.post('/api/chat', async (req, res) => {
  try {
    if (!checkRateLimit('chat', req, 20)) {
      return res.status(429).json({
        success: false,
        error: 'You have sent too many requests. Please wait a moment before trying again.',
      });
    }

    const parsed = parseValidatedChatPayload(req.body);
    if (parsed.error) {
      return res.status(400).json({ success: false, error: parsed.error });
    }

    const result = await aiChatService.processQuery({
      message: parsed.message,
      history: parsed.history,
      currentRoute: parsed.currentRoute,
      pageTitle: parsed.pageTitle,
      enableSearchGrounding: true,
      maxSources: 5,
    });

    return res.json(result);
  } catch (err: unknown) {
    console.error('[Peritus Server] Error handling chat message:', err);
    return res.status(500).json({
      success: false,
      error: 'An unexpected error occurred while communicating with the assistant.',
    });
  }
});

app.post('/api/chat/stream', async (req, res) => {
  if (!checkRateLimit('chat', req, 20)) {
    return res.status(429).json({
      success: false,
      error: 'You have sent too many requests. Please wait a moment before trying again.',
    });
  }

  const parsed = parseValidatedChatPayload(req.body);
  if (parsed.error) {
    return res.status(400).json({ success: false, error: parsed.error });
  }

  res.status(200);
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  const abortController = new AbortController();
  let clientClosed = false;

  res.on('close', () => {
    if (!res.writableEnded) {
      clientClosed = true;
      abortController.abort();
    }
  });

  const writeSse = (payload: Record<string, unknown>) => {
    if (clientClosed || res.writableEnded) return;
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  };

  try {
    await aiChatService.processQueryStream(
      {
        message: parsed.message,
        history: parsed.history,
        currentRoute: parsed.currentRoute,
        pageTitle: parsed.pageTitle,
        enableSearchGrounding: true,
        maxSources: 5,
        signal: abortController.signal,
      },
      {
        onDelta: (text) => {
          writeSse({ type: 'delta', text });
        },
        onComplete: (result) => {
          writeSse({ type: 'done', result });
        },
      }
    );
  } catch (err: unknown) {
    if (!clientClosed && !abortController.signal.aborted) {
      console.error('[Peritus Server] Error streaming chat message:', err);
      writeSse({
        type: 'error',
        error: 'An unexpected error occurred while communicating with the assistant.',
      });
    }
  } finally {
    if (!res.writableEnded) {
      res.end();
    }
  }
});

// Guarantee JSON responses for unknown /api routes and API payload errors (never HTML)
app.use('/api', (_req, res) => {
  res.status(404).json({ success: false, error: 'API endpoint not found.' });
});

app.use((err: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (req.path.startsWith('/api')) {
    const msg = err instanceof Error ? err.message : 'Malformed API request.';
    return res.status(400).json({ success: false, error: msg });
  }
  return next(err);
});

function isStaticAssetFileRequest(reqPath: string): boolean {
  const lastSegment = (reqPath || '').split('/').pop() || '';
  if (!lastSegment || !lastSegment.includes('.')) return false;
  const ext = path.extname(lastSegment).toLowerCase();
  if (!ext || ext === '.html' || ext === '.htm') return false;
  return true;
}

// Vite / Static setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const distIndexPath = path.resolve(distDir, 'index.html');
    app.use(express.static(distDir, { index: false }));

    app.get('*', (req, res) => {
      if (req.path.startsWith('/api')) {
        return res.status(404).json({ success: false, error: 'API endpoint not found.' });
      }
      if (isStaticAssetFileRequest(req.path)) {
        return res.status(404).type('text/plain').send('Not Found');
      }

      const rawPrefix = req.headers['x-forwarded-prefix'];
      const forwardedPrefix = Array.isArray(rawPrefix) ? rawPrefix[0] : rawPrefix;
      if (forwardedPrefix && forwardedPrefix.startsWith('/') && forwardedPrefix !== '/') {
        try {
          const safePrefix = escapeHtml(forwardedPrefix.replace(/\/+$/, ''));
          const html = fs.readFileSync(distIndexPath, 'utf-8');
          const withMeta = html.replace(
            '</head>',
            `  <meta name="app-base" content="${safePrefix}" />\n  </head>`
          );
          return res.status(200).type('html').send(withMeta);
        } catch {
          // Fall through to sendFile
        }
      }

      return res.sendFile(distIndexPath);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Peritus Business Solutions server listening on port ${PORT}`);
    console.log(`Notification recipient configured: ${RECIPIENT_EMAIL}`);
    console.log(`Resend service status: ${resend ? 'API KEY CONFIGURED' : 'DIRECT EMAIL FALLBACK MODE'}`);
    console.log(`Gemini AI service status: ${geminiApiKey ? 'API KEY CONFIGURED (gemini-4-hydrogen)' : 'VERIFIED GROUNDING ENGINE READY'}`);
  });
}

startServer();
