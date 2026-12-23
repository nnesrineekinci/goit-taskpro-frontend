# TaskPro (frontend)

Task board app: boards, columns, cards, three themes (Light, Violet, Dark).

- Live: https://nnesrineekinci.github.io/goit-taskpro-frontend/
- Backend: https://github.com/nnesrineekinci/goit-taskpro-backend (Swagger docs at `/api-docs`)

## Stack
React 19, Vite, Redux Toolkit + redux-persist, React Router (lazy routes), react-hook-form + yup, axios, react-datepicker, react-hot-toast.

## Run locally
```bash
cp .env.template .env      # set VITE_API_URL
npm install
npm run dev
```

## Deploy
```bash
npm run deploy             # builds and publishes dist to the gh-pages branch
```

## Structure
`src/pages`, `src/components`, `src/redux`, `src/services`, `src/utils`, `src/styles`. All icons come from one sprite: `public/sprite.svg`.

## Features
- Registration with auto login, login, logout, session restore by token
- Three themes: Light, Violet, Dark (saved on the server)
- Profile editing with avatar upload
- Boards with icon and background, edit and delete
- Columns and cards with priority, deadline and move between columns
- Filter cards by priority, change board background
- Help request form
