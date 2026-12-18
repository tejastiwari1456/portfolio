import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const PORT = 3000;
const HOST = '0.0.0.0';
const RECIPIENT_EMAIL = 'tejastiwari724@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

function validatePayload(body: ContactPayload) {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const errors: Record<string, string> = {};
  if (!name) {
    errors.name = 'Please provide your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters long.';
  }

  if (!email) {
    errors.email = 'Please provide your email address.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Please enter a subject.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject should be at least 3 characters.';
  }

  if (!message) {
    errors.message = 'Please write your message.';
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters long.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    cleaned: { name, email, subject, message },
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/contact', async (req: Request, res: Response) => {
    const validation = validatePayload((req.body ?? {}) as ContactPayload);
    if (!validation.isValid) {
      res.status(400).json({
        success: false,
        message: 'Please review the highlighted fields.',
        errors: validation.errors,
      });
      return;
    }

    const { name, email, subject, message } = validation.cleaned;
    const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT?.trim();
    const web3FormsKey = (
      process.env.WEB3FORMS_ACCESS_KEY ||
      process.env.VITE_WEB3FORMS_ACCESS_KEY ||
      ''
    ).trim();

    if (formspreeEndpoint) {
      try {
        const upstream = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            _replyto: email,
            subject,
            _subject: `[Portfolio] ${subject}`,
            message,
          }),
        });

        if (!upstream.ok) {
          const data = (await upstream.json().catch(() => ({}))) as {
            error?: string;
          };
          res.status(502).json({
            success: false,
            message:
              data.error || 'Email relay could not accept the message right now.',
          });
          return;
        }

        res.json({
          success: true,
          delivery: 'formspree',
          message: `Message delivered to ${RECIPIENT_EMAIL}.`,
        });
        return;
      } catch {
        res.status(502).json({
          success: false,
          message: 'Unable to reach email service. Please try again shortly.',
        });
        return;
      }
    }

    if (web3FormsKey) {
      try {
        const upstream = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name,
            email,
            subject: `[Portfolio] ${subject}`,
            message,
            from_name: `${name} (Portfolio Contact)`,
          }),
        });

        const data = (await upstream.json().catch(() => ({}))) as {
          success?: boolean;
          message?: string;
        };

        if (!upstream.ok || !data.success) {
          res.status(502).json({
            success: false,
            message:
              data.message || 'Email delivery service returned an error.',
          });
          return;
        }

        res.json({
          success: true,
          delivery: 'web3forms',
          message: `Message delivered to ${RECIPIENT_EMAIL}.`,
        });
        return;
      } catch {
        res.status(502).json({
          success: false,
          message: 'Unable to reach email service. Please try again shortly.',
        });
        return;
      }
    }

    try {
      const logPath = path.join(os.tmpdir(), 'portfolio-inquiries.jsonl');
      const entry = JSON.stringify({
        receivedAt: new Date().toISOString(),
        recipient: RECIPIENT_EMAIL,
        name,
        email,
        subject,
        message,
      });
      await fs.promises.appendFile(logPath, `${entry}\n`, 'utf8');
    } catch {
      // Non-fatal in read-only environments
    }

    res.json({
      success: true,
      delivery: 'recorded',
      message: `Thanks ${name}! Your message to ${RECIPIENT_EMAIL} has been received.`,
    });
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(import.meta.dirname, 'dist');

  if (!isProd || !fs.existsSync(distDir)) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir, { index: false }));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
