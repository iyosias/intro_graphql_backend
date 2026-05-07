const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    username: String!
    age: String!
    profession: String
    nationality: Nationality!
    friends: [User]
  }

  type Query {
    users: [User!]!
  }

  enum Nationality{
    CHINA
    USA
    RUSSIA
    CANADA
    GHANA
    INDIA
    ETHIOPIA
  }
`;

export default typeDefs;
