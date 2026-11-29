import bcrypt from "bcrypt";

export const hashPassword = async (plainPassword) => {
    const hash = await bcrypt.hash(plainPassword, 10);
    return hash;
};

export const compareHash = async (plainPassword, hashedPassword) => {
    const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
    return isMatch;
};