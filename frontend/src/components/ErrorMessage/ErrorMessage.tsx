import { Alert, Container } from "@mui/material";

export const ErrorMessage = () => {
  return (
    <Container>
      <Alert severity="error" sx={{ mt: 2 }}>
        Error loading posts. Make sure the backend is running on port 3001.
      </Alert>
    </Container>
  );
};
