import Login from '../pages/Login';
import HomePage from '../pages/HomePage';

describe('Login Test', () => {
  it('should login successfully', () => {
    Login.visit();
    Login.login('user888@gmail.com', '1234567890');

    // Login sonrası kontrol
    HomePage.isUserLoggedIn();
  });
});
