import { localhostUserToModel } from "../mappers/localhostuser.mapper.js";
import { User } from "../model/user.js";

/**
 * 
 * @param {Number} page 
 * @returns {Promise<User[]>}
 */
export const loadUsersByPage = async (page = 1) => {

    const url = `${ import.meta.env.VITE_BASE_URL }/users?_page=${ page }`;
    const res = await fetch(url);
    const { data, pages } = await res.json();

    if (page > pages || !data || data.length === 0) return [];

    const users = data.map( userLike => localhostUserToModel(userLike));



    return users;

}