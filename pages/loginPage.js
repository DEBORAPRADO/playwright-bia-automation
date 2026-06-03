class LoginPage {

  constructor(page) {

    this.page = page;

    this.inputUser = '[name="j_username"]';

    this.inputPassword = '[name="j_password"]';

    this.btnLogin = 'input[type="submit"]';
  }

  async acessar(url) {

    await this.page.goto(url);
  }

  async login(user, password) {

    await this.page.fill(
      this.inputUser,
      user
    );

    await this.page.fill(
      this.inputPassword,
      password
    );

    await this.page.click(
      this.btnLogin
    );
  }
}

module.exports = LoginPage;