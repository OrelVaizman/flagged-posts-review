import {
  Paper,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  Box,
  Typography,
  Button,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import { FILTER_INPUTS } from "../../constants/posts";
import { FilterAltOff as ClearIcon } from "@mui/icons-material";
import { usePostFilters } from "../../hooks/usePostFilters";
import { ActiveFilters } from "./ActiveFilters/ActiveFilters";
import type { PostsFiltersType } from "../../types/posts";

export const PostsFilters = () => {
  const { filters, setFilters } = usePostFilters();

  const handleFilterChange = (key: keyof PostsFiltersType, value: string) => {
    setFilters({ [key]: value });
  };

  const handleRemoveFilter = (key: keyof PostsFiltersType) => {
    setFilters({ [key]: "" });
  };

  const resetFilters = () => {
    setFilters({
      status: "",
      platform: "",
      tag: "",
      search: "",
    });
  };

  const hasActiveFilters = Object.values(filters).some((value) => value !== "");

  return (
    <>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h4">Flagged Posts Review Tool</Typography>

        {hasActiveFilters && (
          <Button
            variant="outlined"
            startIcon={<ClearIcon />}
            onClick={resetFilters}
            size="small"
          >
            Clear Filters
          </Button>
        )}
      </Box>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2}>
          {FILTER_INPUTS.map((input) => (
            <Grid key={input.key} size={{ xs: 12, sm: 6, md: 3 }}>
              {input.type === "text" ? (
                <TextField
                  fullWidth
                  label={input.label}
                  value={filters[input.key] || ""}
                  onChange={(e) =>
                    handleFilterChange(input.key, e.target.value)
                  }
                  placeholder={input.placeholder}
                />
              ) : (
                <FormControl fullWidth>
                  <InputLabel>{input.label}</InputLabel>
                  <Select
                    value={filters[input.key] || ""}
                    label={input.label}
                    onChange={(e: SelectChangeEvent) =>
                      handleFilterChange(input.key, e.target.value)
                    }
                  >
                    <MenuItem value="">All</MenuItem>
                    {input.options?.map((option) => (
                      <MenuItem key={option} value={option}>
                        {input.getLabel?.(option) || option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}
            </Grid>
          ))}
        </Grid>
      </Paper>

      <ActiveFilters filters={filters} onRemoveFilter={handleRemoveFilter} />
    </>
  );
};
