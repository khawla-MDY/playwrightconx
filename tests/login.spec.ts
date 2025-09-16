

import { test, expect } from "@playwright/test";
import { LoginPage } from "../Pom/LoginPage.specs";


test.describe("Login tests", () => {
  test("Connexion réussie avec des identifiants valides", async ({ page }) => {
    
    const loginPage = new LoginPage(page);

    
    await page.goto("http://localhost:3052/");
    await page.waitForSelector("//div[contains(text(),'Veuillez vous connecter pour utiliser le panier')]");
    await page.click("//div[contains(text(),'Veuillez vous connecter pour utiliser le panier')]");
    
    await page.click('text=Se connecter');
    await loginPage.login("test1@gmail.com", "Pluton19*");

  
    await expect(page.locator("//h1[contains(text(),'Gestion des commandes')]")).toBeVisible();
  });

  test("Echec de connexion avec mauvais mot de passe", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await page.goto("http://localhost:3052/login");

    await loginPage.login("test1@gmail.com", "Pluton19");


    
    //await expect(page.locator("//div[contains(@class,'error-message')]")).toBeVisible();
  });
});