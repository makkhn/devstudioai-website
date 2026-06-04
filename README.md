# devstudioai website

Next.js marketing site and checkout entrypoint for `www.devstudioai.co.uk`.

## Environment

Copy `.env.example` into your deployment environment and set:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_COMMERCE_API_BASE_URL`
- optional Umami analytics values:
  - `NEXT_PUBLIC_UMAMI_SCRIPT_URL`
  - `NEXT_PUBLIC_UMAMI_WEBSITE_ID`
  - `NEXT_PUBLIC_UMAMI_HOST_URL`
  - `NEXT_PUBLIC_UMAMI_DOMAINS`

The website is designed to run behind `nginx`, with the commerce API served separately from `api.devstudioai.co.uk`.

## Article sharing analytics

When Umami is configured, share article links with UTM tags so social traffic is easier to recognise even when the app does not send a referrer:

```text
```

## Local development

```bash
npm install
npm run dev
```

Validation:

```bash
npm run validate
npm run build
```

## VPS deployment shape

Recommended layout on the VPS:

- app code: `/srv/www/devstudioai-website/current`
- env file: `/etc/mydevstudio/devstudioai-website.env`
- systemd unit: `/etc/systemd/system/devstudioai-website.service`
- nginx vhost: `/etc/nginx/sites-available/devstudioai.co.uk.conf`

Templates live in:

- `deploy/env/devstudioai-website.env.example`
- `deploy/systemd/devstudioai-website.service`
- `deploy/nginx/devstudioai.co.uk.conf`

## Cutover note

As of April 6, 2026, `www.devstudioai.co.uk` still resolves to Netlify. DNS can remain at IONOS while you move origin hosting to the VPS; only the relevant DNS records need to change during cutover.
