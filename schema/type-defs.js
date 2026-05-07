import { gql } from "graphql-tag";

const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    username: String!
    age: String!
    profession: String
    nationality: String!
  }

  type Query {
    users: [User!]!
  }
`;

export default typeDefs;
