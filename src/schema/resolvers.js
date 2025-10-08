// server/src/schema/resolvers.js
import { users } from '../data/users.js';

export const resolvers = {
  Query: {
    getUser: () => users,
    getUserById: (_, { id }) => users.find(user => user.id === id),
  },
  Mutation: {
    createUser: (_, { name, age, isMarried }) => {
      const newUser = { id: String(users.length + 1), name, age, isMarried };
      users.push(newUser);
      return newUser;
    },
  },
};