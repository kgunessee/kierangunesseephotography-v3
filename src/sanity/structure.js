// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure = (S) =>
  S.list()
    .title("Content")
    .items([
      S.documentTypeListItem("collection").title("Collections"),
      S.documentTypeListItem("photograph").title("Photographs"),

      S.divider(),

      S.listItem()
        .title("Photos by collection")
        .id("photos-by-collection")
        .child(
          S.documentTypeList("collection")
            .title("Choose a collection")
            // Hides the "create" button in this view
            .initialValueTemplates([])
            .child((collectionId) =>
              S.documentList()
                .title("Photographs")
                .schemaType("photograph")
                .apiVersion("2025-01-01")
                .filter(
                  '_type == "photograph" && $collectionId in collections[]._ref',
                )
                .params({ collectionId })
                // Same order as your website queries
                .defaultOrdering([
                  { field: "dateTaken", direction: "desc" },
                  { field: "_createdAt", direction: "desc" },
                ])
                .initialValueTemplates([]),
            ),
        ),
    ]);
