/**
 * Cloudsion Auth Module
 */

const Auth = {
  /**
   * Demo account: no sign-in needed
   */
  async loginDemo() {
    const demo = APP_CONFIG.defaultDemo;
    const user = Storage.getUserByUsername(demo.username) ||
      Storage.createUser({ displayName: demo.displayName, username: demo.username, email: demo.email, isAdmin: false });
    Storage.setCurrentUser(user.username);
    return user;
  },

  logout() {
    Storage.clearCurrentUser();
    AIULogin.signOut();
  },

  isLoggedIn() {
    return Storage.getCurrentUser() !== null;
  },

  getCurrentUser() {
    return Storage.getCurrentUser();
  },

  isAdmin() {
    const user = this.getCurrentUser();
    return user?.isAdmin === true;
  }
};
