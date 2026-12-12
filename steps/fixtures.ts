import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/testFixture";

export const { Given, When, Then } = createBdd(test);
