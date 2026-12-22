"use client";

import { useEffect, useState } from "react";
import { set, unset, useClient } from "sanity";
import { Button, Card, Flex, Stack, Text } from "@sanity/ui";
import { Autocomplete } from "@sanity/ui/autocomplete";

export default function TagSelectInput(props) {
  const { value = [], onChange, schemaType, id, readOnly } = props;
  const field = schemaType.options.sourceField;

  const client = useClient({ apiVersion: "2025-02-19" });
  const [existing, setExisting] = useState([]);
  const [query, setQuery] = useState("");

  // Collect every value already used on any photograph, including drafts
  useEffect(() => {
    client
      .fetch(`*[_type == "photograph"].${field}[]`, {}, { perspective: "raw" })
      .then((results) => setExisting(results.filter(Boolean)))
      .catch(console.error);
  }, [client, field]);

  const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

  const options = [...new Set(existing)]
    .filter((item) => !value.some((selected) => same(selected, item)))
    .sort((a, b) => a.localeCompare(b))
    .map((item) => ({ value: item }));

  // Offer to create a value only if it doesn't already exist
  const typed = (query || "").trim();

  if (typed && ![...existing, ...value].some((item) => same(item, typed))) {
    options.push({ value: typed, isNew: true });
  }

  const add = (item) => {
    if (!item || value.some((selected) => same(selected, item))) return;

    onChange(set([...value, item]));
    setQuery("");
  };

  const remove = (item) => {
    const next = value.filter((selected) => selected !== item);

    onChange(next.length ? set(next) : unset());
  };

  return (
    <Stack gap={3}>
      {value.length > 0 && (
        <Flex gap={2} wrap="wrap">
          {value.map((item) => (
            <Button
              key={item}
              text={`${item}  ✕`}
              aria-label={`Remove ${item}`}
              mode="ghost"
              disabled={readOnly}
              onClick={() => remove(item)}
            />
          ))}
        </Flex>
      )}

      <Autocomplete
        // Clears the box after each selection
        key={value.length}
        id={id}
        placeholder="Search or add new"
        openButton
        openOnFocus
        disabled={readOnly}
        options={options}
        onQueryChange={setQuery}
        onSelect={add}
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
    </Stack>
  );
}
