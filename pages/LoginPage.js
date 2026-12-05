class LoginPage{
    constructor(page){
        this.page = page;
        this.baseURL = process.env.BASE_URL;

        //Locators
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }
    async open(){
        console.log(`Opening base URL: ${this.baseURL}`);
        await this.page.goto(this.baseURL);
        console.log("Landing Page successfully opened");
    }
    // loginPage.login() ke andar
async login(username, password) {
  await this.page.fill('#user-name', username);
  await this.page.fill('#password', password);
  await Promise.all([
    this.page.waitForURL('**/inventory.html'), // URL change ka wait
    this.page.click('#login-button')           // click simultaneously execute
  ]);
}
}

module.exports = { LoginPage };