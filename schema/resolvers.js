import { UserList, BookList } from "../Data.js";
import _ from "lodash";

const resolvers = {
  Query: {
    // User Resolvers
    users: () => {
      return UserList;
    },
    user: (parent, args) => {
      const { id } = args;
      const user = _.find(UserList, { id: Number(id) });
      return user;
    },

    // Book Resolvers
    books: () => {
      return BookList;
    },
    book: (parent, args) => {
      const { title } = args;
      const book = _.find(BookList, { title });
      return book;
    },
  },
};

export default resolvers;
