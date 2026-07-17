import bcrypt from "bcrypt";

const hash_password = (password) => bcrypt.hashSync(password, 12);
const compare_password = (password, hash_password) =>
  bcrypt.compareSync(password, hash_password);

export { hash_password, compare_password };
