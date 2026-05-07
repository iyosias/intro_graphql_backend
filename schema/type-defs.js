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

  type Book {
    id: ID!
    title: String!
    author: String!
    isbn: String!
    genre: String!
    publisher: String!
    price: Float!
    cover: String!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User!
    books: [Book!]!
    book(title:String!): Book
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
