import { createApp } from "./app.js";

const PORT = Number(process.env.PORT || 3000);

const app = await createApp();

app.listen(PORT, () => {
  console.log(`Backend started on http://localhost:${PORT}`);
});
