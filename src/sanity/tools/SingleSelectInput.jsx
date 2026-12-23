"use client";

import { useEffect, useState } from "react";
import { set, unset, useClient } from "sanity";
import { Box, Button, Card, Flex, Text } from "@sanity/ui";
import { Autocomplete } from "@sanity/ui/autocomplete";

export default function SingleSelectInput(props) {
  const { value, onChange, path, id, readOnly } = props;
  const field = path.join(".");

  const client = useClient({ apiVersion: "2025-02-19" });
  const [existing, setExisting] = useState([]);
  const [query, setQuery] = useState("");

  // Collect every value already used on any photograph, including drafts
  useEffect(() => {
    client
      .fetch(`*[_type == "photograph"].${field}`, {}, { perspective: "raw" })
      .then((results) =>
        setExisting(results.filter((item) => typeof item === "string")),
      )
      .catch(console.error);
  }, [client, field]);

  const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

  const options = [...new Set(existing)]
    .sort((a, b) => a.localeCompare(b))
    .map((item) => ({ value: item }));

  // Offer to create a value only if it doesn't already exist
  const typed = (query || "").trim();

  if (typed && ![...existing, value ?? ""].some((item) => same(item, typed))) {
    options.push({ value: typed, isNew: true });
  }

  return (
    <Flex gap={2} align="center">
      <Box flex={1}>
        <Autocomplete
          id={id}
          placeholder="Search or add new"
          openButton
          openOnFocus
          disabled={readOnly}
          value={value ?? ""}
          options={options}
          renderValue={(selected) => selected}
          onQueryChange={setQuery}
          onSelect={(selected) => {
            onChange(selected ? set(selected) : unset());
            setQuery("");
          }}
          filterOption={(search, option) =>
            option.value.toLowerCase().includes(search.trim().toLowerCase())
          }
          renderOption={(option) => (
            <Card as="button" padding={3}>
              <Text size={1}>
                {option.isNew ? `Add "${option.value}"` : option.value}
              </Text>
            </Card>
          )}
        />
      </Box>

      {value && !readOnly && (
        <Button
          text="Clear"
          mode="ghost"
          tone="critical"
          onClick={() => onChange(unset())}
        />
      )}
    </Flex>
  );
}
