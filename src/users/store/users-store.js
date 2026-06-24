import { loadUsersByPage } from "../use-cases/load-users-by-page"

const state = {
    currentPage: 0,
    users: [],
}

const loadNextPage = async () => {
    if (state.currentPage >= 10) return false;
    try {
        const users = await loadUsersByPage(state.currentPage + 1);
        if (!users || users.length === 0) return false;
        state.currentPage += 1;
        state.users = users;
        return true;
    } catch {
        return false;
    }
}

const loadPreviousPage = async () => {
    if (state.currentPage === 1) return;
    const users = await loadUsersByPage(state.currentPage - 1);

    state.currentPage -= 1;
    state.users = users;
}


const onUserChanged =  (updatedUser) => {

    let wasFound = false;

    state.users = state.users.map( user => {
        if (user.id === updatedUser.id) {
            wasFound = true;
            return updatedUser;
        }
        return user;
    });

    if (state.users.length < 10 && !wasFound) {
        state.users.push(updatedUser);
    }

}

const reloadPage = async () => {
    const users = await loadUsersByPage(state.currentPage);
    if (users.length === 0) {
        await loadPreviousPage();
        return;
    }
    state.users = users;
    
}



export default { // Export the store object
    loadNextPage,
    loadPreviousPage,
    onUserChanged,
    reloadPage,

    getUsers: () => [...state.users], // Return a copy of the users array
    getCurrentPage: () => state.currentPage // Return the current page number
}