import { User } from "../model/user";

/**
 * 
 * @param {User} user 
 */
export const userModelToLocalhost = (user) => {

    const {
        avatar, 
        balance, 
        firstName,
        genrder,
        id,
        isActive,
        lastName,
    } = user;

    return {
        avatar, 
        balance, 
        first_name: firstName,
        gender: genrder,
        id,
        isActive,
        last_name: lastName,
    }

}