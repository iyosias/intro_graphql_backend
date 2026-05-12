const typeDefs = `#graphql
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
  type User {
    id: ID!
    name: String!
    username: String!
    age: String!
    profession: String
    nationality: Nationality!
    friends: [User]
    favouriteBooks: [Book]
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

  input CreateUserInput {
    name: String!
    username: String!
    age: Int!
    profession: String
    nationality: Nationality = CANADA
  }

  type Query {
    users: [User!]!
    user(id: ID!): User!
    books: [Book!]!
    book(title:String!): Book
  }

  input UpdateUserNameInput {
    id: ID!
    newUserName: String!
  }

  type Mutation {
    createUser(input: CreateUserInput!): User!
    updateUserName(input: UpdateUserNameInput!): User
    deleteUser(id: ID!): User
  }


  enum Nationality{
    CHINA
    USA
    RUSSIA
    CANADA
    GHANA
    INDIA
    ETHIOPIA
    GABON
  }
`;

export default typeDefs;
