import { defineArrayMember, defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96
      },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (Rule) => Rule.required()
        }),
        defineField({
          name: "caption",
          title: "Caption",
          type: "string"
        })
      ],
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "gallery",
      title: "Gallery",
      description:
        "Drag and drop multiple files here for fast bulk upload. Existing Photo references still work.",
      type: "array",
      options: { layout: "grid" },
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string"
            }),
            defineField({
              name: "alt",
              title: "Alt Text",
              type: "string"
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "string"
            }),
            defineField({
              name: "tags",
              title: "Tags",
              type: "array",
              of: [{ type: "string" }],
              options: { layout: "tags" }
            })
          ]
        }),
        defineArrayMember({
          type: "reference",
          to: [{ type: "photo" }],
          options: { disableNew: true }
        })
      ]
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [
        defineArrayMember({ type: "block" }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt Text",
              type: "string",
              validation: (Rule) => Rule.required()
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "string"
            })
          ]
        })
      ]
    })
  ]
});
