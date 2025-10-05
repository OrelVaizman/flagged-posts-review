import React from "react";
import { Paper, Box, Typography, Chip } from "@mui/material";
import { FILTER_CONFIG } from "../../../constants/posts";
import type { PostsFiltersType } from "../../../types/posts";

interface ActiveFiltersProps {
  filters: PostsFiltersType;
  onRemoveFilter: (key: keyof PostsFiltersType) => void;
}

export const ActiveFilters: React.FC<ActiveFiltersProps> = ({
  filters,
  onRemoveFilter,
}) => {
  const activeFilters = Object.entries(filters).filter(
    ([_, value]) => value !== "" && value !== undefined
  ) as [keyof PostsFiltersType, string][];

  if (activeFilters.length === 0) return null;

  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Box display="flex" gap={1} alignItems="center" flexWrap="wrap">
        <Typography variant="body2" color="text.secondary">
          Active filters:
        </Typography>
        {activeFilters.map(([key, value]) => {
          const config = FILTER_CONFIG[key];
          const displayValue = config.formatValue
            ? config.formatValue(value)
            : value;

          return (
            <Chip
              key={key}
              label={`${config.label}: ${displayValue}`}
              size="small"
              onDelete={() => onRemoveFilter(key)}
            />
          );
        })}
      </Box>
    </Paper>
  );
};
