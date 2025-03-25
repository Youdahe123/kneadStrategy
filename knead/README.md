Knead Frontend:

Knead folder stores all the frontend and backend logic is stored in /backend folder. The `assignment` was focused on frontend so i had to do this way :)

- Backend: stored in /backend
  install: `npm i`
  run: `npm start`

- Frontend:
  install: `npm i`
  run: `npm run start`

I haven't implemented JWT because JWT issuance is handled by the backend, so implementing it separately would be outside the scope. Let me know if you have any trouble running the code. Looking forward to hearing from you guys soon

// npm install
// npm run dev
// open local host 5173

### ROUTING

Routes are defined in the routes folder. We are using Tanstack Router file based routing.

Folders with () are ignored by the router.

The router uses the routeTree.gen.ts file to generate the route tree. This file is generated automatically and should not be edited manually.

The files in the routes folder lazily load the pages from the features folder.

Documentation: https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing
