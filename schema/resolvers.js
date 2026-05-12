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
  User: {
    favouriteBooks: () => {
      return _.filter(
        BookList,
        (book) => book.genre === "History" && book.price <= 20,
      );
    },
  },
  Mutation: {
    createUser: (parent, args) => {
      const user = args.input;
      const lastId = UserList[UserList.length - 1].id;
      user.id = lastId + 1;
      UserList.push(user);
      return user;
    },

    updateUserName: (parent, args) => {
      const { id, newUserName } = args.input;
      let updatedUser;
      UserList.forEach((user) => {
        if (user.id === Number(id)) {
          user.username = newUserName;
          updatedUser = user;
        }
      });
      return updatedUser;
    },
    deleteUser: (parent, args) => {
      const { id } = args;
      _.remove(UserList, (user) => user.id === Number(id));
      return null;
    },
  },
};

export default resolvers;
