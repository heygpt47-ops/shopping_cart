# ShopDSA Project Structure

```
ShopDSA_Project/
├── pages/                    # Next.js pages (routes)
│   ├── _app.js             # Global app wrapper & metadata
│   └── index.js            # Home page (main shopping cart)
│
├── styles/                  # CSS files
│   └── globals.css         # Global styles
│
├── public/                  # Static assets
│   └── (images, fonts, etc)
│
├── package.json            # Dependencies & scripts
├── next.config.js          # Next.js configuration
├── vercel.json             # Vercel deployment settings
├── .gitignore              # Git ignore rules
├── .eslintrc.json          # Code quality rules
├── .env.example            # Environment variables template
│
├── README.md               # Project documentation
├── DEPLOYMENT.md           # Vercel deployment guide
│
├── ShopDSA.jsx            # Original React component (legacy)
├── shopping_cart.c        # Original C implementation (educational)
└── ShopDSA_Project_Report.docx  # Project report

```

## How to Navigate

### Development

- **Start dev server:** `npm run dev` → http://localhost:3000
- **Build for production:** `npm run build`
- **Lint code:** `npm run lint`

### Files to Edit

- **UI/Features:** `pages/index.js`
- **Global styles:** `styles/globals.css`
- **Metadata:** `pages/_app.js`

### For Deployment

- See `DEPLOYMENT.md` for Vercel setup
- Vercel reads `vercel.json` automatically

## Next.js Routes

| URL   | File             | Purpose           |
| ----- | ---------------- | ----------------- |
| `/`   | `pages/index.js` | Shopping cart app |
| `404` | Auto-generated   | Not found page    |

---

_Ready for production! 🚀_
