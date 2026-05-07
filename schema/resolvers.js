import { UserList } from "../Data.js";

const resolvers = {
  Query: {
    users() {
      return UserList;
    },
  },
};

export default resolvers;
