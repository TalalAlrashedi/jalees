import { gql } from "graphql-tag";

export const typeDefs = gql`
  enum ContentType {
    AYAH
    DHIKR
    DUA
    HADITH
  }

  type Ayah {
    text: String!
    surah: Int!
    ayahNumber: Int!
  }

  type Dhikr {
    id: ID!
    title: String
    text: String!
    source: String
    category: String
  }

  type Hadith {
    text: String!
    book: String
    grade: String
  }

  type CategoryContent {
    ayat: [Ayah]
    adhkar: [Dhikr]
    ahadith: [Hadith]
  }

  type Query {
    categories: [String!]!

    categoryContent(slug: String!): CategoryContent
  }
`;