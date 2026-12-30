# Productions by AG

Live: https://productionsbyag.vercel.app

A static one-page site in `site/`. There is nothing to install or build: pushing to `main` publishes it through Vercel.

## Edit

All text, films, photos and contact details are in **`site/assets/js/content.js`**. Put images and videos in `site/assets/media/`.

- **A film:** add `{ title, length, url }` to that project's `films`. Vimeo and YouTube links work.
- **WhatsApp:** the chat button uses `whatsapp`. Leave it empty to hide the button.
- **Client quotes:** hidden until `quotes` has at least one.
- **Photo book:** hidden until `stills` has at least three photos.

## Preview

```bash
python3 serve.py
```

Then open http://localhost:4173. Old addresses such as `/work/alkhidmat` are redirected in `vercel.json`, which only runs on Vercel.
