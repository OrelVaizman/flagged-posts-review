import { CssBaseline } from "@mui/material";
import { QueryProvider } from "./providers/QueryProvider";
import { PostsPage } from "./pages/PostsPage/PostsPage";
import { NuqsAdapter } from "nuqs/adapters/react";

export default function App() {
  return (
    <NuqsAdapter>
      <QueryProvider>
        <CssBaseline />
        <PostsPage />
      </QueryProvider>
    </NuqsAdapter>
  );
}
