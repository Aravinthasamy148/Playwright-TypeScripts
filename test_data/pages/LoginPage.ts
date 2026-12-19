import { Locator, Page } from "playwright-core";

export class LoginPage{

   private usernameTextbox: Locator
   private passwordTextbox: Locator
   private LoginButton: Locator
   
   constructor(page:Page)
   
   {

     this.usernameTextbox=page.getByPlaceholder("")
     this.passwordTextbox=page.getByPlaceholder("")
     this.LoginButton=page.getByText("")

   }

   async doLogin(username:string,password:string)
   {
     await this.usernameTextbox.fill(username)
     await this.passwordTextbox.fill(password)
     await this.LoginButton.click()

   }


}