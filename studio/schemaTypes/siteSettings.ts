import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Site Title",
      type: "string",
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "bio",
      title: "Bio",
      type: "text",
      rows: 4
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "array",
      of: [
        defineField({
          name: "socialLink",
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (Rule) => Rule.required()
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              validation: (Rule) =>
                Rule.required().uri({
                  scheme: ["http", "https", "mailto"]
                })
            })
          ]
        })
      ]
    }),
    defineField({
      name: "homeSectionProjects",
      title: "Home Section Albums",
      description:
        "Assign which project (album) feeds each numbered section on the homepage.",
      type: "object",
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({
          name: "sectionOneProject",
          title: "Section 1 Album",
          type: "reference",
          to: [{ type: "project" }]
        }),
        defineField({
          name: "sectionTwoProject",
          title: "Section 2 Album",
          type: "reference",
          to: [{ type: "project" }]
        }),
        defineField({
          name: "sectionThreeProject",
          title: "Section 3 Album",
          type: "reference",
          to: [{ type: "project" }]
        }),
        defineField({
          name: "sectionFourProject",
          title: "Section 4 Album",
          type: "reference",
          to: [{ type: "project" }]
        }),
        defineField({
          name: "sectionFiveProject",
          title: "Section 5 Album",
          type: "reference",
          to: [{ type: "project" }]
        }),
        defineField({
          name: "sectionSixProject",
          title: "Section 6 Album",
          type: "reference",
          to: [{ type: "project" }]
        })
      ]
    })
  ]
});
